/* =====================================================================
   CATÁLOGO DE AVENTURAS (aventuras/index.html): lo que abre la APK.
   Pensado para tablet en horizontal: caben 4 tarjetas y el resto se desliza con flechas.
   Necesita: js/config.js (SITE, AVENTURAS), js/jugador.js y js/app.js.
   ===================================================================== */
(function () {
  'use strict';
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const $ = id => document.getElementById(id);

  // Estrellas conseguidas en una aventura (leídas de su progreso guardado en el dispositivo)
  function stars(a) {
    if (!a.progressKey) return 0;
    try { return Object.values((JSON.parse(localStorage.getItem(a.progressKey)) || {}).stars || {}).reduce((t, n) => t + n, 0); }
    catch (e) { return 0; }
  }
  // Chapas fijas de cada aventura: tipo de juego (dorada) y asignatura
  const chips = a => {
    const t = [a.tipo, a.asignatura].filter(Boolean);
    return t.length ? `<span class="chips">${t.map((x, i) => `<i class="${i ? 'subj' : 'kind'}">${esc(x)}</i>`).join('')}</span>` : '';
  };

  /* ---------- Tarjetas ---------- */
  const shelf = $('shelf');
  let total = 0;
  shelf.innerHTML = AVENTURAS.map((a, i) => {
    const st = stars(a); total += st;
    return `<a class="tile" href="${esc(SITE.ruta(a.url))}" style="--c:${esc(a.color || '#7c4dff')};animation-delay:${i * 0.12}s">
      <img src="${esc(SITE.ruta(a.image))}" alt="">
      ${a.notes ? '<span class="notes" aria-hidden="true"><i>♪</i><i>♫</i><i>♪</i><i>♬</i></span>' : ''}
      ${a.nueva ? '<span class="badge">¡Nueva!</span>' : ''}
      ${st ? `<span class="got">★ ${st}</span>` : ''}
      <span class="label"><span class="txt">${chips(a)}<b>${esc(a.short || a.title)}</b></span><span class="play">▶</span></span>
    </a>`;
  }).join('') + `<div class="tile soon" style="animation-delay:${AVENTURAS.length * 0.12}s"><span class="q">?</span><span class="label"><b>Próximamente</b></span></div>`;
  // Cada flecha avanza una tarjeta
  AlbaUI.flechas(shelf, () => { const t = shelf.querySelector('.tile'); return t.offsetWidth + parseFloat(getComputedStyle(shelf).columnGap || 0); });
  if (total) { $('stars-total').textContent = '★ ' + total; $('stars-total').hidden = false; }

  /* ---------- Botón «Salir» (solo en la APK: apk/MainActivity.java expone AlbaApp.exit) ---------- */
  if (window.AlbaApp && AlbaApp.exit) { $('exit').hidden = false; $('exit').addEventListener('click', () => AlbaApp.exit()); }

  /* ---------- Nombre del jugador: se pide una vez aquí y lo usan todas las aventuras ---------- */
  const who = $('who');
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
    const cancel = box.querySelector('#nm-cancel');
    if (cancel) cancel.addEventListener('click', () => box.remove());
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

  /* ---------- Aviso de versión nueva de la APK (solo dentro de la app) ----------
     Si la APK instalada es más antigua que SITE.apkVersion, ofrece descargar la nueva. */
  if (document.documentElement.classList.contains('app') && SITE.apkVersion) {
    const installed = window.AlbaApp && AlbaApp.version ? Number(AlbaApp.version()) || 1 : 1;   // las APK más antiguas no saben decirlo
    const skipped = Number(sessionStorage.getItem('alba-update-later') || 0);
    if (installed < SITE.apkVersion && skipped !== SITE.apkVersion) {
      const canOpen = !!(window.AlbaApp && AlbaApp.openUrl);
      const box = document.createElement('div');
      box.className = 'update-box';
      box.innerHTML = `<div class="update-card" role="dialog" aria-modal="true" aria-labelledby="upd-t">
        <h2 id="upd-t">✨ ¡Hay una versión nueva de la app!</h2>
        <p>Actualízala para tener todas las novedades.</p>
        ${canOpen ? '' : '<p class="small">Abre <b>aventurasalba.es/descargar</b> en el navegador de la tablet y descarga la app.</p>'}
        <div class="update-btns">
          ${canOpen ? '<button class="btn-upd" id="upd-go" type="button">⬇️ Actualizar</button>' : ''}
          <button class="btn-later" id="upd-later" type="button">Ahora no</button>
        </div>
      </div>`;
      document.body.appendChild(box);
      const later = () => { sessionStorage.setItem('alba-update-later', SITE.apkVersion); box.remove(); };
      box.querySelector('#upd-later').addEventListener('click', later);
      const go = box.querySelector('#upd-go');
      if (go) go.addEventListener('click', () => { AlbaApp.openUrl(SITE.ruta(SITE.apk)); later(); });
    }
  }

  /* ---------- Aviso «Toca para pantalla completa» (web en tablet; desaparece al tocar) ---------- */
  const hint = $('tap-hint');
  if (window.albaFullscreen && !document.fullscreenElement) {
    hint.hidden = false;
    document.addEventListener('pointerup', () => { hint.hidden = true; }, { once: true });
  }

  AlbaUI.cielo(60);
  AlbaUI.serviceWorker();
})();
