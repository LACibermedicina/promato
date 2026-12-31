// Carrega o mesmo núcleo da tela (public/nucleo.js) e calcula o preço no servidor.
import vm from 'node:vm';
import { readFileSync } from 'node:fs';
const pub = f => readFileSync(new URL('../public/' + f, import.meta.url), 'utf8');
const ctx = vm.createContext({ window: {} });
vm.runInContext(pub('gusto-dieta.js'), ctx);
vm.runInContext(pub('nucleo.js') + ';globalThis.N={OR,DE,EX,OP,NEC,DIE,ALG,MEN,FO,monta,desc,opt,parc,maxP,noites,veto,pedidoIA,leIA,iso,dt,add,temN,TD}', ctx);
export const N = ctx.N;

const int = (v, a, b, p) => (Number.isInteger(v) && v >= a && v <= b ? v : p);
const data = v => /^\d{4}-\d\d-\d\d$/.test(v || '') && N.iso(N.dt(v)) === v;
const tem = (o, k) => typeof k === 'string' && Object.hasOwn(o, k);

/** Aceita só campos conhecidos. Lança erro se faltar algo essencial. */
export function limpa(q = {}) {
  if (!tem(N.OR, q.de) || !N.DE.some(d => d.id === q.para)) throw new Error('Origem ou destino inválido.');
  if (!data(q.ida) || !data(q.volta)) throw new Error('Datas inválidas.');
  const c = { de: q.de, para: q.para, ida: q.ida, volta: q.volta, flex: int(q.flex, 0, 2, 0), pax: int(q.pax, 1, 8, 1),
    tubos: int(q.tubos, 0, 8, 0), caixas: int(q.caixas, 0, 8, 0), barracas: int(q.barracas, 0, 8, 0),
    ali: int(q.ali, 0, 2, 0), foto: int(q.foto, 0, N.FO.length - 1, 0), guia: q.guia === true,
    rot: typeof q.rot === 'string' ? q.rot : null, men: N.MEN.some(m => m.id === q.men) ? q.men : '', exp: {}, gr: {}, col: [] };
  const n = N.noites(c);
  if (c.ida <= N.iso(new Date()) || n < 1 || n > 30) throw new Error('Escolha datas futuras, com até 30 noites.');
  for (const [k, v] of Object.entries(q.exp || {})) if (N.EX.some(e => e.id === k)) c.exp[k] = /^\d{1,2}$/.test(String(v)) ? String(v) : '';
  return c;
}

/** Preço em centavos, recalculado aqui. n = número de mensalidades (1 = à vista). */
export function preco({ q, op, rc, fr, n = 1 }) {
  const c = limpa(q), o = N.opt(op);
  if (!o) throw new Error('Transporte inválido.');
  const pl = N.DE.find(d => d.id === c.para);
  const m = N.monta(c, o);
  if (!m.ok) throw new Error('Não há lugares para o grupo neste transporte.');
  if (o.max && m.C.air[c.de] > o.max) throw new Error('Rota fora do alcance do helicóptero.');
  const max = N.maxP(c);
  if (!Number.isInteger(n) || n < 1 || (n > 1 && n > max)) throw new Error('Número de mensalidades inválido.');
  const total = N.desc(m, { rc: rc === true, fr: fr === true }).t;
  return { total, n, parcela: i => Math.round(N.parc(total, n, i) * 100), nome: `proMato: ${N.OR[c.de].n} até ${pl.n}` };
}
