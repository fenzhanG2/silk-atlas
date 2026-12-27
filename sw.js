const NAME = 'silk-atlas 348b1a8324', FILES = ["./","./app.webmanifest","./assets/app-3bca6dcb.bin","./assets/brush-KACkE_zx.woff2","./assets/map-62d127c7.jpg","./assets/text-DQOBc-h7.woff2","./icon.svg"];
self.addEventListener('install', (e) => e.waitUntil(caches.open(NAME).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: f.startsWith('./assets/') ? 'default' : 'reload' }))))));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((all) => Promise.all(all.filter((n) => n.startsWith('silk-atlas ') && n !== NAME).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const { request } = e, url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== location.origin) return;
  if (request.mode === 'navigate') {
    e.respondWith(fetch(request.url, { cache: 'no-cache' }).catch(async () => (await caches.match('./')) || Response.error()));
    return;
  }
  e.respondWith(caches.match(request).then((kept) => kept || fetch(request).then((r) => {
    if (r.ok && /\/(assets|rules)\//.test(url.pathname)) { const copy = r.clone(); caches.open(NAME).then((c) => c.put(request, copy)).catch(() => {}); }
    return r;
  })));
});
