#!/usr/bin/env bash
# Instala ou atualiza o proMato na VPS, atrás do proxy reverso que já existe nela, com HTTPS.
# Uso (root), na pasta do app:  bash deploy/vps-preparar.sh --dominio promato.m3d.pro [--email voce@exemplo.com]
# É o que o GitHub Actions roda a cada push na main. Pode rodar quantas vezes quiser.
# Só mexe no serviço, na configuração e no certificado do proMato. Não altera outros sites nem /etc/m3d/comum.env.
set -euo pipefail
if [ "$(id -u)" -ne 0 ]; then exec sudo -n bash "$0" "$@"; fi
cd "$(dirname "$0")/.."
DIR="$(pwd)"; APP=promato; DOMINIO=""; EMAIL=""
while [ $# -gt 0 ]; do case "$1" in
  --dominio) DOMINIO="${2:-}"; shift 2 ;; --email) EMAIL="${2:-}"; shift 2 ;;
  *) echo "Opção desconhecida: $1" >&2; exit 2 ;; esac; done
[[ "$DOMINIO" =~ ^[a-z0-9.-]+$ ]] || { echo "Informe --dominio" >&2; exit 2; }
ok(){ echo "✔ $*"; }; av(){ echo "! $*"; }; erro(){ echo "✘ $*" >&2; }
export DEBIAN_FRONTEND=noninteractive
instalar(){ apt-get update -qq >/dev/null; apt-get install -y -qq "$@" >/dev/null; }

# ---------- Node e usuário ----------
if ! command -v node >/dev/null || [ "$(node -p 'process.versions.node.split(".")[0]')" -lt 20 ]; then
  erro "O proMato precisa do Node 20 ou mais novo, e esta VPS tem $(node -v 2>/dev/null || echo nenhum). Não atualizo sozinho para não afetar os outros apps."; exit 1
fi
ok "Node $(node -v)"
id "$APP" >/dev/null 2>&1 || useradd --system --no-create-home --shell /usr/sbin/nologin "$APP"

# ---------- porta (só na primeira vez) ----------
E="$DIR/server/.env"
[ -f "$E" ] || cp "$DIR/server/.env.example" "$E"
chmod 600 "$E"
ler(){ { grep -E "^$1=" "$E" || true; } | tail -1 | cut -d= -f2-; }
gravar(){ if grep -qE "^$1=" "$E"; then sed -i "s|^$1=.*|$1=$2|" "$E"; else echo "$1=$2" >> "$E"; fi; }
usada(){ ss -ltnH | awk '{print $4}' | grep -qE "[:.]$1\$" || grep -rqsE "127\.0\.0\.1:$1\b|localhost:$1\b" /etc/nginx /etc/caddy; }
if [ -z "$(ler PORT)" ]; then p=3100; while usada "$p"; do p=$((p+1)); done; gravar PORT "$p"; fi
PORTA="$(ler PORT)"; gravar HOST 127.0.0.1; gravar PUBLIC_URL "https://$DOMINIO"
ok "Porta interna $PORTA, só em 127.0.0.1"
[ -s /etc/m3d/comum.env ] && ok "Credenciais comuns encontradas" || av "Sem /etc/m3d/comum.env: o app sobe sem IA. Na VPS: m3d-env importar /opt/appet/server/.env"

# ---------- serviço ----------
install -d -o "$APP" -g "$APP" -m 700 "$DIR/server/data"
(cd "$DIR/server" && npm ci --omit=dev --ignore-scripts --no-audit --no-fund --loglevel=error >/dev/null)
sed "s#__DIR__#$DIR#g" "$DIR/deploy/promato.service" > /etc/systemd/system/$APP.service
systemctl daemon-reload; systemctl enable "$APP" >/dev/null 2>&1; systemctl restart "$APP"
for _ in $(seq 1 20); do curl -fsS --max-time 3 "http://127.0.0.1:$PORTA/api/health" >/dev/null 2>&1 && break; sleep 1; done
curl -fsS --max-time 5 "http://127.0.0.1:$PORTA/api/health" | grep -q '"app":"promato"' || { erro "O serviço não respondeu"; journalctl -u "$APP" -n 30 --no-pager; exit 1; }
ok "Serviço $APP ativo"

