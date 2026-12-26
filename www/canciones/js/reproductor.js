/* =====================================================================
   REPRODUCTOR DE CANCIONES, común a la web (canciones/index.html) y a la app (canciones/cantar.html).
   Pinta las portadas en #songs, controla la barra #player y la letra en modo karaoke (#lyrics).
   ===================================================================== */
(function () {
  'use strict';
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fmt = s => { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const $ = id => document.getElementById(id);
  const list = window.CANCIONES || [];
  const audio = new Audio(); audio.preload = 'none';
  let cur = -1;

  // Portada de una canción: su imagen (img) si la tiene; si no, el dibujo con notas sobre el degradado
  const cover = (s, big) => `<span class="cover" style="--c1:${s.colors[0]};--c2:${s.colors[1]}">
      ${s.img ? `<img class="foto" src="${s.img}" alt="">` : `<i class="n n1">♪</i><i class="n n2">♫</i><i class="n n3">♪</i>
      <span class="ic">${s.icon}</span>`}${big ? '' : `<span class="eq"><i></i><i></i><i></i></span>`}
    </span>`;

  $('songs').innerHTML = list.map((s, i) => `
    <button class="song" data-i="${i}" type="button">
      ${cover(s)}
      <span class="meta"><b>${esc(s.title)}</b><small>${fmt(s.duration)}</small></span>
    </button>`).join('');

  const player = $('player');
  const ui = {
    cover: player.querySelector('.p-cover'), title: player.querySelector('.p-title'), play: player.querySelector('.p-play'),
    prev: player.querySelector('.p-prev'), next: player.querySelector('.p-next'), bar: player.querySelector('.p-bar'),
    fill: player.querySelector('.p-fill'), time: player.querySelector('.p-time')
  };

  /* ---------- Letra en modo karaoke (js/letras.js) ----------
     Cada línea tiene el segundo en que empieza. Con ?ajustar en la URL, al tocar una línea
     mientras suena se guarda ese momento como su inicio (en este dispositivo) y se puede copiar. */
  const lyrics = (function () {
    const box = $('lyrics');
    if (!box) return { render() {}, update() {} };
    const LEAD = 0.25;                       // la línea se enciende un poco antes
    const tuning = new URLSearchParams(location.search).has('ajustar');
    const KEY = 'alba-letras-ajustes';
    const saved = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
    let lines = [], times = [], song = null, active = -2;

    function render(s) {
      song = s; active = -2;
      const L = ((window.LETRAS || {})[s.id] || []).map(x => x.slice());
      const adj = saved()[s.id] || {};
      let n = 0;
      L.forEach(x => { if (x[1]) { if (adj[n] != null) x[0] = adj[n]; n++; } });
      box.innerHTML = L.length
        ? '<div class="ly-pad"></div>' + L.map(x => x[1] ? `<p class="ly" data-t="${x[0]}"><span>${esc(x[1])}</span></p>` : '<p class="ly-gap"></p>').join('') + '<div class="ly-pad"></div>'
        : '<p class="ly-none">Esta canción todavía no tiene letra</p>';
      lines = [...box.querySelectorAll('p.ly')];
      times = lines.map(p => +p.dataset.t);
      box.scrollTop = 0;
      document.body.classList.add('has-song');
      const kt = document.querySelector('.k-title'); if (kt) kt.textContent = '🎤 ' + s.title;
      if (tuning) addTuning();
    }
    function update(t) {
      if (!lines.length) return;
      let i = -1;
      while (i + 1 < times.length && times[i + 1] <= t + LEAD) i++;
      if (i !== active) {
        lines.forEach((p, k) => { p.classList.toggle('on', k === i); p.classList.toggle('done', k < i); if (k !== i) p.style.removeProperty('--p'); });
        active = i;
        const target = lines[Math.max(i, 0)];
        box.scrollTo({ top: target.offsetTop - box.clientHeight / 2 + target.offsetHeight / 2, behavior: 'smooth' });
      }
      if (i >= 0) {
        const p = lines[i], len = p.textContent.length;
        const end = Math.min(times[i + 1] ?? Infinity, times[i] + len * 0.11 + 1.2);
        p.style.setProperty('--p', Math.min(100, Math.max(0, 100 * (t + LEAD - times[i]) / (end - times[i]))) + '%');
      }
    }
    function addTuning() {
      lines.forEach((p, k) => p.addEventListener('click', () => {
        if (audio.paused) return;
        const all = saved(); (all[song.id] = all[song.id] || {})[k] = Math.round(audio.currentTime * 10) / 10;
        localStorage.setItem(KEY, JSON.stringify(all));
        times[k] = all[song.id][k]; p.dataset.t = times[k]; p.classList.add('tuned'); active = -2;
      }));
      if (!$('ly-copy')) {
        const b = document.createElement('button'); b.id = 'ly-copy'; b.type = 'button'; b.className = 'ly-copy';
        b.textContent = '📋 Copiar tiempos ajustados';
        b.addEventListener('click', () => {
          const txt = JSON.stringify(saved());
          (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => { b.textContent = '✓ Copiado'; }, () => prompt('Copia esto:', txt));
        });
        box.after(b);
      }
    }
    return { render, update };
  })();

  function load(i, autoplay) {
    cur = (i + list.length) % list.length;
    const s = list[cur];
    audio.src = s.file;
    ui.title.textContent = s.title;
    ui.cover.innerHTML = cover(s, true);
    player.classList.add('ready');
    lyrics.render(s);
    document.querySelectorAll('.song').forEach(b => b.classList.toggle('current', +b.dataset.i === cur));
    if ('mediaSession' in navigator) {
      navigator.mediaSession.metadata = new MediaMetadata({ title: s.title, artist: 'Las Aventuras de Alba' });
    }
    if (autoplay) audio.play().catch(() => {});
  }
  function toggle() { if (cur < 0) return load(0, true); audio.paused ? audio.play().catch(() => {}) : audio.pause(); }

  // Al tocar una portada: en la app se pasa a la vista de karaoke; en la web estrecha (letra encima) se sube hasta la letra
  const karaokeApp = document.body.classList.contains('cantar');
  document.querySelectorAll('.song').forEach(b => b.addEventListener('click', () => {
    const i = +b.dataset.i; if (i === cur) toggle(); else load(i, true);
    if (karaokeApp) document.body.classList.add('karaoke');
    else if (innerWidth < 900) $('karaoke').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
  ui.play.addEventListener('click', toggle);
  ui.prev.addEventListener('click', () => (audio.currentTime > 4 ? (audio.currentTime = 0) : load(cur - 1, true)));
  ui.next.addEventListener('click', () => load(cur + 1, true));
  ui.bar.addEventListener('click', e => {
    if (!audio.duration) return;
    const r = ui.bar.getBoundingClientRect(); audio.currentTime = audio.duration * (e.clientX - r.left) / r.width;
  });
  audio.addEventListener('ended', () => load(cur + 1, true));
  audio.addEventListener('timeupdate', () => lyrics.update(audio.currentTime));
  audio.addEventListener('timeupdate', () => {
    ui.fill.style.width = (audio.duration ? 100 * audio.currentTime / audio.duration : 0) + '%';
    ui.time.textContent = fmt(audio.currentTime) + ' / ' + fmt(audio.duration || list[cur].duration);
  });
  const sync = () => {
    const playing = !audio.paused;
    ui.play.textContent = playing ? '⏸' : '▶';
    ui.play.setAttribute('aria-label', playing ? 'Pausa' : 'Reproducir');
    document.body.classList.toggle('playing', playing);
  };
  audio.addEventListener('play', sync); audio.addEventListener('pause', sync);
  if ('mediaSession' in navigator) {
    navigator.mediaSession.setActionHandler('previoustrack', () => load(cur - 1, true));
    navigator.mediaSession.setActionHandler('nexttrack', () => load(cur + 1, true));
  }
  // Canción indicada en la dirección (canciones/#nana). En la app (cantar#nana) se abre ya sonando con su letra
  const fromHash = list.findIndex(s => '#' + s.id === location.hash);
  if (fromHash >= 0) { load(fromHash, karaokeApp); if (karaokeApp) document.body.classList.add('karaoke'); }
})();
