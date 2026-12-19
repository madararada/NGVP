const prefix='last-shift-'+self.registration.scope+'-',cacheName=prefix+'b27a5a334e7704';
const paths=["./assets/OFL.txt", "./assets/apple.png", "./assets/camp.webp", "./assets/cars.webp", "./assets/cover.webp", "./assets/echo.mp3", "./assets/flat.webp", "./assets/icon192.png", "./assets/icon512.png", "./assets/north.mp3", "./assets/people.webp", "./assets/rooms0.webp", "./assets/rooms1.webp", "./assets/rooms2.webp", "./assets/stills.webp", "./assets/title.ttf", "./assets/trees.webp", "./config.js", "./game.css", "./index.html", "./js/actions.js", "./js/audio.js", "./js/campaign.js", "./js/game.js", "./js/games.js", "./js/items.js", "./js/letters.js", "./js/main.js", "./js/render.js", "./js/sprites.js", "./js/story.js", "./js/ui.js", "./js/world.js", "./manifest.webmanifest"];
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName);
 await cache.addAll(paths.map(s=>new Request(s,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==cacheName)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
 event.respondWith((async()=>{
 const cache=await caches.open(cacheName);
 const file=await cache.match(req,{ignoreSearch:true});
 return file||(req.mode==='navigate'?await cache.match('./index.html'):null)||fetch(req)
 })())
});
