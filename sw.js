const C='dse-1',F=['./','index.html','lineaire.json','pr.json','manifest.json','icon.svg','https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.js','https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.css'];
oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)));
onfetch=e=>{if(!e.request.url.includes('data.geopf.fr'))e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))};
