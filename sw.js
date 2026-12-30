const C='dse-12',F=['./','index.html','lineaire.json','pr.json','manifest.json','icon.svg','https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.js','https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.css'];
oninstall=e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))};
onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('dse-')&&n!=C).map(n=>caches.delete(n)))));
onfetch=e=>{if(!e.request.url.includes('data.geopf.fr'))e.respondWith(caches.open(C).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)))};
