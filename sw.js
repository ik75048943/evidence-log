/* Iron Kingdom IP LLC — Evidence Log service worker.
   Added December 15, 2026 (visual + app layer): caches the site shell so the
   record opens fast on repeat visits and reads offline once visited.
   The session recordings (large .mp4 exhibits) are never cached — they
   stream from the network every time, exactly as published. */

var CACHE = 'ik-evidence-log-v1';
var SHELL = [
  './',
  './index.html',
  './support.html',
  './companies-visual.html',
  './refusals.html',
  './documents.html',
  './network.html',
  './ai-broadcast.html',
  './timeline.html',
  './record.html',
  './chain.html',
  './site.css',
  './app.js',
  './manifest.json',
  './crest.jpg',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(SHELL);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        return key === CACHE ? null : caches.delete(key);
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET') return;
  var url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (/\.mp4($|\?)/.test(url.pathname)) return; /* exhibits stream; never cached */
  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then(function (hit) {
      var network = fetch(request).then(function (response) {
        if (response && response.status === 200) {
          var copy = response.clone();
          caches.open(CACHE).then(function (cache) {
            cache.put(request, copy);
          });
        }
        return response;
      }).catch(function () {
        return hit;
      });
      return hit || network;
    })
  );
});
