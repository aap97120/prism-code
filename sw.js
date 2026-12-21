// Prism Code offline cache. Bump CACHE on every release.
const CACHE = 'prismcode-v11';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'js/audio.js', 'js/art.js', 'js/episode1.js', 'js/art2.js', 'js/common.js', 'js/episode2.js', 'js/art3.js', 'js/episode3.js', 'js/art4.js', 'js/episode4.js', 'js/art5.js', 'js/episode5.js', 'js/art6.js', 'js/episode6.js', 'js/art7.js', 'js/episode7.js', 'js/art8.js', 'js/episode8.js', 'js/art9.js', 'js/episode9.js', 'js/art10.js', 'js/episode10.js', 'js/player.js', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (u.origin !== location.origin) { // fonts: cache as they load
    e.respondWith(caches.open(CACHE).then(c => c.match(e.request).then(r => r || fetch(e.request).then(res => { if (res.ok || res.type === 'opaque') c.put(e.request, res.clone()); return res; }))));
    return;
  }
  // network first so new episodes show up, cache when offline
  e.respondWith(fetch(e.request).then(res => { if (res.ok) caches.open(CACHE).then(c => c.put(e.request, res.clone())); return res; }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
});
