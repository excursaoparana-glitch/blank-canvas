// No caching of credentials, personal data, or catalog requests. Network-only.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&e.request.mode==='navigate')e.respondWith(fetch(e.request).catch(()=>new Response('Você está offline. Reconecte-se para acessar a Paranatour.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}})));});
