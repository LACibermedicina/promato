// Servidor do proMato: página, IA e pagamento. Nenhuma chave vai ao navegador.
import express from 'express';
import { randomUUID } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync, renameSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { askAI, aiConfigured } from './ia.js';
import { N, limpa, preco } from './nucleo.js';
import * as pg from './pagamento.js';

const env = process.env, app = express(), DIR = env.DATA_DIR || fileURLToPath(new URL('../data', import.meta.url)), ARQ = DIR + '/pedidos.json';
mkdirSync(DIR, { recursive: true });
const pedidos = existsSync(ARQ) ? JSON.parse(readFileSync(ARQ, 'utf8')) : {};
const grava = () => { writeFileSync(ARQ + '.tmp', JSON.stringify(pedidos), { mode: 0o600 }); renameSync(ARQ + '.tmp', ARQ); };
/** Só marca como pago se o valor recebido for o do pedido. */
const marca = r => { const o = r && pedidos[r.id]; if (o && r.pago && r.centavos === o.centavos && o.status !== 'pago') { o.status = 'pago'; o.pagoEm = new Date().toISOString(); grava(); } };

app.set('trust proxy', 'loopback');
app.disable('x-powered-by');
app.use((_q, res, next) => { res.set({ 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin', 'X-Frame-Options': 'SAMEORIGIN' }); if (!pg.pronto()) res.set('X-Robots-Tag', 'noindex'); next(); }); // demonstração fica fora dos buscadores
app.post('/api/pay/webhook/stripe', express.raw({ type: 'application/json', limit: '200kb' }), (req, res) => {
  try { marca(pg.avisoStripe(req.body, req.headers['stripe-signature'])); res.json({ ok: true }); } catch { res.sendStatus(400); }
});
app.use(express.json({ limit: '30kb' }));

const usos = new Map();
const limite = (n, min) => (req, res, next) => {
  const k = req.path + req.ip, t = Date.now(), l = (usos.get(k) || []).filter(x => t - x < min * 6e4);
  if (l.length >= n) return res.status(429).json({ erro: 'Muitos pedidos seguidos. Tente de novo em alguns minutos.' });
  l.push(t); usos.set(k, l); if (usos.size > 5000) usos.clear(); next();
};

app.get('/api/health', (_q, res) => res.json({ app: 'promato', ia: aiConfigured().length > 0, pagamento: pg.pronto() }));

// Teto diário de uso da IA, para proteger as chaves comuns: o endereço é público e sem login.
let dia = '', usosDia = 0;
const teto = (_q, res, next) => { const h = new Date().toISOString().slice(0, 10); if (h !== dia) { dia = h; usosDia = 0; } if (++usosDia > Number(env.IA_LIMITE_DIA || 300)) return res.status(429).json({ erro: 'Limite diário da IA atingido.' }); next(); };
app.post('/api/experiencia', limite(10, 10), teto, async (req, res) => {
  let q; const texto = String(req.body?.texto || '').trim().slice(0, 1200);
  try { q = limpa(req.body?.q); if (texto.length < 8) throw new Error('Escreva um pouco mais.'); } catch (e) { return res.status(400).json({ erro: e.message }); }
  try {
    const r = await askAI({ messages: [{ role: 'user', content: N.pedidoIA(texto, q) }], json: true });
    N.leIA(r.value, q); // recusa resposta sem opção válida
    res.json({ valor: r.value });
  } catch (e) { console.warn('[ia]', e.details?.map(d => d.split(' ').slice(0, 2).join(' ')).join('; ') || e.message); res.status(503).json({ erro: 'A IA não respondeu agora.' }); }
});

app.post('/api/pay/link', limite(20, 10), async (req, res) => {
  if (!pg.pronto()) return res.status(503).json({ erro: 'Pagamento ainda não configurado.' });
  let o; const b = req.body || {};
  try {
    if (b.base) { // próxima mensalidade de uma reserva já criada aqui
      const m = typeof b.base === 'string' && Object.hasOwn(pedidos, b.base) ? pedidos[b.base] : null, i = b.i;
      if (!m || m.base || m.status !== 'pago' || !Number.isInteger(i) || i < 2 || i > m.n) throw new Error('Mensalidade inválida.');
      if (Object.values(pedidos).some(p => p.base === b.base && p.i === i && p.status === 'pago')) throw new Error('Esta mensalidade já foi paga.');
      o = { base: b.base, i, nome: m.nome, centavos: m.parcelas[i - 1] };
    } else {
      const p = preco(b);
      o = { i: 1, n: p.n, nome: p.nome, parcelas: Array.from({ length: p.n }, (_, k) => p.parcela(k + 1)), op: b.op };
      o.centavos = o.parcelas[0];
    }
  } catch (e) { return res.status(400).json({ erro: e.message }); }
  try {
    const id = randomUUID(), n = o.n || pedidos[o.base].n;
    const l = await pg.criaLink({ id, nome: o.nome + (n > 1 ? ` (${o.i} de ${n})` : ''), centavos: o.centavos });
    pedidos[id] = { ...o, status: 'pendente', ref: l.ref, em: new Date().toISOString() }; grava();
    res.json({ id, url: l.url });
  } catch (e) { console.warn('[pagamento]', e.message); res.status(502).json({ erro: 'O pagamento não abriu. Tente de novo.' }); }
});

app.get('/api/pay/order/:id', limite(60, 10), async (req, res) => {
  const o = Object.hasOwn(pedidos, req.params.id) ? pedidos[req.params.id] : null;
  if (!o) return res.sendStatus(404);
  if (o.status === 'pendente' && pg.provedor() === 'stripe') try { marca(await pg.consultaStripe(o.ref)); } catch (e) { console.warn('[pagamento]', e.message); }
  res.json({ status: o.status, centavos: o.centavos });
});
// O aviso do Mercado Pago só traz um número: o servidor consulta o pagamento na origem antes de confiar.
app.post('/api/pay/webhook/mercadopago', async (req, res) => {
  const id = String(req.body?.data?.id || req.query['data.id'] || '');
  if (/^\d{1,30}$/.test(id) && pg.provedor() === 'mercadopago') try { marca(await pg.consultaMP(id)); } catch (e) { console.warn('[pagamento]', e.message); return res.sendStatus(500); }
  res.sendStatus(200);
});
app.use(express.static(fileURLToPath(new URL('../public', import.meta.url)), { setHeaders: r => r.setHeader('Cache-Control', 'no-cache') }));
app.use((_e, _q, res, _n) => res.status(400).json({ erro: 'Pedido inválido.' }));
const s = app.listen(Number(env.PORT || 3200), '127.0.0.1', () => console.log('proMato em 127.0.0.1:' + s.address().port));
export default s;
