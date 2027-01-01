const CACHE='tfilah-vetorah-v34';
const CORE=['./','./index.html','./manifest.webmanifest','./assets/icon-kotel-torat-emet.svg','./assets/kotel.svg','./assets/mishnah-by-letter.json','./assets/tehillim119.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('tfilah-vetorah-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(url.origin!==location.origin)return;
  if(url.pathname.endsWith('.mp4'))return; // videos stream from network, not cached
  /* network first: always show the newest version, cache only as offline fallback */
  e.respondWith(fetch(req,{cache:'no-store'}).then(res=>{
    if(res&&res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy));}
    return res;
  }).catch(()=>caches.match(req)));
});
