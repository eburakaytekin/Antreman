/* İnternetsiz çalışma: uygulama önce telefondaki kopyadan açılır, internet varsa arkadan güncellenir. */
const C='antrenman-v8';
const F=['./','./index.html','./manifest.json','./icon-180.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
  const key=q.mode==='navigate'?'./index.html':q;
  const net=fetch(q).then(r=>{if(r&&r.ok){const c=r.clone();caches.open(C).then(x=>x.put(key,c))}return r}).catch(()=>null);
  e.waitUntil(net.then(()=>{}));
  e.respondWith(caches.match(key,{ignoreSearch:true}).then(hit=>hit||net.then(r=>r||caches.match('./index.html')).then(r=>r||Response.error())));
});
