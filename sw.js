const C='loichay-1';
self.oninstall=e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','icon-192.png','icon-512.png'])))};
self.onactivate=e=>e.waitUntil(clients.claim());
/* ưu tiên mạng để luôn có bản mới, mất mạng thì dùng bản đã lưu */
self.onfetch=e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET'||r.headers.has('range')||!(u.origin==location.origin||/fonts\.(googleapis|gstatic)\.com$/.test(u.host)))return;
e.respondWith(fetch(r).then(res=>{if(res.status==200){const copy=res.clone();caches.open(C).then(c=>c.put(r,copy))}return res}).catch(()=>caches.match(r,{ignoreSearch:true})))};
