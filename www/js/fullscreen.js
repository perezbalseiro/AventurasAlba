/* Aventuras siempre en horizontal y a pantalla completa (versión web).
   - Los navegadores solo dejan entrar en pantalla completa tras un toque, así que se activa con
     el primer toque y se recupera si se pierde. Una vez en pantalla completa se bloquea la
     orientación en horizontal (Chrome en Android).
   - Si el dispositivo está en vertical y no se puede girar solo (iPhone/iPad, o antes del primer
     toque), se tapa la pantalla con un aviso para girarlo.
   En la APK no hace nada: la app ya está fijada en horizontal. */
(function () {
  'use strict';
  var app = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  if (app) return;
  var mm = function (q) { return window.matchMedia && matchMedia(q).matches; };
  var installed = mm('(display-mode: fullscreen), (display-mode: standalone)');
  var touch = mm('(pointer: coarse)');
  if (!touch) return;
  var el = document.documentElement;
  var request = el.requestFullscreen || el.webkitRequestFullscreen;

  function lockLandscape() {
    try {
      var o = screen.orientation;
      if (o && o.lock) { var p = o.lock('landscape'); if (p && p.catch) p.catch(function () {}); }
    } catch (e) { /* no se puede bloquear */ }
  }
  function isFull() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }
  function go() {
    if (installed) { lockLandscape(); return; }
    if (!request) return;
    if (isFull()) { lockLandscape(); return; }
    try {
      var p = request.call(el, { navigationUI: 'hide' });
      if (p && p.then) p.then(lockLandscape, function () {}); else lockLandscape();
    } catch (e) { /* el navegador no lo permite */ }
  }
  // Cualquier toque vuelve a poner la pantalla completa (y el horizontal) si se ha perdido
  document.addEventListener('pointerup', go, true);
  document.addEventListener('touchend', go, true);
  if (!installed && request) window.albaFullscreen = go;

  // Aviso para girar el dispositivo cuando está en vertical
  var css = document.createElement('style');
  css.textContent =
    '.rotate-hint{position:fixed;inset:0;z-index:9999;display:none;flex-direction:column;align-items:center;justify-content:center;gap:4vh;' +
    'background:linear-gradient(180deg,#140f38,#3b2a7a);color:#ffd54f;font:900 clamp(1.3rem,6vw,2.2rem)/1.25 "Nunito","Trebuchet MS",system-ui,sans-serif;text-align:center;padding:8vw}' +
    '.rotate-hint .ph{width:22vw;max-width:140px;aspect-ratio:9/16;border:6px solid #fff;border-radius:18px;animation:alba-rot 2.2s ease-in-out infinite}' +
    '.rotate-hint small{color:#fff;font-weight:700;font-size:.6em;opacity:.85}' +
    '@keyframes alba-rot{0%,20%{transform:rotate(0)}50%,80%{transform:rotate(-90deg)}100%{transform:rotate(0)}}' +
    '@media (orientation:portrait){.rotate-hint{display:flex}}';
  document.head.appendChild(css);
  function addHint() {
    var d = document.createElement('div');
    d.className = 'rotate-hint';
    d.innerHTML = '<div class="ph"></div><div>Gira la tablet para jugar</div><small>Las aventuras se juegan en horizontal</small>';
    document.body.appendChild(d);
  }
  if (document.body) addHint(); else document.addEventListener('DOMContentLoaded', addHint);
})();
