const CACHE='laba-pwa-static-v7-1';
const ASSETS=['./manifest.webmanifest','./icon.png','./pwa-icon.svg','./offline.html','./pwa.js'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS))));
self.addEventListener('activate',event=>event.waitUntil(Promise.all([caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('laba-pwa-static-')&&k!==CACHE).map(k=>caches.delete(k)))),self.clients.claim()])));
self.addEventListener('fetch',event=>{const r=event.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin)return;if(r.mode==='navigate'){event.respondWith(fetch(r).catch(()=>caches.match(new URL('./offline.html',self.registration.scope).href)));return;}if(ASSETS.some(p=>new URL(p,self.registration.scope).href===u.href)){event.respondWith(caches.match(r).then(c=>c||fetch(r)));}});
