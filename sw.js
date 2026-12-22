// Notifikasi push (Firebase Cloud Messaging web). Dibungkus try/catch supaya kalau gagal dimuat, cache aplikasi tetap jalan.
try {
  importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js');
  importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js');
  firebase.initializeApp({
    apiKey: "AIzaSyC5yaIFKyHsHnEqJP7f1VYBwk7mJxEvYMo",
    authDomain: "nando-teknik.firebaseapp.com",
    projectId: "nando-teknik",
    storageBucket: "nando-teknik.firebasestorage.app",
    messagingSenderId: "578663701378",
    appId: "1:578663701378:web:48e2846d8126502b3fcd9b"
  });
  // Pesan DATA dari backend (type 'otorisasi'): notifikasinya dibuat di sini.
  firebase.messaging().onBackgroundMessage(function (payload) {
    var d = (payload && payload.data) || {};
    if (d.type !== 'otorisasi' || d.tipe !== 'minta') return;
    var retur = d.jenis === 'RETUR' ? '[RETUR] ' : '';
    return self.registration.showNotification('Request otorisasi: ' + retur + (d.customer || ''), {
      body: (d.penjual || '') + ' \u2022 ' + (d.ringkas || '') + ' \u2022 ketuk untuk memeriksa',
      icon: 'icons/icon-192.png',
      badge: 'icons/icon-192.png',
      tag: 'otor-' + (d.notaId || ''),
      data: { url: './#otor' }
    });
  });
} catch (e) { /* push tidak aktif, aplikasi tetap jalan */ }

self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var url = (e.notification.data && e.notification.data.url) || './#otor';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) {
      if ('focus' in list[i]) { list[i].postMessage({ type: 'buka-otor' }); return list[i].focus(); }
    }
    return self.clients.openWindow(url);
  }));
});

// Service worker: hanya meng-cache "cangkang" aplikasi supaya bisa dibuka/di-install.
// Semua data (sales, toko, nota) SELALU diambil langsung dari server -- tidak pernah dari cache.
const CACHE = 'dashboard-nt-v8';
const SHELL = ['./', 'index.html', 'config.js?v=8', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png'];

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
