// The website's own helper, on purpose empty. People who opened the old web app have its offline helper,
// which also covers this folder: it would keep old copies of these pages and block the recitation.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
