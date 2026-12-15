// Service worker: guarda la interfaz en el celular para que abra rápido.
// Las llamadas a Apps Script (otro dominio) NO se guardan: los datos siempre vienen del servidor.
// Si cambias archivos de la app, sube el número de versión para que los celulares se actualicen.
const CACHE = 'bodega-ambato-v1';
const SHELL = ['./', 'index.html', 'config.js', 'manifest.json', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  e.respondWith(caches.match(req).then(cached => {
    const red = fetch(req).then(res => {
      if (res && res.ok) { const copia = res.clone(); caches.open(CACHE).then(c => c.put(req, copia)); }
      return res;
    }).catch(() => cached || caches.match('index.html'));
    return cached || red;
  }));
});
