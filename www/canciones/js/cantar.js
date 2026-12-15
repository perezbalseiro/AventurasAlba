/* «Canta con Alba» en la app (canciones/cantar.html): la flecha ← vuelve de la letra a las
   portadas (y de las portadas al catálogo), flechas para deslizar las portadas y cielo de estrellas. */
(function () {
  'use strict';
  const wall = document.getElementById('songs');
  document.getElementById('back').addEventListener('click', e => {
    if (document.body.classList.contains('karaoke')) { e.preventDefault(); document.body.classList.remove('karaoke'); }
  });
  // Cada flecha avanza el 80 % de lo que se ve; se recalculan al salir del karaoke
  const actualizar = AlbaUI.flechas(wall, () => wall.clientWidth * 0.8);
  new MutationObserver(actualizar).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  AlbaUI.cielo(50);
})();
