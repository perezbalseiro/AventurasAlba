/* =====================================================================
   JUGADOR: nombre común a todas las aventuras
   ---------------------------------------------------------------------
   Se pide una sola vez, en el catálogo (js/catalogo.js), y cada aventura lo usa
   para hablarle y para su ranking. Se guarda en el dispositivo (localStorage).
   Máximo 12 letras; el servidor (api/ranking.php) rechaza las palabrotas.
   ===================================================================== */
(function () {
  'use strict';
  const KEY = 'alba-jugador';
  const MAX = 12;
  // Raíz de la web (este fichero está en js/), para llamar a la API desde cualquier carpeta
  const API = new URL('../api/ranking', document.currentScript.src).href;
  const clean = n => String(n || '').replace(/\s+/g, ' ').trim();
  // Solo letras (de cualquier idioma), espacios y unos pocos signos; debe empezar por letra
  const valid = n => n.length > 0 && n.length <= MAX && /^\p{L}[\p{L} '·.-]*$/u.test(n);

  window.Jugador = {
    MAX,
    clean,
    valid,
    get() {
      try { return (JSON.parse(localStorage.getItem(KEY)) || {}).name || ''; } catch (e) { return ''; }
    },
    set(name) { localStorage.setItem(KEY, JSON.stringify({ name: clean(name) })); },
    // Pregunta al servidor si el nombre se puede usar. Sin conexión, se acepta.
    async check(name) {
      try {
        const r = await fetch(API + '?nombre=' + encodeURIComponent(name), { cache: 'no-store' });
        const d = await r.json();
        return d.ok !== false;
      } catch (e) { return true; }
    }
  };
})();
