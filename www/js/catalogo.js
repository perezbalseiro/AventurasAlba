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

  // Etiquetas fijas de cada aventura: tipo de juego y asignatura
  const chips = a => [a.tipo, a.asignatura].filter(Boolean).length
    ? `<span class="chips">${[a.tipo, a.asignatura].filter(Boolean).map((t, i) => `<i class="${i ? 'subj' : 'kind'}">${esc(t)}</i>`).join('')}</span>` : '';

  let total = 0;
  document.getElementById('shelf').innerHTML = AVENTURAS.map((a, i) => {
    const st = stars(a); if (st) total += st;
    return `<a class="tile" href="${esc(a.url)}" style="--c:${esc(a.color || '#7c4dff')};animation-delay:${i * 0.12}s">
      <img src="${esc(a.cover || a.image)}" alt="">
      ${a.notes ? '<span class="notes" aria-hidden="true"><i>♪</i><i>♫</i><i>♪</i><i>♬</i></span>' : ''}
      ${a.nueva ? '<span class="badge">¡Nueva!</span>' : ''}
      ${st ? `<span class="got">★ ${st}</span>` : ''}
      <span class="label"><span class="txt">${chips(a)}<b>${esc(a.short || a.title)}</b></span><span class="play">▶</span></span>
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

  // Nombre del jugador: se pide una vez aquí y lo usan todas las aventuras
  const who = document.getElementById('who');
  const showWho = () => { const n = Jugador.get(); who.hidden = !n; who.innerHTML = n ? `👋 ¡Hola, <b>${esc(n)}</b>!` : ''; };
  function askName() {
    const box = document.createElement('div');
    box.className = 'update-box name-box';
    box.innerHTML = `<form class="update-card" role="dialog" aria-modal="true" aria-labelledby="nm-t" autocomplete="off">
      <h2 id="nm-t">¿Cómo te llamas?</h2>
      <p>Te llamaremos así en todas las aventuras y saldrás en los rankings con tus estrellas.</p>
      <input id="nm-in" type="text" maxlength="${Jugador.MAX}" value="${esc(Jugador.get())}" placeholder="Tu nombre" aria-label="Tu nombre" enterkeyhint="go">
      <p class="nm-err" id="nm-err" aria-live="polite"></p>
      <div class="update-btns">
        <button class="btn-upd" type="submit">¡Vamos!</button>
        ${Jugador.get() ? '<button class="btn-later" type="button" id="nm-cancel">Cancelar</button>' : ''}
      </div>
    </form>`;
    document.body.prepend(box);
    const input = box.querySelector('#nm-in'), err = box.querySelector('#nm-err');
    setTimeout(() => input.focus(), 50);
    const cancel = box.querySelector('#nm-cancel'); if (cancel) cancel.addEventListener('click', () => box.remove());
    box.querySelector('form').addEventListener('submit', async e => {
      e.preventDefault();
      const n = Jugador.clean(input.value);
      if (!Jugador.valid(n)) { err.textContent = `Escribe tu nombre con letras (máximo ${Jugador.MAX}).`; return; }
      if (!(await Jugador.check(n))) { err.textContent = 'Ese nombre no vale. ¡Prueba con otro!'; return; }
      Jugador.set(n); box.remove(); showWho();
    });
  }
  who.addEventListener('click', askName);
  showWho();
  if (!Jugador.get()) askName();

  // Aviso de versión nueva de la APK (solo dentro de la app de Android)
  const inApp = !!(window.AlbaApp || window.Capacitor || sessionStorage.getItem('alba-app') || /[?&]app\b/.test(location.search));
  if (inApp && window.SITE && SITE.apkVersion) {
    // Las APK antiguas no saben decir su versión: cuentan como la 1
    const installed = window.AlbaApp && AlbaApp.version ? Number(AlbaApp.version()) || 1 : 1;
    const skipped = Number(sessionStorage.getItem('alba-update-later') || 0);
    if (installed < SITE.apkVersion && skipped !== SITE.apkVersion) {
      const apkUrl = new URL(SITE.apk, location.href).href;
      const canOpen = !!(window.AlbaApp && AlbaApp.openUrl);
      const box = document.createElement('div');
      box.className = 'update-box';
      box.innerHTML = `<div class="update-card" role="dialog" aria-modal="true" aria-labelledby="upd-t">
        <h2 id="upd-t">✨ ¡Hay una versión nueva de la app!</h2>
        <p>Actualízala para tener todas las novedades.</p>
        ${canOpen ? '' : '<p class="small">Abre <b>aventurasalba.es/descargar</b> en el navegador de la tablet y descarga la app.</p>'}
        ${installed < 2 ? '<p class="small">Esta vez, si Android dice que no se puede instalar, desinstala antes la app y vuelve a instalarla. Se borrarán las estrellas guardadas en la tablet, pero tu récord se queda en el ranking.</p>' : ''}
        <div class="update-btns">
          ${canOpen ? '<button class="btn-upd" id="upd-go" type="button">⬇️ Actualizar</button>' : ''}
          <button class="btn-later" id="upd-later" type="button">Ahora no</button>
        </div>
      </div>`;
      document.body.appendChild(box);
      const later = () => { sessionStorage.setItem('alba-update-later', SITE.apkVersion); box.remove(); };
      box.querySelector('#upd-later').addEventListener('click', later);
      const go = box.querySelector('#upd-go');
      if (go) go.addEventListener('click', () => { AlbaApp.openUrl(apkUrl); later(); });
    }
  }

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
