/* Menyimpan kerangka aplikasi agar cepat dibuka. Isi Tertata tetap diambil langsung dari internet. */
const VERSI = 'tertata-v3';
const BERKAS = ['./', 'index.html', 'manifest.webmanifest', 'tertata-logo-splash.png', 'tertata-favicon.png', 'tertata-ikon-192.png', 'tertata-ikon-512.png', 'tertata-ikon-maskable-512.png', 'tertata-apple-touch.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSI).then(c => c.addAll(BERKAS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== VERSI).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) return;
  /* Halaman utama: coba internet dulu supaya selalu versi terbaru, kalau gagal pakai simpanan */
  e.respondWith(
    fetch(e.request).then(r => {
      const salin = r.clone();
      caches.open(VERSI).then(c => c.put(e.request, salin));
      return r;
    }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html')))
  );
});
