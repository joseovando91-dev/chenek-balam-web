// Service worker de Chichonal Agenda (PWA). Alcance: /app-el-chichonal
const CACHE = 'chichonal-agenda-v1';
const CORE = ['/app-el-chichonal', '/app-el-chichonal/manifest.json', '/app-el-chichonal/icon-192.png', '/app-el-chichonal/icon-512.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).catch(() => {})); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('chichonal-agenda-') && k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  // Red primero; si no hay conexión, la copia guardada
  e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)).catch(() => {}); return res; })
    .catch(() => caches.match(r).then(m => m || caches.match('/app-el-chichonal'))));
});
