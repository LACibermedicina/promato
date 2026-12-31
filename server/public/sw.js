// Abre o app e os vouchers sem sinal: rede primeiro, cópia guardada quando ela falha. Nada de /api é guardado.
const C='promato-2',F=['./','index.html','nucleo.js','voxel.js','idiomas.js','gusto-dieta.js','qrcode.js','manifest.webmanifest','icone-192.png'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.startsWith('/api/'))return;
  const s=new AbortController(),t=setTimeout(()=>s.abort(),5000);
  e.respondWith(fetch(e.request,{signal:s.signal}).then(r=>{clearTimeout(t);if(r.ok&&!u.search){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(async()=>await caches.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'?caches.match('index.html'):Response.error())))});
