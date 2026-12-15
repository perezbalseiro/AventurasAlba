/* =====================================================================
   PÁGINAS DE LA WEB (portada, canciones, descargar, novedades, contacto, 404)
   Rellena lo que sale de js/config.js y da vida al menú y a los adornos.
   ===================================================================== */
(function () {
  'use strict';
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const $ = id => document.getElementById(id);
  const fecha = d => new Date(d + 'T12:00:00').toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });

  // Portada: ficha de cada aventura con sus etiquetas (tipo, asignatura y temas)
  if ($('games-info')) $('games-info').innerHTML = AVENTURAS.map(a => `
    <article class="card ginfo">
      <img src="${esc(SITE.ruta(a.image))}" alt="" loading="lazy">
      <div>
        <b>${esc(a.title)}</b>${a.nueva ? ' <span class="new">¡Nueva!</span>' : ''}
        <p>${esc(a.desc)}</p>
        <span class="tags">${[a.tipo, a.asignatura].filter(Boolean).map(t => `<i class="main">${esc(t)}</i>`).join('')}${(a.tags || []).map(t => `<i>${esc(t)}</i>`).join('')}</span>
      </div>
    </article>`).join('');

  // Novedades (Changelog)
  if ($('changelog')) $('changelog').innerHTML = CHANGELOG.map(v => `
    <article class="card log">
      <header><b>v${esc(v.version)}</b><time datetime="${esc(v.date)}">${fecha(v.date)}</time></header>
      <ul>${v.changes.map(c => `<li>${esc(c)}</li>`).join('')}</ul>
    </article>`).join('');

  // Versión en el pie y enlace de descarga de la APK
  if ($('version')) $('version').textContent = 'versión ' + SITE.version;
  if ($('apk-link')) $('apk-link').href = SITE.ruta(SITE.apk);

  // Contacto: se envía a api/contacto.php (el correo del creador no aparece en la web)
  const form = $('contact-form'), note = $('contact-note');
  if (form) form.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = form.querySelector('button');
    btn.disabled = true; note.textContent = 'Enviando…'; note.className = 'hint';
    try {
      const r = await fetch(SITE.ruta(SITE.contactUrl), { method: 'POST', body: new FormData(form) });
      const d = await r.json();
      note.textContent = d.msg; note.className = 'hint ' + (d.ok ? 'ok' : 'err');
      if (d.ok) form.reset();
    } catch (err) {
      note.textContent = 'No se ha podido enviar. Comprueba la conexión e inténtalo otra vez.'; note.className = 'hint err';
    }
    btn.disabled = false;
  });

  // Menú del móvil (☰): se abre y se cierra al tocar fuera o elegir una opción
  const burger = document.querySelector('.burger'), menu = $('menu');
  if (burger && menu) {
    const close = () => { menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); };
    burger.addEventListener('click', e => { e.stopPropagation(); const o = menu.classList.toggle('open'); burger.setAttribute('aria-expanded', String(o)); });
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
    document.addEventListener('click', e => { if (!menu.contains(e.target)) close(); });
  }

  // Edad de Alba, calculada sola (nació el 22/09/2018)
  const t = new Date();
  const age = t.getFullYear() - 2018 - (t.getMonth() < 8 || (t.getMonth() === 8 && t.getDate() < 22) ? 1 : 0);
  document.querySelectorAll('[data-age]').forEach(el => (el.textContent = age));

  // Hojas de otoño que caen poco a poco por el fondo
  const scene = document.querySelector('.scene');
  if (scene && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const LEAVES = ['🍂', '🍁', '🍃'];
    for (let i = 0; i < 12; i++) {
      const l = document.createElement('i'); l.className = 'leaf';
      l.textContent = LEAVES[i % 3];
      l.style.left = Math.random() * 100 + '%';
      l.style.animationDuration = 12 + Math.random() * 12 + 's';
      l.style.animationDelay = -Math.random() * 20 + 's';
      l.style.fontSize = 14 + Math.random() * 14 + 'px';
      scene.appendChild(l);
    }
  }

  // Caché para que la web funcione sin conexión (solo en la web publicada)
  if ('serviceWorker' in navigator && location.protocol === 'https:' && location.hostname !== 'localhost') {
    navigator.serviceWorker.register(SITE.ruta('sw.js')).catch(() => {});
  }
})();
