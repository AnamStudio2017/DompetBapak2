const NAMA='dompet-bapak-v1';
const FILE=['./','./index.html',
'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js',
'https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(NAMA).then(c=>c.addAll(FILE)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok){const salin=r.clone();e.waitUntil(caches.open(NAMA).then(c=>c.put(e.request,salin)))}
    return r;
  }).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())));
});
