/* Catálogo de juegos: la pantalla que se ve en la APK. Pensada para tablet en horizontal. */
(function () {
  'use strict';
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // Estrellas conseguidas en cada aventura (si la aventura guarda progreso con su clave)
  function stars(a) {
    if (!a.progressKey) return null;
    try { const s = JSON.parse(localStorage.getItem(a.progressKey)) || {}; return Object.values(s.stars || {}).reduce((t, n) => t + n, 0); }
    catch (e) { return null; }
  }

  let total = 0;
  document.getElementById('shelf').innerHTML = AVENTURAS.map((a, i) => {
    const st = stars(a); if (st) total += st;
    return `<a class="tile" href="${esc(a.url)}" style="--c:${esc(a.color || '#7c4dff')};animation-delay:${i * 0.12}s">
      <img src="${esc(a.cover || a.image)}" alt="">
      ${a.notes ? '<span class="notes" aria-hidden="true"><i>♪</i><i>♫</i><i>♪</i><i>♬</i></span>' : ''}
      ${a.nueva ? '<span class="badge">¡Nueva!</span>' : ''}
      ${st ? `<span class="got">★ ${st}</span>` : ''}
      <span class="label"><b>${esc(a.short || a.title)}</b><span class="play">▶</span></span>
    </a>`;
  }).join('') + `<div class="tile soon" style="animation-delay:${AVENTURAS.length * 0.12}s"><span class="q">?</span><span class="label"><b>Próximamente</b></span></div>`;

  // Flechas discretas a los lados cuando hay más aventuras de las que caben
  const shelf = document.getElementById('shelf');
  const prev = document.querySelector('.arrow.prev'), next = document.querySelector('.arrow.next');
  const arrows = () => {
    const max = shelf.scrollWidth - shelf.clientWidth;
    prev.hidden = shelf.scrollLeft <= 4; next.hidden = shelf.scrollLeft >= max - 4;
  };
  const step = dir => { const t = shelf.querySelector('.tile'); shelf.scrollBy({ left: dir * (t ? t.offsetWidth + parseFloat(getComputedStyle(shelf).columnGap || 0) : shelf.clientWidth / 2), behavior: 'smooth' }); };
  prev.addEventListener('click', () => step(-1)); next.addEventListener('click', () => step(1));
  shelf.addEventListener('scroll', arrows, { passive: true }); addEventListener('resize', arrows); arrows();

  // Botón «Salir» (solo en la app de Android, que expone AlbaApp.exit)
  const exitBtn = document.getElementById('exit');
  const appExit = () => {
    if (window.AlbaApp && AlbaApp.exit) return () => AlbaApp.exit();
    const P = window.Capacitor && Capacitor.Plugins && Capacitor.Plugins.App;
    return P && P.exitApp ? () => P.exitApp() : null;
  };
  const doExit = appExit();
  if (exitBtn && doExit) { exitBtn.hidden = false; exitBtn.addEventListener('click', doExit); }

  // Aviso de pantalla completa en tablet (desaparece al tocar)
  const hint = document.getElementById('tap-hint');
  if (hint && window.albaFullscreen && !document.fullscreenElement) {
    hint.hidden = false;
    document.addEventListener('pointerup', () => { hint.hidden = true; }, { once: true });
  }

  if (total) { const el = document.getElementById('stars-total'); el.textContent = '★ ' + total; el.hidden = false; }

  // Cielo
  const sky = document.querySelector('.sky');
  for (let i = 0; i < 60; i++) {
    const s = document.createElement('i');
    s.style.left = Math.random() * 100 + '%'; s.style.top = Math.random() * 100 + '%';
    s.style.animationDelay = Math.random() * 3 + 's';
    sky.appendChild(s);
  }

  if ('serviceWorker' in navigator && location.protocol === 'https:' && location.hostname !== 'localhost') {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
})();
