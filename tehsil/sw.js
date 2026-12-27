/* तहसील ऐप: ढाँचा और अक्षर मोबाइल में, ताकि बिना इंटरनेट भी तुरंत खुले */
const C='tehsil-3',S=['./','manifest.json','icon-192.png','icon-512.png'],H=/^(fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com)$/;
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(S)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tehsil-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||/(ok|ver)\.json$|\.enc$/.test(u.pathname))return;
 const own=u.origin===location.origin&&u.pathname.startsWith(new URL('./',location).pathname);if(!own&&!H.test(u.hostname))return;
 e.respondWith(caches.open(C).then(async c=>{const key=q.mode==='navigate'?'./':q,o=await c.match(key),n=()=>fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(key,r.clone());return r});
  if(o){if(own)e.waitUntil(n().catch(()=>{}));return o}return n()}))});
