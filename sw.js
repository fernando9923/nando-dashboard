// Service worker: hanya meng-cache "cangkang" aplikasi supaya bisa dibuka/di-install.
// Semua data (sales, toko, nota) SELALU diambil langsung dari server -- tidak pernah dari cache.
const CACHE = 'dashboard-nt-v7';
const SHELL = ['./', 'index.html', 'config.js?v=7', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }));
  self.skipWaiting();
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }));
  self.clients.claim();
});

self.addEventListener('fetch', function (e) {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return; // API (script.google.com) tidak disentuh
  // network-first: kalau online selalu dapat versi terbaru; kalau offline pakai cache
  e.respondWith(
    fetch(req, { cache: 'no-cache' }).then(function (res) {
      const copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(req, copy); });
      return res;
    }).catch(function () { return caches.match(req).then(function (r) { return r || caches.match('./'); }); })
  );
});
