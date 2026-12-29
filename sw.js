// Opens the app at once, even with no signal, and picks up a new version in the background.
const C='lock-in-v1',F=['./','icon-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;const key=e.request.mode==='navigate'?'./':e.request;e.respondWith(caches.open(C).then(async c=>{const old=await c.match(key),net=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(key,r.clone());return r});if(old){e.waitUntil(net.catch(()=>{}));return old}return net}))});
