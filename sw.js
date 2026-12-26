// WOUNDLESS 1.11.1 c88342e3b0
const N='woundless',BASE=new URL('./',self.location).href,S=['manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'].map(x=>new URL(x,BASE).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>Promise.all(S.map(u=>fetch(u,{cache:'reload'}).then(r=>r.ok&&c.put(u,r)).catch(()=>{})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request,u=q.url.split('#')[0].split('?')[0];if(q.method!=='GET'||!u.startsWith(BASE))return;
 if(q.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(N),old=await c.match(BASE),net=fetch(BASE,{cache:'no-cache'}).then(r=>{if(!r.ok)throw r.status;c.put(BASE+'__next',r.clone());return r;});if(!old)return net;return Promise.race([net.catch(()=>old),new Promise(z=>setTimeout(()=>z(old),3000))]);})());return;}
 e.respondWith(caches.open(N).then(async c=>{const h=await c.match(q);if(h)return h;return fetch(q);}));});
