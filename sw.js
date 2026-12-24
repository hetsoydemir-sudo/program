const S='p-33a06d748c',D=["./", "ikon.png", "f/f.css", "f/0.woff2", "f/1.woff2", "f/10.woff2", "f/11.woff2", "f/12.woff2", "f/13.woff2", "f/14.woff2", "f/15.woff2", "f/16.woff2", "f/17.woff2", "f/18.woff2", "f/19.woff2", "f/2.woff2", "f/20.woff2", "f/21.woff2", "f/22.woff2", "f/23.woff2", "f/3.woff2", "f/4.woff2", "f/5.woff2", "f/6.woff2", "f/7.woff2", "f/8.woff2", "f/9.woff2"];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(S).then(c=>c.addAll(D)))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('p-')&&x!=S).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// sayfa: önce ağ (4 sn), olmazsa saklanan; diğerleri: önce saklanan
addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
 if(r.mode=='navigate')e.respondWith(fetch(r,{cache:'no-cache',signal:AbortSignal.timeout(4000)}).then(y=>{if(!y.ok)throw 0;const k=y.clone();e.waitUntil(caches.open(S).then(c=>c.put('./',k)));return y}).catch(()=>caches.match('./')));
 else e.respondWith(caches.match(r).then(y=>y||fetch(r)))});
