(function () {
  'use strict';
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const $ = id => document.getElementById(id);
  const fmt = d => new Date(d + 'T12:00:00').toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });

  // Aventuras
  $('games').innerHTML = AVENTURAS.map(a => `
    <a class="game" href="${esc(a.url)}">
      <span class="pic"><img src="${esc(a.image)}" alt="" loading="lazy">${a.nueva ? '<span class="new">¡Nueva!</span>' : ''}</span>
      <span class="info">
        <b>${esc(a.title)}</b>
        <span>${esc(a.desc)}</span>
        <span class="tags">${(a.tags || []).map(t => `<i>${esc(t)}</i>`).join('')}</span>
        <span class="btn small">Jugar ▶</span>
      </span>
    </a>`).join('') + `
    <div class="game soon"><span class="info"><b>Próximamente…</b><span>Alba ya está preparando su caldero para la siguiente aventura.</span></span></div>`;

  // Changelog
  $('changelog').innerHTML = CHANGELOG.map(v => `
    <article class="card log">
      <header><b>v${esc(v.version)}</b><time datetime="${esc(v.date)}">${fmt(v.date)}</time></header>
      <ul>${v.changes.map(c => `<li>${esc(c)}</li>`).join('')}</ul>
    </article>`).join('');
  $('version').textContent = 'versión ' + SITE.version;

  // Descarga APK
  $('apk-link').href = SITE.apk;

  // Contacto: abre el correo del usuario con el mensaje ya escrito
  const form = $('contact-form'), note = $('contact-note');
  if (!SITE.contactEmail) {
    form.querySelectorAll('input, textarea, button').forEach(el => (el.disabled = true));
    note.textContent = 'El formulario de contacto estará disponible muy pronto.';
  }
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(form);
    const subject = encodeURIComponent('Las Aventuras de Alba – mensaje de ' + d.get('nombre'));
    const body = encodeURIComponent(d.get('mensaje') + '\n\n— ' + d.get('nombre'));
    location.href = `mailto:${SITE.contactEmail}?subject=${subject}&body=${body}`;
    note.textContent = 'Se abrirá tu aplicación de correo para enviar el mensaje. ¡Gracias!';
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
