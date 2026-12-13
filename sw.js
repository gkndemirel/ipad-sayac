// İnternet yokken de açılabilmesi için uygulama dosyalarını cihazda saklar.
// Önce ağdan dener (güncellemeler gelsin), ağ yoksa saklanan kopyayı verir.
var CACHE = 'sayac-v8';
var FILES = ['./', './index.html', './apple-touch-icon.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE)
      .then(function (c) { return c.addAll(FILES); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.filter(function (k) { return k !== CACHE; })
          .map(function (k) { return caches.delete(k); }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  var url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  // Sürüm dosyası hiç saklanmaz, her zaman ağdan gelir
  if (/version\.json$/.test(url.pathname)) return;

  // Sayfanın kendisi: GitHub tarayıcıya 10 dakika saklama izni veriyor. Güncellemeler
  // hemen gelsin diye o önbellek atlanır (adrese benzersiz bir ek konur).
  var isPage = e.request.mode === 'navigate' || /(\/|\.html)$/.test(url.pathname);
  var network = isPage
    ? fetch(url.origin + url.pathname + '?_=' + Date.now(), { cache: 'no-store', credentials: 'same-origin' })
    : fetch(e.request);

  e.respondWith(
    network
      .then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
        }
        return res;
      })
      .catch(function () {
        return caches.match(e.request, { ignoreSearch: true }).then(function (r) {
          return r || caches.match('./');
        });
      })
  );
});
