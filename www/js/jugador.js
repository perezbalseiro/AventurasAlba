/* Jugador común a todas las aventuras: su nombre se pide una vez en el catálogo
   y cada aventura lo usa para hablarle y para su ranking. Se guarda en el dispositivo. */
(function () {
  'use strict';
  const KEY = 'alba-jugador';
  const MAX = 12;
  const clean = n => String(n || '').replace(/\s+/g, ' ').trim();
  const valid = n => n.length > 0 && n.length <= MAX && /^\p{L}[\p{L} '·.-]*$/u.test(n);
  window.Jugador = {
    MAX,
    clean,
    valid,
    get() {
      try {
        const n = (JSON.parse(localStorage.getItem(KEY)) || {}).name;
        if (n) return n;
        // Si ya lo escribió en el Bosque (versión anterior), se aprovecha
        const old = ((JSON.parse(localStorage.getItem('alba-estrellas-v1')) || {}).player || {}).name;
        if (old && valid(old)) { this.set(old); return old; }
      } catch (e) { /* nada */ }
      return '';
    },
    set(name) { localStorage.setItem(KEY, JSON.stringify({ name: clean(name) })); },
    // Comprueba en el servidor que el nombre se puede usar (sin palabrotas). Sin conexión, se acepta.
    async check(name, base) {
      try {
        const r = await fetch((base || '') + 'api/ranking?nombre=' + encodeURIComponent(name), { cache: 'no-store' });
        const d = await r.json();
        return d.ok !== false;
      } catch (e) { return true; }
    }
  };
})();