# ---------- proxy reverso e HTTPS ----------
IP="$(curl -fsS4 --max-time 6 https://api.ipify.org || true)"; DNS="$( { getent ahostsv4 "$DOMINIO" || true; } | awk 'NR==1{print $1}')"
if systemctl is-active --quiet nginx; then
  if [ -d /etc/nginx/sites-available ]; then CONF="/etc/nginx/sites-available/$DOMINIO.conf"; LINK="/etc/nginx/sites-enabled/$DOMINIO.conf"; else CONF="/etc/nginx/conf.d/$DOMINIO.conf"; LINK=""; fi
  OUTRO="$(grep -rlsE "server_name[^;]*\b${DOMINIO//./\\.}\b" /etc/nginx/sites-enabled /etc/nginx/conf.d 2>/dev/null | grep -vxF -e "$CONF" -e "$LINK" || true)"
  [ -z "$OUTRO" ] || { erro "$DOMINIO já está configurado em: $OUTRO. Remova de lá antes de publicar."; exit 1; }
  CERT="/etc/letsencrypt/live/$DOMINIO"; mkdir -p /var/www/html
  escrever(){
    local h2="listen 443 ssl; listen [::]:443 ssl; http2 on;"; [ "${1:-}" = antigo ] && h2="listen 443 ssl http2; listen [::]:443 ssl http2;"
    local px="    client_max_body_size 300k;
    location / {
        proxy_pass http://127.0.0.1:$PORTA;
        proxy_set_header Host \$host;
        proxy_set_header X-Forwarded-For \$remote_addr;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_read_timeout 120s;
    }"
    { echo "# proMato: gerado por deploy/vps-preparar.sh (regravado a cada atualização)"
      echo "server { listen 80; listen [::]:80; server_name $DOMINIO;"
      echo "    location /.well-known/acme-challenge/ { root /var/www/html; }"
      if [ -f "$CERT/fullchain.pem" ]; then
        echo "    location / { return 301 https://\$host\$request_uri; }"; echo "}"
        echo "server { $h2 server_name $DOMINIO;"
        echo "    ssl_certificate $CERT/fullchain.pem; ssl_certificate_key $CERT/privkey.pem;"
        [ -f /etc/letsencrypt/options-ssl-nginx.conf ] && echo "    include /etc/letsencrypt/options-ssl-nginx.conf;"
      fi
      echo "$px"; echo "}"; } > "$CONF"
    [ -z "$LINK" ] || ln -sf "$CONF" "$LINK"
  }
  aplicar(){
    [ -f "$CONF" ] && cp -p "$CONF" "/tmp/$APP-nginx.anterior" || rm -f "/tmp/$APP-nginx.anterior"
    escrever; nginx -t >/dev/null 2>&1 || escrever antigo
    # se a configuração não passar, volta a anterior: os outros sites não podem cair por causa deste
    if ! nginx -t; then if [ -f "/tmp/$APP-nginx.anterior" ]; then cp -p "/tmp/$APP-nginx.anterior" "$CONF"; else rm -f "$CONF" ${LINK:+"$LINK"}; fi; erro "nginx recusou a configuração; nada foi alterado."; exit 1; fi
    systemctl reload nginx
  }
  aplicar; ok "nginx: $DOMINIO -> 127.0.0.1:$PORTA"
  if [ ! -f "$CERT/fullchain.pem" ]; then
    if [ -n "$DNS" ] && [ "$DNS" = "$IP" ]; then
      command -v certbot >/dev/null || instalar certbot
      M=(--register-unsafely-without-email); [ -n "$EMAIL" ] && M=(-m "$EMAIL")
      # O Certbot só atende um pedido por vez na VPS: espera a vez dos outros apps, sem interromper ninguém.
      certificado(){ local saida; for i in $(seq 1 16); do
        if saida="$(certbot certonly --webroot -w /var/www/html -d "$DOMINIO" --non-interactive --agree-tos --deploy-hook "systemctl reload nginx" "${M[@]}" 2>&1)"; then return 0; fi
        grep -q "Another instance of Certbot" <<<"$saida" || { echo "$saida" | tail -12; return 1; }
        [ "$i" -gt 1 ] || { av "Certbot ocupado, aguardando:"; ps -eo pid,etime,args | grep -i "[c]ertbot" | cut -c1-160 || true; }
        sleep 20; done; av "Certbot continuou ocupado:"; ps -eo pid,etime,args | grep -i "[c]ertbot" | cut -c1-160 || true; return 1; }
      if certificado; then aplicar; ok "HTTPS ativo, com renovação automática"
      else av "O certificado não saiu agora. Rode o workflow de novo em alguns minutos."; fi
    else av "DNS de $DOMINIO aponta para ${DNS:-nada}, e esta VPS é ${IP:-desconhecida}: sem HTTPS por enquanto."; fi
  else ok "Certificado HTTPS já existe"; fi
elif systemctl is-active --quiet caddy; then
  F=/etc/caddy/Caddyfile; cp -p "$F" "$F.antes-promato"; sed -i '/# promato-inicio/,/# promato-fim/d' "$F"
  printf '# promato-inicio\n%s {\n    reverse_proxy 127.0.0.1:%s\n}\n# promato-fim\n' "$DOMINIO" "$PORTA" >> "$F"
  caddy validate --config "$F" --adapter caddyfile >/dev/null 2>&1 || { cp -p "$F.antes-promato" "$F"; erro "Caddy recusou a configuração; nada foi alterado."; exit 1; }
  systemctl reload caddy; ok "Caddy: $DOMINIO -> 127.0.0.1:$PORTA"
else erro "Não encontrei nginx nem Caddy ativos nesta VPS. Aponte o proxy de $DOMINIO para http://127.0.0.1:$PORTA."; exit 1; fi

# ---------- conferência ----------
echo "Provedores com chave: $(for k in ANTHROPIC_API_KEY GEMINI_API_KEY OPENAI_API_KEY; do grep -qE "^$k=.+" /etc/m3d/comum.env 2>/dev/null && printf '%s ' "$k"; done)"
D="$(date -d '+200 days' +%F)"; V="$(date -d '+204 days' +%F)"
R="$(curl -sS --max-time 100 -o /dev/null -w '%{http_code}' -H 'content-type: application/json' "http://127.0.0.1:$PORTA/api/experiencia" -d "{\"texto\":\"casal, rio e jantar, 4 dias\",\"q\":{\"de\":\"GO\",\"para\":\"p1\",\"ida\":\"$D\",\"volta\":\"$V\",\"pax\":2}}" || true)"
if [ "$R" = 200 ]; then ok "IA respondeu"; else av "IA não respondeu ($R):"; journalctl -u "$APP" --since "-3 min" --no-pager -o cat | grep -F '[ia]' | tail -3 | cut -c1-300 || true; fi
sleep 3
if curl -fsS --max-time 15 "https://$DOMINIO/api/health"; then echo; ok "https://$DOMINIO no ar"; else av "https://$DOMINIO ainda não abre de fora (DNS ou HTTPS)."; fi
