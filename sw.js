const C='vingerkeus-v1';
const F=['./','./index.html','./manifest.json','./icon-180.png','./icon-192.png','./icon-512.png','./eggs/boxer.mp4','./eggs/boxer_sheet.webp','./eggs/boxer_face.jpg','./eggs/head.jpg','./eggs/f1.jpg','./eggs/f2.jpg','./eggs/f3.jpg','./eggs/f4.jpg','./eggs/p1.jpg','./eggs/p2.jpg','./eggs/p3.jpg','./eggs/p4.jpg','./eggs/rl_woman.jpg','./eggs/rl_teen.jpg','./eggs/rl_man.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
