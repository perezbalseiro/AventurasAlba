/* =====================================================================
   SERVICE WORKER: caché para que la web y las aventuras funcionen sin conexión.
   - Sube VERSION en cada publicación, para que los dispositivos descarten la caché vieja.
   - Las aventuras se añaden solas desde la lista AVENTURAS (abajo): al crear una nueva,
     añádela ahí con sus ficheros de preguntas (js/data/).
   - Red primero (para recibir siempre las novedades) y, si no hay conexión, lo guardado.
   - No se guardan la APK (descargas/) ni los MP3 de las canciones (canciones/audio/).
   ===================================================================== */
const VERSION = 'aventuras-alba-v57';

// Páginas y ficheros comunes de la web y de la app
const COMUNES = [
  './', 'aventuras/', 'changelog', 'contacto', 'descargar', 'offline.html', 'manifest.webmanifest', 'favicon.ico',
  'css/portal.css', 'css/catalogo.css',
  'js/config.js', 'js/portal.js', 'js/app.js', 'js/catalogo.js', 'js/fullscreen.js', 'js/jugador.js',
  'img/alba-calle.jpg', 'img/alba-calle-cara.jpg', 'img/barrio.svg', 'img/icon-192.png', 'img/icon-512.png', 'img/icon-maskable-512.png', 'img/apple-touch-icon.png',
  'canciones/', 'canciones/cantar', 'canciones/css/reproductor.css', 'canciones/css/cantar.css',
  'canciones/js/canciones.js', 'canciones/js/letras.js', 'canciones/js/reproductor.js', 'canciones/js/cantar.js', 'canciones/img/alba-cantando.jpg', 'canciones/img/alberto.jpg', 'canciones/img/primas.jpg',
  'aventuras/quiz/quiz.css', 'aventuras/quiz/motor.js'
];
// Aventuras Quiz: carpeta y sus 6 ficheros de preguntas (todas tienen index.html, tema.css, aventura.js e imágenes)
const AVENTURAS = {
  SieteVidasDeSimba: ['comida', 'bano', 'juegos', 'veterinaria', 'jardin', 'siesta'],
  BosqueDeLasEstrellas: ['matematicas', 'lengua', 'valencia', 'naturales', 'sociales', 'ingles'],
  SalvaLaNavidad: ['navidad', 'hay', 'numeros', 'animales', 'frases', 'pueblo'],
  EscuelaDeLosNumeros: ['numeros', 'sumas', 'tablas', 'repartos', 'medidas', 'formas'],
  OlimpiadasDeLasPalabras: ['ortografia', 'silabas', 'gramatica', 'verbos', 'vocabulario', 'oraciones'],
  FallesMagiques: ['ortografia', 'vocabulari', 'gramatica', 'verbs', 'numeros', 'cultura'],
  TesoroDelMar: ['animales', 'plantas', 'cuerpo', 'materia', 'energia', 'planeta'],
  MapaPerdido: ['orientacion', 'paisajes', 'universo', 'comunitat', 'pueblo', 'historia']
};
const FILES = COMUNES.concat(...Object.entries(AVENTURAS).map(([a, datos]) => {
  const d = `aventuras/${a}/`;
  return [d, d + 'css/tema.css', d + 'js/aventura.js', d + 'img/alba.jpg', d + 'img/alba-cara.jpg', ...datos.map(x => `${d}js/data/${x}.js`)];
}));

// Instalar: descarga todo a la caché nueva
self.addEventListener('install', e => e.waitUntil(
  caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())
));
// Activar: borra las cachés de versiones anteriores
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
// Cada petición: red primero (y se actualiza la copia); sin conexión, la copia guardada.
// Al abrir una página, las redirecciones (301) se devuelven sin seguir (redirect: 'manual') para que las siga el
// navegador: si las sigue el service worker, el navegador rechaza la respuesta y sale «Página web no disponible».
self.addEventListener('fetch', e => {
  const url = e.request.url;
  if (e.request.method !== 'GET' || url.includes('/descargas/') || url.includes('/canciones/audio/') || url.includes('/api/')) return;
  const fresh = e.request.mode === 'navigate'
    ? fetch(url, { cache: 'no-cache', credentials: 'same-origin', redirect: 'manual' })
    : fetch(e.request, { cache: 'no-cache' });
  e.respondWith(fresh.then(r => { if (r.type === 'opaqueredirect') return r; const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request)));
});
