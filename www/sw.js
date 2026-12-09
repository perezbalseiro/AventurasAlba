/* Caché para jugar sin conexión. Sube VERSION al publicar cambios. */
const VERSION = 'aventuras-alba-v46';
const G = 'BosqueDeLasEstrellas/';
const N = 'SalvaLaNavidad/';
const FILES = ['./', 'css/portal.css', 'js/config.js', 'js/portal.js', 'aventuras', 'changelog', 'contacto', 'descargar', 'canciones', 'cantar', 'css/reproductor.css', 'css/cantar.css', 'js/canciones.js', 'js/reproductor.js', 'js/letras.js', 'css/catalogo.css', 'js/catalogo.js', 'js/fullscreen.js', 'js/jugador.js', 'img/alba-calle.jpg', 'img/alba-calle-cara.jpg', 'img/alba-cantando.jpg', 'img/barrio.svg', 'favicon.ico', 'img/icon-192.png', 'img/icon-512.png', 'img/icon-maskable-512.png', 'img/apple-touch-icon.png', 'manifest.webmanifest', 'offline.html',
  G, G + 'css/style.css', G + 'js/characters.js', G + 'js/engine.js', G + 'js/game.js',
  G + 'js/data/matematicas.js', G + 'js/data/lengua.js', G + 'js/data/valencia.js', G + 'js/data/naturales.js',
  G + 'js/data/sociales.js', G + 'js/data/ingles.js', G + 'img/alba.jpg', G + 'img/alba-cara.jpg',
  N, N + 'css/style.css', N + 'js/characters.js', N + 'js/engine.js', N + 'js/game.js',
  N + 'js/data/navidad.js', N + 'js/data/hay.js', N + 'js/data/numeros.js', N + 'js/data/animales.js',
  N + 'js/data/frases.js', N + 'js/data/pueblo.js', N + 'img/alba.jpg', N + 'img/alba-cara.jpg'];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
// Red primero (para recibir novedades), caché si no hay conexión. Las descargas (APK) y las canciones (MP3) no se cachean.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || e.request.url.includes('/descargas/') || e.request.url.includes('/canciones/audio/')) return;
  // Siempre se pregunta al servidor (no-cache) para no servir versiones viejas guardadas por el navegador
  const fresh = e.request.mode === 'navigate'
    ? fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin' })
    : fetch(e.request, { cache: 'no-cache' });
  e.respondWith(fresh.then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request)));
});
