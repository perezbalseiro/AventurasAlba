(function () {
  'use strict';
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const $ = id => document.getElementById(id);
  const fmt = d => new Date(d + 'T12:00:00').toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });

  // Información de las aventuras (el catálogo para jugar está en juegos.html)
  if ($('games-info')) $('games-info').innerHTML = AVENTURAS.map(a => `
    <article class="card ginfo">
      <img src="${esc(a.image)}" alt="" loading="lazy">
      <div>
        <b>${esc(a.title)}</b>${a.nueva ? ' <span class="new">¡Nueva!</span>' : ''}
        <p>${esc(a.desc)}</p>
        <span class="tags">${(a.tags || []).map(t => `<i>${esc(t)}</i>`).join('')}</span>
      </div>
    </article>`).join('');

  // Changelog
  if ($('changelog')) $('changelog').innerHTML = CHANGELOG.map(v => `
    <article class="card log">
      <header><b>v${esc(v.version)}</b><time datetime="${esc(v.date)}">${fmt(v.date)}</time></header>
      <ul>${v.changes.map(c => `<li>${esc(c)}</li>`).join('')}</ul>
    </article>`).join('');
  $('version').textContent = 'versión ' + SITE.version;

  // Descarga APK
  if ($('apk-link')) $('apk-link').href = SITE.apk;

  // Contacto: se envía a contacto.php (el correo del creador no aparece en la web)
  const form = $('contact-form'), note = $('contact-note');
  if (form) form.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = form.querySelector('button');
    btn.disabled = true; note.textContent = 'Enviando…'; note.className = 'hint';
    try {
      const r = await fetch(SITE.contactUrl, { method: 'POST', body: new FormData(form) });
      const d = await r.json();
      note.textContent = d.msg; note.className = 'hint ' + (d.ok ? 'ok' : 'err');
      if (d.ok) form.reset();
    } catch (err) {
      note.textContent = 'No se ha podido enviar. Comprueba la conexión e inténtalo otra vez.'; note.className = 'hint err';
    }
    btn.disabled = false;
  });

  // Estrellas de fondo
  const sky = document.querySelector('.stars');
  for (let i = 0; i < 70; i++) {
    const s = document.createElement('i');
    s.style.left = Math.random() * 100 + '%'; s.style.top = Math.random() * 100 + '%';
    s.style.animationDelay = Math.random() * 3 + 's';
    sky.appendChild(s);
  }

  if ('serviceWorker' in navigator && location.protocol === 'https:' && location.hostname !== 'localhost') {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
})();
