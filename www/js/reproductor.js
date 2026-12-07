/* Reproductor de canciones compartido por canciones.html (web) y cantar.html (tablet).
   Pinta las portadas en #songs y controla la barra #player. */
(function () {
  'use strict';
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fmt = s => { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const $ = id => document.getElementById(id);
  const list = window.CANCIONES || [];
  const audio = new Audio(); audio.preload = 'none';
  let cur = -1;

  const cover = (s, big) => `<span class="cover" style="--c1:${s.colors[0]};--c2:${s.colors[1]}">
      <i class="n n1">♪</i><i class="n n2">♫</i><i class="n n3">♪</i>
      <span class="ic">${s.icon}</span>${big ? '' : `<span class="eq"><i></i><i></i><i></i></span>`}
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

  function load(i, autoplay) {
    cur = (i + list.length) % list.length;
    const s = list[cur];
    audio.src = s.file;
    ui.title.textContent = s.title;
    ui.cover.innerHTML = cover(s, true);
    player.classList.add('ready');
    document.querySelectorAll('.song').forEach(b => b.classList.toggle('current', +b.dataset.i === cur));
    if ('mediaSession' in navigator) {
      navigator.mediaSession.metadata = new MediaMetadata({ title: s.title, artist: 'Las Aventuras de Alba' });
    }
    if (autoplay) audio.play().catch(() => {});
  }
  function toggle() { if (cur < 0) return load(0, true); audio.paused ? audio.play().catch(() => {}) : audio.pause(); }

  document.querySelectorAll('.song').forEach(b => b.addEventListener('click', () => {
    const i = +b.dataset.i; if (i === cur) toggle(); else load(i, true);
  }));
  ui.play.addEventListener('click', toggle);
  ui.prev.addEventListener('click', () => (audio.currentTime > 4 ? (audio.currentTime = 0) : load(cur - 1, true)));
  ui.next.addEventListener('click', () => load(cur + 1, true));
  ui.bar.addEventListener('click', e => {
    if (!audio.duration) return;
    const r = ui.bar.getBoundingClientRect(); audio.currentTime = audio.duration * (e.clientX - r.left) / r.width;
  });
  audio.addEventListener('ended', () => load(cur + 1, true));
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
  // Canción indicada en la URL (#nana)
  const fromHash = list.findIndex(s => '#' + s.id === location.hash);
  if (fromHash >= 0) load(fromHash, false);
})();
