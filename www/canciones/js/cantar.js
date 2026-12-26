/* «Canta con Alba» en la app (canciones/cantar.html): la flecha ← vuelve de la letra a las
   portadas (y de las portadas al catálogo), flechas para deslizar las portadas y cielo de estrellas. */
(function () {
  'use strict';
  const wall = document.getElementById('songs');
  const back = document.getElementById('back');
  // Si se llega desde una aventura (cantar?desde=<Carpeta>#cancion), la flecha ← vuelve a ella
  const desde = new URLSearchParams(location.search).get('desde') || '';
  const aventura = /^[A-Za-z]+$/.test(desde);
  if (aventura) { back.href = '../aventuras/' + desde + '/'; back.setAttribute('aria-label', 'Volver a la aventura'); }
  back.addEventListener('click', e => {
    if (!aventura && document.body.classList.contains('karaoke')) { e.preventDefault(); document.body.classList.remove('karaoke'); }
  });
  // Cada flecha avanza el 80 % de lo que se ve; se recalculan al salir del karaoke
  const actualizar = AlbaUI.flechas(wall, () => wall.clientWidth * 0.8);
  new MutationObserver(actualizar).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  AlbaUI.cielo(50);
})();
