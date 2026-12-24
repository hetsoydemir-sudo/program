const S='p-7476cf6156',D=["./", "ikon.png", "f/f.css", "f/0.woff2", "f/1.woff2", "f/2.woff2", "f/3.woff2"];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(S).then(c=>c.addAll(D)))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('p-')&&x!=S).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// sayfa: önce ağ (4 sn), olmazsa saklanan; diğerleri: önce saklanan
addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
 if(r.mode=='navigate')e.respondWith(fetch(r,{cache:'no-cache',signal:AbortSignal.timeout(4000)}).then(y=>{if(!y.ok)throw 0;const k=y.clone();e.waitUntil(caches.open(S).then(c=>c.put('./',k)));return y}).catch(()=>caches.match('./')));
 else e.respondWith(caches.match(r).then(y=>y||fetch(r)))});
