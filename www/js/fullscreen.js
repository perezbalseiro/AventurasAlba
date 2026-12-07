/* Pantalla completa en tablet/móvil (versión web).
   Los navegadores solo permiten entrar en pantalla completa tras un toque, así que
   se activa con el primer toque en la página y se recupera si se pierde.
   No se aplica en la APK ni si la web ya está instalada en la pantalla de inicio. */
(function () {
  'use strict';
  var app = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  var installed = window.matchMedia && matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches;
  var touch = window.matchMedia && matchMedia('(pointer: coarse)').matches;
  var el = document.documentElement;
  var request = el.requestFullscreen || el.webkitRequestFullscreen;
  if (app || installed || !touch || !request) return;

  function isFull() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }
  function go() {
    if (isFull()) return;
    try {
      var p = request.call(el, { navigationUI: 'hide' });
      if (p && p.catch) p.catch(function () {});
    } catch (e) { /* el navegador no lo permite */ }
  }
  // Cualquier toque vuelve a poner la pantalla completa si se ha perdido
  document.addEventListener('pointerup', go, true);
  document.addEventListener('touchend', go, true);
  window.albaFullscreen = go;
})();
