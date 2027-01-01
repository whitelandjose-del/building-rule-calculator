const CACHE='building-rule-v34';
const MAPS='crz-2024-11'; // CRZ map pictures: kept across releases, change only when new map sheets are added
const FILES=['./','./index.html','./qa.js','./zones.js','./crz.js','./vendor/leaflet/leaflet.js','./vendor/leaflet/leaflet.css','./logo.png','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon-180.png','./og-image.jpg','./handbook.html'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE&&n!==MAPS).map(n=>caches.delete(n)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 if(/\/crz\/\d\d\/.*\.webp$/.test(e.request.url)){e.respondWith(caches.open(MAPS).then(c=>c.match(e.request).then(m=>m||fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone()).catch(()=>{});return r}))));return}
 e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c)).catch(()=>{});return r}).catch(()=>caches.match(e.request).then(m=>m||caches.match('./index.html'))))});
