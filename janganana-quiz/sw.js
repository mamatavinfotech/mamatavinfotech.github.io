/* जनगणना क्विज़: पूरी ऐप मोबाइल में। कोई भी फ़ाइल बदलें तो C का अंक बढ़ाएँ। */
const C='jquiz-1',S=['./','data.js','quiz.js','quiz2.js','ginti.js','manifest.json','icon-192.png','icon-512.png'],F=/^fonts\.(googleapis|gstatic)\.com$/;
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(S.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('jquiz-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;const own=u.origin===location.origin;
 if(!own&&!F.test(u.hostname))return;if(u.pathname.endsWith('ginti.html'))return;
 e.respondWith(caches.open(C).then(async c=>{const o=await c.match(q,{ignoreSearch:own});if(o)return o;const r=await fetch(q);if(!own&&(r.ok||r.type==='opaque'))c.put(q,r.clone());return r}))});
