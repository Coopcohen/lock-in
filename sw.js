// Opens the app at once, even with no signal, and picks up a new version in the background. When one arrives it tells the open app.
const C='lock-in-v2',F=['./','icon-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const fresh=async(c,req,key,old)=>{const r=await fetch(req,{cache:'no-cache'});if(!r.ok)return r;const copy=r.clone();if(old&&key==='./'){const[a,b]=await Promise.all([old.text(),r.clone().text()]);await c.put(key,copy);if(a!==b)(await self.clients.matchAll({includeUncontrolled:true})).forEach(x=>x.postMessage('new'))}else await c.put(key,copy);return r};
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;const page=e.request.mode==='navigate'||u.pathname.endsWith('/'),key=page?'./':e.request;
e.respondWith((async()=>{const c=await caches.open(C),old=await c.match(key),net=fresh(c,page?'./':e.request,key,old?.clone());if(old){e.waitUntil(net.catch(()=>{}));return old}return net})())});
