// IA com failsafe: tenta cada provedor na ordem de AI_ORDER até um responder.
// Adaptado de server/src/ai.js do APPET. As chaves ficam só no servidor, em /etc/m3d/comum.env.
// Diferenças: resposta maior (3 opções em JSON) e Pollinations anônimo desligado por padrão, pois o texto pode ter dado de saúde.

const env = process.env;
const TIMEOUT = Number(env.AI_TIMEOUT_MS || 30000);

async function withTimeout(promiseFactory, ms = TIMEOUT) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), ms);
  try { return await promiseFactory(ctrl.signal); } finally { clearTimeout(t); }
}
async function postJSON(url, headers, body, signal) {
  const r = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json', ...headers }, body: JSON.stringify(body), signal });
  const text = await r.text();
  if (!r.ok) throw new Error(`${r.status} ${text.slice(0, 200)}`);
  return JSON.parse(text);
}

// messages: [{role:'user'|'assistant', content:string}], system: string
const providers = {
  claude: {
    ok: () => !!env.ANTHROPIC_API_KEY,
    run: (system, messages, signal) => postJSON('https://api.anthropic.com/v1/messages',
      { 'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01' },
      { model: env.CLAUDE_MODEL || 'claude-haiku-5-5', max_tokens: 2000, system, messages }, signal)
      .then(d => d.content?.map(c => c.text || '').join('') || ''),
  },
  gemini: {
    ok: () => !!env.GEMINI_API_KEY,
    // Cada modelo tem o próprio tempo. Pede pouco raciocínio e JSON direto; se o modelo não aceitar, repete sem isso.
    run: async (system, messages) => {
      // O modelo leve vem primeiro: responde em poucos segundos, e quem espera é uma pessoa no celular.
      const models = [...new Set(['gemini-3.5-flash-lite', env.GEMINI_MODEL || 'gemini-flash-latest', 'gemini-3.1-flash-lite', ...String(env.GEMINI_FALLBACK_MODELS || '').split(',').map(x => x.trim()).filter(Boolean)])].slice(0, 4);
      const falhas = [];
      for (const model of models) for (const rapido of [true, false]) {
        try {
          const d = await withTimeout(signal => postJSON(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
            { 'x-goog-api-key': env.GEMINI_API_KEY },
            { systemInstruction: system ? { parts: [{ text: system }] } : undefined,
              contents: messages.map(m => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] })),
              ...(rapido ? { generationConfig: { responseMimeType: 'application/json', thinkingConfig: { thinkingLevel: 'low' } } } : {}) }, signal), 20000);
          const t = d.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('') || '';
          if (t.trim()) return t; throw new Error('resposta vazia');
        } catch (e) { falhas.push(`${model} ${motivo(e)}`); if (!/^400 /.test(e.message)) break; }
      }
      throw Object.assign(new Error('Gemini falhou'), { resumo: falhas.join(', ') });
    },
    proprio: true,
  },
  openai: {
    ok: () => !!env.OPENAI_API_KEY,
    run: (system, messages, signal) => openaiCompat(env.OPENAI_BASE_URL || 'https://api.openai.com/v1', env.OPENAI_API_KEY, env.OPENAI_MODEL || 'gpt-4o-mini', system, messages, signal),
  },
  openai_alt: { // segundo provedor compatível com OpenAI (opcional)
    ok: () => !!(env.OPENAI_ALT_API_KEY && env.OPENAI_ALT_BASE_URL),
    run: (system, messages, signal) => openaiCompat(env.OPENAI_ALT_BASE_URL, env.OPENAI_ALT_API_KEY, env.OPENAI_ALT_MODEL || 'gpt-4o-mini', system, messages, signal),
  },
  pollinations: {
    ok: () => !!(env.POLLINATIONS_BASE_URL || env.POLLINATIONS_API_KEY),
    run: (system, messages, signal) => openaiCompat(env.POLLINATIONS_BASE_URL || POLL_URL, env.POLLINATIONS_API_KEY, env.POLLINATIONS_MODEL || 'openai', system, messages, signal, true),
  },
  pollinations_free: { // sem chave (anônimo), último recurso
    ok: () => env.AI_POLLINATIONS_ANON === 'true',
    run: (system, messages, signal) => openaiCompat(env.POLLINATIONS_BASE_URL || POLL_URL, null, env.POLLINATIONS_MODEL || 'openai', system, messages, signal, true),
  },
};
const POLL_URL = 'https://text.pollinations.ai/openai';
const ALIAS = { anthropic: 'claude' };
export const aiConfigured = () => Object.keys(providers).filter(k => providers[k].ok());
function openaiCompat(base, key, model, system, messages, signal, fullUrl = false) {
  const url = fullUrl && !base.endsWith('/chat/completions') ? base : `${base.replace(/\/$/, '')}/chat/completions`;
  return postJSON(url, key ? { authorization: `Bearer ${key}` } : {},
    { model, messages: [...(system ? [{ role: 'system', content: system }] : []), ...messages] }, signal)
    .then(d => d.choices?.[0]?.message?.content || '');
}

// Só o código e o tipo do erro: a mensagem completa do provedor pode trazer parte da chave ou do pedido.
const motivo = e => {
  if (e.resumo) return e.resumo;
  if (e.name === 'AbortError') return 'demorou demais';
  const m = String(e.message).match(/^(\d{3}) /);
  if (!m) return e.name === 'SyntaxError' ? 'JSON inválido' : /vazia/.test(e.message) ? 'resposta vazia' : 'falha de conexão';
  const t = String(e.message).match(/"(?:type|status|code)"\s*:\s*"([a-zA-Z_]{3,40})"/g)?.map(x => x.split('"')[3]).filter(x => x !== 'error');
  const c = [[/credit balance/i, 'sem crédito'], [/quota|billing/i, 'sem cota'], [/usage limit/i, 'limite de uso'], [/model/i, 'modelo não aceito']].find(x => x[0].test(e.message));
  if (c) return m[1] + ' ' + c[1];
  return m[1] + (t?.length ? ' ' + t[0] : '');
};
export async function askAI({ system = '', messages, json = false }) {
  const order = [...new Set((env.AI_ORDER || 'claude,gemini,openai').split(',').map(s => ALIAS[s.trim()] || s.trim()).filter(Boolean))];
  const sys = json ? `${system}\nResponda SOMENTE com JSON válido, sem texto extra.` : system;
  const errors = [];
  for (const name of order) {
    const p = providers[name];
    if (!p || !p.ok()) { errors.push(`${name}: não configurado`); continue; }
    try {
      const inicio = Date.now();
      const text = p.proprio ? await p.run(sys, messages) : await withTimeout(signal => p.run(sys, messages, signal));
      if (!text.trim()) throw new Error('resposta vazia');
      console.log(`[ia] ${name} respondeu em ${Math.round((Date.now() - inicio) / 1000)} s${errors.length ? '; antes: ' + errors.join('; ') : ''}`);
      if (json) {
        const m = text.match(/\{[\s\S]*\}/);
        return { provider: name, value: JSON.parse(m ? m[0] : text) };
      }
      return { provider: name, text };
    } catch (e) {
      errors.push(`${name}: ${motivo(e)}`);
    }
  }
  const err = new Error('Nenhum provedor de IA respondeu');
  err.details = errors;
  throw err;
}

