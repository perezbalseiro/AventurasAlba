/* Permite jugar sin conexión una vez cargado. Cambia VERSION al publicar cambios. */
const VERSION = 'alba-v2';
const FILES = ['./', 'index.html', 'css/style.css', 'js/characters.js', 'js/engine.js', 'js/game.js',
  'js/data/matematicas.js', 'js/data/lengua.js', 'js/data/valencia.js', 'js/data/naturales.js',
  'js/data/sociales.js', 'js/data/ingles.js', 'img/icon.svg', 'img/alba.jpg', 'img/alba-cara.jpg', 'img/icon-192.png', 'img/icon-512.png', 'manifest.webmanifest'];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
// Red primero (para recibir niveles nuevos), caché si no hay conexión
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request)));
});
