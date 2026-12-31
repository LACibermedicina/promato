# proMato

Viagens porta a porta até o Rio Araguaia: transporte em até três trechos, experiências, refeições e voucher que abre sem sinal. Endereço: https://promato.m3d.pro

**Situação:** demonstração. Preços, hospedagens e colaboradores são de exemplo, e o pagamento é simulado.

| Pasta | Conteúdo |
|---|---|
| `server/public/` | App: `index.html`, `nucleo.js` (dados e preços), `voxel.js` (ícones e cenário), `gusto-dieta.js` (regras de dieta do Gusto), `idiomas.js` (tradução para espanhol, italiano, chinês, alemão e russo; texto novo em português precisa de uma linha no dicionário) |
| `server/src/` | IA, pagamento e cálculo de preço no servidor |
| `deploy/` | Instalação na VPS: serviço, proxy reverso e HTTPS |

## Rodar aqui

    cd server && npm ci && npm test
    PORT=3200 PUBLIC_URL=http://localhost:3200 npm start

## Publicar

Cada push na `main` testa e publica na VPS. O repositório precisa do segredo `VPS_SSH_KEY`, o mesmo do APPET. O script escolhe uma porta livre, cria o serviço `promato`, configura o nginx ou o Caddy e emite o certificado. Ele não mexe nos outros sites.

## Credenciais

As chaves de IA e pagamento vêm de `/etc/m3d/comum.env`, administrado com `m3d-env` (veja `ENV-COMUM.md` no APPET). Nenhuma chave fica neste repositório.

- **IA:** Claude, Gemini e OpenAI, nesta ordem. Limite de 10 pedidos por endereço a cada 10 minutos e de `IA_LIMITE_DIA` por dia.
- **Pagamento:** desligado. Para cobrar de verdade, troque os dados de exemplo por ofertas reais, cadastre o webhook e ponha `PAGAMENTO_REAL=sim` em `server/.env`.

Webhook do Stripe: `https://promato.m3d.pro/api/pay/webhook/stripe`, com `checkout.session.completed` e `checkout.session.async_payment_succeeded`.

## O que falta para operar

Reserva de lugares, repasse aos parceiros, login, banco de dados e devoluções pelo app. Os pedidos ficam em `server/data/pedidos.json`.
