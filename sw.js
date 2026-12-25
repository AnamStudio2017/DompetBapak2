const NAMA='calcash-v2';
const FILE=['./','./index.html','./jspdf.umd.min.js','./jspdf.plugin.autotable.min.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(NAMA).then(c=>Promise.allSettled(FILE.map(f=>c.add(f)))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!=NAMA&&n.startsWith('dompet-bapak')).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok){const salin=r.clone();e.waitUntil(caches.open(NAMA).then(c=>c.put(e.request,salin)))}
    return r;
  }).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())));
});
