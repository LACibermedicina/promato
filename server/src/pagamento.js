// Links de pagamento no modelo do APPET (server/src/payments.js): Stripe Checkout ou Mercado Pago.
import Stripe from 'stripe';
const env = process.env;
const stripe = env.STRIPE_SECRET_KEY ? new Stripe(env.STRIPE_SECRET_KEY) : null;
const TESTE = /^(sk|rk)_test_/.test(env.STRIPE_SECRET_KEY || '');
const MP = env.MERCADOPAGO_BASE_URL || 'https://api.mercadopago.com';
let PMC = (TESTE ? env.STRIPE_PMC_TEST : env.STRIPE_PMC_LIVE) || null;
export const provedor = () => env.PAYMENT_PROVIDER || 'stripe';
/** A cobrança real só liga com PAGAMENTO_REAL=sim, mesmo que as chaves comuns existam na VPS. */
export const pronto = () => env.PAGAMENTO_REAL === 'sim' && (provedor() === 'stripe' ? !!(stripe && env.STRIPE_WEBHOOK_SECRET) : provedor() === 'mercadopago' && !!env.MERCADOPAGO_ACCESS_TOKEN);

export async function criaLink({ id, nome, centavos }) {
  const volta = `${env.PUBLIC_URL}/?pagamento=ok#buscar`, cancela = `${env.PUBLIC_URL}/#resumo`;
  if (provedor() === 'stripe') {
    const p = { mode: 'payment', client_reference_id: id, metadata: { app: 'promato', pedido: id }, success_url: volta, cancel_url: cancela,
      line_items: [{ quantity: 1, price_data: { currency: 'brl', unit_amount: centavos, product_data: { name: nome } } }] };
    const cria = x => stripe.checkout.sessions.create(x);
    let s;
    try { s = await cria(PMC ? { ...p, payment_method_configuration: PMC } : p); }
    catch (e) { if (!PMC || !/payment_method_configuration/i.test(e.param || e.message || '')) throw e; PMC = null; s = await cria(p); }
    return { url: s.url, ref: s.id };
  }
  const r = await fetch(MP + '/checkout/preferences', { method: 'POST', headers: { 'content-type': 'application/json', authorization: `Bearer ${env.MERCADOPAGO_ACCESS_TOKEN}` },
    body: JSON.stringify({ items: [{ title: nome, quantity: 1, unit_price: centavos / 100, currency_id: 'BRL' }], external_reference: id,
      back_urls: { success: volta, pending: volta, failure: cancela }, auto_return: 'approved', notification_url: `${env.PUBLIC_URL}/api/pay/webhook/mercadopago` }) });
  const d = await r.json();
  if (!r.ok) throw new Error(`Mercado Pago respondeu ${r.status}`);
  return { url: d.init_point, ref: d.id };
}
/** Consulta direta, para o caso de o aviso do Stripe atrasar. */
export async function consultaStripe(ref) {
  if (!stripe || !ref) return null;
  const s = await stripe.checkout.sessions.retrieve(ref);
  return { id: s.client_reference_id, pago: s.payment_status === 'paid', centavos: s.amount_total };
}
export function avisoStripe(corpo, assinatura) {
  if (!stripe || !env.STRIPE_WEBHOOK_SECRET) throw new Error('Stripe não configurado');
  const ev = stripe.webhooks.constructEvent(corpo, assinatura, env.STRIPE_WEBHOOK_SECRET), o = ev.data.object;
  // A conta é a mesma de outros apps: só interessa o que foi criado aqui.
  if (!['checkout.session.completed', 'checkout.session.async_payment_succeeded'].includes(ev.type) || o.metadata?.app !== 'promato') return null;
  return { id: o.client_reference_id, pago: o.payment_status === 'paid', centavos: o.amount_total };
}
export async function consultaMP(idPag) {
  const r = await fetch(`${MP}/v1/payments/${encodeURIComponent(idPag)}`, { headers: { authorization: `Bearer ${env.MERCADOPAGO_ACCESS_TOKEN}` } });
  if (!r.ok) return null;
  const d = await r.json();
  return { id: d.external_reference, pago: d.status === 'approved', centavos: Math.round(d.transaction_amount * 100) };
}
