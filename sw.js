const CACHE="yofukashi-v8";
const FILES=["./","./index.html","./article-sample.html","./brain.html","./clock.html","./safe.html","./rem.html","./manifest.webmanifest","./apple-touch-icon-v2.png","./icon-192-v2.png","./icon-512-v2.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("yofukashi-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(caches.match(e.request).then(cached=>cached||fetch(e.request).catch(()=>caches.match("./index.html"))))});