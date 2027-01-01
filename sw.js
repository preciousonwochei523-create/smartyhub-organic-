/* SmartyHub: makes the site installable. Network first, nothing cached, so updates show instantly. */
self.addEventListener("install",e=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{});
