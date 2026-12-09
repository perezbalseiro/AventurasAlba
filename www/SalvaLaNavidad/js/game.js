/* Alba Saves Christmas — aventura de inglés (3º de Primaria). Lógica del juego. */
(function () {
  'use strict';
  const app = document.getElementById('app');
  const SAVE_KEY = 'alba-navidad-v1';
  const HERO = { name: 'Alba', birth: { y: 2018, m: 9, d: 22 } };

  // ---------- Guardado ----------
  function load() {
    try { return JSON.parse(localStorage.getItem(SAVE_KEY)) || {}; } catch (e) { return {}; }
  }
  let save = Object.assign({ seenStory: false, stars: {}, sound: true, done: {} }, load());
  function persist() { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); }
  const key = (s, i) => `${s.id}-${i}`;
  const levelStars = (s, i) => save.stars[key(s, i)] || 0;
  const subjectStars = s => s.levels.reduce((t, _, i) => t + levelStars(s, i), 0);
  const totalStars = () => GAME.subjects.reduce((t, s) => t + subjectStars(s), 0);
  const maxStars = () => GAME.subjects.reduce((t, s) => t + s.levels.length * 3, 0);
  const unlocked = (s, i) => i === 0 || levelStars(s, i - 1) > 0;

  // ---------- Utilidades ----------
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const starsHTML = (n, max = 3) => Array.from({ length: max }, (_, i) => `<span class="st ${i < n ? 'on' : ''}">★</span>`).join('');
  function render(html, cls) { app.className = cls || ''; app.innerHTML = html; app.scrollTop = 0; window.scrollTo(0, 0); }
  function on(sel, fn) { app.querySelectorAll(sel).forEach(el => el.addEventListener('click', fn)); }

  function isBirthday() { const t = new Date(); return t.getMonth() + 1 === HERO.birth.m && t.getDate() === HERO.birth.d; }
  function age() { const t = new Date(); let a = t.getFullYear() - HERO.birth.y; if (t.getMonth() + 1 < HERO.birth.m || (t.getMonth() + 1 === HERO.birth.m && t.getDate() < HERO.birth.d)) a--; return a; }

  // ---------- Sonido (sin ficheros, sintetizado) ----------
  let actx;
  function tone(freqs, dur = 0.12, type = 'sine') {
    if (!save.sound) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      freqs.forEach((f, i) => {
        const o = actx.createOscillator(), g = actx.createGain();
        o.type = type; o.frequency.value = f;
        const t0 = actx.currentTime + i * dur;
        g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.2, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        o.connect(g).connect(actx.destination); o.start(t0); o.stop(t0 + dur + 0.02);
      });
    } catch (e) { /* sin audio */ }
  }
  const sfx = {
    ok: () => tone([660, 880, 1320], 0.1, 'triangle'),
    ko: () => tone([300, 220], 0.16, 'sine'),
    win: () => tone([523, 659, 784, 1047, 784, 1047], 0.12, 'triangle'),
    tap: () => tone([520], 0.05, 'triangle')
  };
  // Lee varias partes seguidas, cada una en su idioma: la instrucción en castellano y el inglés con voz inglesa
  const EN = 'en-GB', ES = 'es-ES';
  function sayQuestion(q) {
    if (!('speechSynthesis' in window)) return;
    speechSynthesis.cancel();
    const clean = t => t.replace(/_{2,}/g, ' … ').replace(/ \/ /g, ', ');
    const qLang = q.qes || /[«»]/.test(q.q) ? ES : EN;
    [[q.i, ES], [clean(q.q), qLang], [q.shuffled.map(o => o.t).join('. '), q.oes ? ES : EN]]
      .forEach(([t, l]) => t && speak(t, l, true));
  }
  function speak(text, lang, queue) {
    if (!('speechSynthesis' in window)) return;
    if (!queue) speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/[«»]/g, '"'));
    u.lang = lang || 'es-ES'; u.rate = 0.9;
    const v = speechSynthesis.getVoices().find(v => v.lang && v.lang.replace('_', '-').toLowerCase().startsWith(u.lang.slice(0, 2).toLowerCase()));
    if (v) u.voice = v;
    speechSynthesis.speak(u);
  }

  // ---------- Cielo nevado: guirnaldas con una bombilla por estrella, que se encienden al conseguirlas ----------
  const BULBS = ['#ff5252', '#ffd740', '#69f0ae', '#40c4ff', '#ff80ab', '#b388ff'];
  function drawSky() {
    const sky = document.getElementById('sky');
    const lit = totalStars(), max = maxStars();
    let html = '';
    // copos de nieve cayendo
    for (let i = 0; i < 46; i++) html += `<i class="flake" style="left:${(i * 37 + 3) % 100}%;animation-duration:${7 + (i % 6) * 1.6}s;animation-delay:-${(i * 1.3) % 11}s;font-size:${8 + (i % 4) * 4}px">❄</i>`;
    // tres hilos de luces colgando arriba
    const rows = 3, per = Math.ceil(max / rows), swags = 4;
    const wireY = (r, t) => 1 + r * 6 + 4.5 * Math.sin(Math.PI * ((t * swags) % 1));
    let wires = '';
    for (let r = 0; r < rows; r++) {
      let d = '';
      for (let k = 0; k <= 200; k++) { const t = k / 200; d += (k ? 'L' : 'M') + (1 + 98 * t).toFixed(2) + ' ' + wireY(r, t).toFixed(2); }
      wires += `<path d="${d}"/>`;
    }
    html += `<svg class="wires" viewBox="0 0 100 100" preserveAspectRatio="none">${wires}</svg>`;
    for (let i = 0; i < max; i++) {
      const r = Math.floor(i / per), k = i % per;
      const t = (k + 0.5) / per;
      html += `<i class="bulb ${i < lit ? 'on' : ''}" style="left:${(1 + 98 * t).toFixed(2)}%;top:${wireY(r, t).toFixed(2)}%;--b:${BULBS[i % BULBS.length]};animation-delay:${(i % 5) * 0.35}s"></i>`;
    }
    sky.innerHTML = html + '<div class="fog" style="opacity:' + (0.7 * (1 - lit / max)).toFixed(2) + '"></div><div class="hills"></div><div class="trees"></div>';
  }

  // ---------- Pantallas ----------
  function titleScreen() {
    drawSky();
    const bday = isBirthday();
    render(`
      <section class="title split">
        <div class="side"><div class="hero-big">${albaSVG(bday ? 'cheer' : 'happy', true)}</div></div>
        <div class="main">
          ${bday ? `<div class="bday">🎂 ¡Feliz cumpleaños, ${HERO.name}! ¡Hoy cumples ${age()} años! 🎉</div>` : ''}
          ${who() ? `<p class="hello">¡Hola, ${esc(who())}!</p>` : ''}
          <h1>Alba <small>saves</small> Christmas</h1>
          <p class="sub">🇬🇧 Una aventura en inglés</p>
          <div class="title-btns">
            <button class="btn big" id="play">Empezar la aventura</button>
            <button class="btn big ghost" id="story">Ver la historia</button>
          </div>
          <button class="btn rank-btn" id="rank"><span class="cup">🏆</span> Ranking</button>
          <a class="btn ghost all" href="../aventuras">Salir</a>
        </div>
      </section>`, 'screen-title');
    if (bday) confetti();
    on('#play', () => { sfx.tap(); save.seenStory = true; persist(); if (!who()) return nameScreen(); ensureRecord(); mapScreen(); });
    on('#story', () => storyScreen(0));
    on('#rank', () => { sfx.tap(); rankingScreen(); });
  }

  // ---------- Jugador y ranking global ----------
  const AVENTURA = 'salva-navidad';
  const API = '../api/ranking';
  // El nombre es común a todas las aventuras (js/jugador.js, se pide en el catálogo).
  // Cada récord de esta aventura va ligado a un id propio del dispositivo (save.player.id).
  const who = () => (window.Jugador ? Jugador.get() : '');
  const MAX_NAME = window.Jugador ? Jugador.MAX : 12;
  const hasPlayer = () => !!(who() && save.player && save.player.id);
  const newId = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, '0')).join('');
  function ensureRecord() {
    if (!save.player || !save.player.id) { save.player = { id: newId(), synced: -1 }; persist(); }
    syncRecord();
  }

  // Sube el récord (solo si hay más estrellas que las ya subidas). Sin conexión, se reintenta más tarde.
  let syncing = false;
  async function syncRecord(force) {
    if (!hasPlayer() || syncing) return null;
    const stars = totalStars();
    const name = who();
    if (!force && save.player.synced === stars && save.player.syncedName === name) return true;
    syncing = true;
    try {
      const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ aventura: AVENTURA, id: save.player.id, nombre: name, estrellas: stars }) });
      const d = await r.json().catch(() => ({}));
      if (d.ok) { save.player.synced = stars; save.player.syncedName = name; persist(); return true; }
      if (d.error === 'nombre') return 'nombre';
      return null;
    } catch (e) { return null; } finally { syncing = false; }
  }
  window.addEventListener('online', () => syncRecord());

  function nameScreen() {
    drawSky();
    const prev = who();
    render(`
      <section class="title split name-screen">
        <div class="side"><div class="hero-big">${albaSVG('happy', true)}</div></div>
        <div class="main">
          <h1>¿Cómo te llamas?</h1>
          <p class="name-help">Te llamaremos así en todas las aventuras y saldrás en el ranking con tus estrellas.</p>
          <form id="nameform" autocomplete="off">
            <input id="pname" type="text" maxlength="${MAX_NAME}" value="${esc(prev)}" placeholder="Tu nombre" aria-label="Tu nombre" enterkeyhint="go">
            <p class="name-err" id="nerr" aria-live="polite"></p>
            <button class="btn big" type="submit" id="nok">¡A la aventura!</button>
          </form>
          <button class="btn ghost all" id="nback">Volver</button>
        </div>
      </section>`, 'screen-title');
    const input = document.getElementById('pname'), err = document.getElementById('nerr');
    setTimeout(() => input.focus(), 50);
    on('#nback', titleScreen);
    document.getElementById('nameform').addEventListener('submit', async e => {
      e.preventDefault();
      const n = Jugador.clean(input.value);
      if (!Jugador.valid(n)) { err.textContent = `Escribe tu nombre con letras (máximo ${MAX_NAME}).`; return; }
      const btn = document.getElementById('nok'); btn.disabled = true;
      if (!(await Jugador.check(n, '../'))) { btn.disabled = false; err.textContent = 'Ese nombre no vale. ¡Prueba con otro!'; return; }
      Jugador.set(n);
      sfx.tap(); ensureRecord(); mapScreen();
    });
  }

  async function rankingScreen() {
    drawSky();
    render(`
      <section class="title split ranking-screen">
        <div class="side"><div class="hero-big">${albaSVG('cheer', true)}</div></div>
        <div class="main">
          <h1><span class="cup">🏆</span> Ranking</h1>
          <div class="rank-list" id="rlist"><p class="rank-msg">Cargando…</p></div>
          <button class="btn ghost all" id="rback">Volver</button>
        </div>
      </section>`, 'screen-title');
    on('#rback', titleScreen);
    syncRecord();
    const list = document.getElementById('rlist');
    try {
      const yo = hasPlayer() ? '&yo=' + save.player.id : '';
      const r = await fetch(`${API}?aventura=${AVENTURA}${yo}&t=${Date.now()}`, { cache: 'no-store' });
      const d = await r.json();
      if (!d.ok) throw new Error();
      if (!document.body.contains(list)) return;
      const medal = p => ['🥇', '🥈', '🥉'][p - 1] || p + 'º';
      const row = (x, me) => `<div class="rank-row ${me ? 'me' : ''}"><span class="pos">${medal(x.puesto)}</span><span class="nm">${esc(x.nombre)}${me ? ' <small>(tú)</small>' : ''}</span><span class="sc">★ ${x.estrellas}</span></div>`;
      let html = d.top.length ? d.top.map(x => row(x, x.yo)).join('') : '<p class="rank-msg">Todavía no hay nadie. ¡Sé la primera persona en jugar!</p>';
      if (d.yo && !d.top.some(x => x.yo)) html += `<div class="rank-gap">⋯</div>` + row(d.yo, true);
      list.innerHTML = html;
    } catch (e) {
      if (document.body.contains(list)) list.innerHTML = '<p class="rank-msg">Necesitas conexión a internet para ver el ranking.</p>';
    }
  }

  const STORY = [
    { mood: 'happy', text: `Esta es ${HERO.name}, de ${age()} años: ¡la ayudante más pequeña de Santa Claus! Cada diciembre viaja con su vestido rojo y su varita de estrella a Snowberry, un pueblecito del Polo Norte donde todo el mundo habla inglés.` },
    { mood: 'think', text: 'Era la víspera de Navidad. Los elfos envolvían regalos, los renos ensayaban su vuelo y el Gran Árbol esperaba sus luces mágicas… cuando, de repente, empezó a soplar Mister Muddle, el Viento Revoltoso.' },
    { mood: 'oops', text: '¡Fiuuuuu! Mister Muddle lo enredó todo: borró las palabras inglesas de los juguetes, desordenó las cartas de los niños, cambió los números… ¡y apagó todas las luces del Gran Árbol!' },
    { mood: 'oops', pip: true, text: '—Hello, Alba! —pió un petirrojo con gorro—. Soy Pip. Sin las luces del Gran Árbol, el trineo de Santa no podrá despegar esta noche… ¡y ningún niño tendrá sus regalos!' },
    { mood: 'happy', pip: true, text: '—Pero tu varita tiene una magia especial: funciona en inglés. Cada respuesta correcta enciende una luz. Te esperan seis lugares del Polo Norte. ¡Desenreda todo lo que ha liado Mister Muddle!' },
    { mood: 'cheer', text: 'Are you ready, Alba? ¿Estás lista para salvar la Navidad?' }
  ];
  function storyScreen(i) {
    const p = STORY[i], last = i === STORY.length - 1;
    render(`
      <section class="story split">
        <div class="side">
          <div class="scene">
            <div class="hero-mid">${albaSVG(p.mood, true)}</div>
            ${p.pip ? `<div class="pip-wrap">${pipSVG()}</div>` : ''}
          </div>
        </div>
        <div class="main">
          <div class="bubble"><p>${esc(p.text)}</p></div>
          <div class="row">
            ${i > 0 ? '<button class="btn ghost" id="prev">◀</button>' : ''}
            <button class="btn ${last ? 'big' : ''}" id="next">${last ? 'Yes! ¡Vamos!' : 'Seguir ▶'}</button>
          </div>
          <div class="pager">${STORY.map((_, j) => `<i class="${j === i ? 'on' : ''}"></i>`).join('')}</div>
          ${last ? '' : '<button class="btn ghost skip" id="skip">Saltar la historia ⏭</button>'}
        </div>
      </section>`, 'screen-story');
    on('#prev', () => storyScreen(i - 1));
    on('#next', () => { sfx.tap(); if (last) { save.seenStory = true; persist(); mapScreen(); } else storyScreen(i + 1); });
    on('#skip', () => { sfx.tap(); save.seenStory = true; persist(); mapScreen(); });
  }

  function header(back) {
    return `<header class="top">
      ${back ? `<button class="icon nav" id="back" aria-label="Volver"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20z"/></svg></button>` : `<button class="icon nav" id="home" aria-label="Inicio"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20z"/></svg></button>`}
      <div class="me">${albaSVG('happy')}<b>Alba Saves Christmas</b></div>
      <div class="score">★ ${totalStars()} <small>/ ${maxStars()}</small></div>
      <button class="icon" id="snd" aria-label="Sonido">${save.sound ? '🔊' : '🔇'}</button>
    </header>`;
  }
  function wireHeader(back) {
    on('#back', back || (() => mapScreen()));
    on('#home', titleScreen);
    on('#snd', e => { save.sound = !save.sound; persist(); e.currentTarget.textContent = save.sound ? '🔊' : '🔇'; });
  }

  function mapScreen() {
    drawSky();
    const pct = Math.round(100 * totalStars() / maxStars());
    render(`${header(false)}
      <section class="map">
        <div class="pip-tip"><div class="pip-sm">${pipSVG()}</div><p>${pct === 100 ? '¡Todas las luces brillan y el trineo ya puede volar! Merry Christmas, ' + esc(who() || 'Alba') + '!' : pct === 0 ? 'Hello' + (who() ? ', ' + esc(who()) : '') + '! Elige un lugar del Polo Norte para empezar.' : `¡Ya has encendido el ${pct}% de las luces! Keep going!`}</p></div>
        <div class="progress"><div style="width:${pct}%"></div></div>
        <div class="lands">
          ${GAME.subjects.map((s, i) => {
            const got = subjectStars(s), max = s.levels.length * 3;
            return `<button class="land" data-i="${i}" style="--c:${s.color}">
              <span class="ic">${s.icon}</span>
              <span class="nm">${esc(s.land)}</span>
              <span class="sb">${esc(s.name)}</span>
              <span class="mini">★ ${got}/${max}${got === max ? ' ✔' : ''}</span>
            </button>`;
          }).join('')}
        </div>
        <button class="btn ghost small" id="reset">Borrar progreso</button>
      </section>`, 'screen-map');
    wireHeader();
    on('.land', e => { sfx.tap(); landScreen(GAME.subjects[+e.currentTarget.dataset.i]); });
    on('#reset', e => {
      const b = e.currentTarget;
      if (b.dataset.sure) { save = { seenStory: true, stars: {}, sound: save.sound, done: {}, player: null }; persist(); ensureRecord(); mapScreen(); }
      else { b.dataset.sure = 1; b.textContent = '¿Seguro? Pulsa otra vez para borrar'; }
    });
  }

  function landScreen(s) {
    drawSky();
    render(`${header(true)}
      <section class="land-view" style="--c:${s.color}">
        <h2><span>${s.icon}</span> ${esc(s.land)}</h2>
        <p class="intro">${esc(s.intro)}</p>
        <div class="levels">
          ${s.levels.map((l, i) => {
            const ok = unlocked(s, i);
            return `<button class="level ${ok ? '' : 'locked'}" data-i="${i}" ${ok ? '' : 'disabled'}>
              <span class="n">${ok ? i + 1 : '🔒'}</span>
              <span class="t">${esc(l.title)}</span>
              <span class="stars">${starsHTML(levelStars(s, i))}</span>
            </button>`;
          }).join('')}
        </div>
        ${save.done[s.id] ? `<div class="bubble small"><p>${esc(s.ending)}</p></div>` : ''}
      </section>`, 'screen-land');
    wireHeader();
    on('.level:not(.locked)', e => { sfx.tap(); quiz(s, +e.currentTarget.dataset.i); });
  }

  function quiz(s, li) {
    const level = s.levels[li];
    const qs = shuffle(level.questions).map(q => ({ ...q, shuffled: shuffle(q.options.map((t, i) => ({ t, ok: i === 0 }))) }));
    let n = 0, right = 0;

    function show() {
      const q = qs[n];
      render(`${header(true)}
        <section class="quiz" style="--c:${s.color}">
          <div class="qhead"><span>${s.icon} ${esc(level.title)}</span><span>${n + 1} / ${qs.length}</span></div>
          <div class="dots">${qs.map((_, j) => `<i class="${j < n ? 'done' : j === n ? 'now' : ''}"></i>`).join('')}</div>
          <div class="qcard">
            <div class="hero-sm" id="face">${albaSVG('think')}</div>
            <div class="qtxt">${q.i ? `<p class="qi">${esc(q.i)}</p>` : ''}<p class="q">${esc(q.q)}</p></div>
            ${q.pic ? picHTML(q.pic) : ''}
            <button class="icon say" id="say" aria-label="Leer en voz alta">🗣️</button>
          </div>
          <div class="opts ${q.shuffled.length === 2 ? 'two' : ''}">
            ${q.shuffled.map((o, j) => `<button class="opt" data-j="${j}">${esc(o.t)}</button>`).join('')}
          </div>
          <div id="feedback"></div>
        </section>`, 'screen-quiz');
      wireHeader(() => landScreen(s));
      on('#say', () => sayQuestion(q));
      on('.opt', e => answer(+e.currentTarget.dataset.j));
    }

    function answer(j) {
      const q = qs[n], opts = app.querySelectorAll('.opt');
      opts.forEach(b => (b.disabled = true));
      const good = q.shuffled[j].ok;
      const correctIdx = q.shuffled.findIndex(o => o.ok);
      opts[correctIdx].classList.add('right');
      if (good) { right++; sfx.ok(); flyStar(opts[j]); }
      else { opts[j].classList.add('wrong'); sfx.ko(); }
      document.getElementById('face').innerHTML = albaSVG(good ? 'cheer' : 'oops');
      const PRAISE = ['Well done!', 'Great!', 'Fantastic!', 'Excellent!', 'Good job, ' + esc(who() || 'Alba') + '!', 'Perfect!', 'Brilliant!'];
      const fb = document.getElementById('feedback');
      fb.innerHTML = `<div class="fb ${good ? 'good' : 'bad'}">
          <div class="txt"><b>${good ? PRAISE[Math.floor(Math.random() * PRAISE.length)] : 'Oh, no! La respuesta era: ' + esc(q.shuffled[correctIdx].t)}</b>
          ${q.tip ? `<span>💡 ${esc(q.tip)}</span>` : ''}</div>
          <button class="btn" id="go">${n + 1 < qs.length ? 'Siguiente ▶' : 'Ver resultado'}</button>
        </div>`;
      on('#go', () => { n++; n < qs.length ? show() : finish(); });
    }

    function finish() {
      const ratio = right / qs.length;
      const st = ratio >= 0.9 ? 3 : ratio >= 0.7 ? 2 : ratio >= 0.5 ? 1 : 0;
      const prev = levelStars(s, li);
      const firstUnlock = st > 0 && prev === 0 && li + 1 < s.levels.length;
      if (st > prev) save.stars[key(s, li)] = st;
      const allDone = s.levels.every((_, i) => levelStars(s, i) > 0);
      const newlyDone = allDone && !save.done[s.id];
      if (allDone) save.done[s.id] = true;
      persist();
      syncRecord();
      drawSky();
      const nm = who() ? ', ' + esc(who()) : '';
      const msg = st === 3 ? `Amazing${nm}! ¡Todas las estrellas!` : st === 2 ? '¡Muy bien! Ya casi lo tienes.' : st === 1 ? '¡Bien hecho! Puedes intentarlo otra vez para conseguir más estrellas.' : 'Mister Muddle aún sopla fuerte… ¡Inténtalo otra vez! You can do it!';
      render(`${header(true)}
        <section class="result" style="--c:${s.color}">
          <div class="hero-mid">${albaSVG(st > 0 ? 'cheer' : 'think')}</div>
          <div class="big-stars">${starsHTML(st)}</div>
          <h2>${right} de ${qs.length} correctas</h2>
          <p>${msg}</p>
          ${firstUnlock ? '<p class="unlock">🔓 ¡Nuevo nivel desbloqueado!</p>' : ''}
          ${newlyDone ? `<div class="bubble small"><p>${esc(s.ending)}</p></div>` : ''}
          <div class="row">
            <button class="btn ghost" id="retry">Repetir</button>
            ${st > 0 && li + 1 < s.levels.length ? '<button class="btn" id="next">Siguiente nivel ▶</button>' : '<button class="btn" id="map">Al mapa</button>'}
          </div>
        </section>`, 'screen-result');
      wireHeader(() => landScreen(s));
      if (st > 0) { sfx.win(); confetti(); }
      on('#retry', () => quiz(s, li));
      on('#next', () => quiz(s, li + 1));
      on('#map', mapScreen);
    }
    show();
  }

  // Dibujo de la pregunta: cada emoji en su casilla; si hay muchos (para contar), se hacen más pequeños y en dos filas
  function picHTML(pic) {
    const g = window.Intl && Intl.Segmenter ? [...new Intl.Segmenter('es', { granularity: 'grapheme' }).segment(pic)].map(x => x.segment) : [...pic];
    const items = g.filter(x => x.trim());
    const cls = items.length > 6 ? 'many' : items.length > 3 ? 'some' : '';
    const cols = items.length > 3 ? Math.ceil(items.length / 2) : items.length;
    return `<div class="pic ${cls}" style="--cols:${cols}">${items.map(x => `<span>${esc(x)}</span>`).join('')}</div>`;
  }

  // ---------- Efectos ----------
  function flyStar(from) {
    const r = from.getBoundingClientRect(), el = document.createElement('div');
    el.className = 'fly'; el.textContent = '★';
    el.style.left = r.left + r.width / 2 + 'px'; el.style.top = r.top + 'px';
    document.body.appendChild(el);
    requestAnimationFrame(() => { el.style.transform = `translate(${window.innerWidth * 0.8 - r.left - r.width / 2}px, ${-r.top + 20}px) scale(.5)`; el.style.opacity = '0'; });
    setTimeout(() => el.remove(), 1000);
  }
  function confetti() {
    const colors = ['#ffd54f', '#f06292', '#4fc3f7', '#81c784', '#ba68c8', '#ff8a65'];
    for (let i = 0; i < 60; i++) {
      const c = document.createElement('i');
      c.className = 'confetti';
      c.style.left = Math.random() * 100 + 'vw';
      c.style.background = colors[i % colors.length];
      c.style.animationDelay = Math.random() * 0.6 + 's';
      c.style.animationDuration = 1.8 + Math.random() * 1.5 + 's';
      document.body.appendChild(c);
      setTimeout(() => c.remove(), 4000);
    }
  }

  // ---------- Arranque ----------
  if ('serviceWorker' in navigator && location.protocol === 'https:' && location.hostname !== 'localhost') {
    navigator.serviceWorker.register('../sw.js').catch(() => {});
  }
  titleScreen();
  syncRecord();
})();
