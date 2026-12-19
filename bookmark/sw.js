const C='bm-v3',T='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js',F=['./','index.html','manifest.webmanifest','icon.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all([c.addAll(F),fetch(T,{mode:'no-cors'}).then(r=>c.put(T,r)).catch(()=>{})])));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  const u=e.request.url;
  if(u===T){e.respondWith(caches.match(u,{ignoreVary:true}).then(r=>r||fetch(e.request).then(x=>{const c=x.clone();caches.open(C).then(k=>k.put(u,c));return x})));return}
  if(new URL(u).origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{if(!u.includes('?')){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
