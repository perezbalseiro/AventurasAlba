/* =====================================================================
   MOTOR COMÚN DE LAS AVENTURAS DE TIPO «QUIZ»
   ---------------------------------------------------------------------
   Lo usan TODAS las aventuras de preguntas. Cada aventura solo aporta:
     - js/aventura.js → window.AVENTURA = { … }  textos, historia, guía, cielo y voz
     - js/data/*.js   → GAME.addSubject({ … })   6 tierras × 4 bloques × 10 preguntas
     - css/tema.css   → paleta de colores y adornos propios del fondo

   Orden de los <script> en el index.html de la aventura:
     ../../js/fullscreen.js · js/aventura.js · ../quiz/motor.js · js/data/*.js · ../../js/jugador.js
   (el juego arranca solo cuando la página ha terminado de cargar todo).

   Formato de una pregunta (en js/data/):
     { i: 'instrucción pequeña (opcional)', q: 'pregunta', pic: '🍎🍎 (emojis, opcional)',
       options: ['CORRECTA', 'mal 1', 'mal 2', 'mal 3'], tip: 'explicación si se falla (opcional)' }
   - La PRIMERA opción es siempre la correcta: el juego las baraja (puede haber 2, 3 o 4).
   - m: 'mates' (opcional) → asignatura de la pregunta, definida en AVENTURA.materias = { mates: { nombre, lang } }.
     Se muestra encima de la pregunta, pone el idioma de su voz y el juego alterna las asignaturas del bloque.
   - qes: true / oes: true → la pregunta / las opciones se leen con voz en castellano
     aunque la aventura sea de otro idioma.

   Formato de una tierra (GAME.addSubject):
     { id, name, land, icon, color, lang (opcional: idioma de la voz de esa tierra),
       intro, ending, levels: [ { title, questions: [ … ] } ],
       hecho (opcional: texto del mapa cuando ya se ha completado),
       premio (opcional: función que devuelve el dibujo que sale al completarla) }

   Otros campos opcionales de AVENTURA:
     cancion: { texto, url }  botón de la portada que abre una canción (url desde la raíz de la web)
     mapa.completo            consejo del guía con todas las tierras completadas pero sin todas las estrellas

   Textos de AVENTURA: {alba}, {edad} y {jugador} se sustituyen solos.
   ===================================================================== */

// Registro de tierras: cada fichero de js/data/ se apunta aquí al cargarse.
window.GAME = {
  subjects: [],
  addSubject(subject) { this.subjects.push(subject); }
};

(function () {
  'use strict';
  const CFG = window.AVENTURA;
  const app = document.getElementById('app');
  const HERO = { name: 'Alba', edad: 8 };   // Datos públicos genéricos: sin fecha de nacimiento ni lugar
  // Raíz de la web (donde están api/ y sw.js), calculada desde la ruta de este fichero: aventuras/quiz/motor.js
  const RAIZ = new URL('../../', document.currentScript.src).href;
  const API = RAIZ + 'api/ranking';

  /* ---------- Progreso guardado en el dispositivo (una clave por aventura) ---------- */
  function load() {
    try { return JSON.parse(localStorage.getItem(CFG.saveKey)) || {}; } catch (e) { return {}; }
  }
  let save = Object.assign({ seenStory: false, stars: {}, sound: true, done: {} }, load());
  const persist = () => localStorage.setItem(CFG.saveKey, JSON.stringify(save));

  // Estrellas: hasta 3 por bloque. Un bloque se desbloquea al sacar alguna estrella en el anterior.
  const key = (s, i) => `${s.id}-${i}`;
  const levelStars = (s, i) => save.stars[key(s, i)] || 0;
  const subjectStars = s => s.levels.reduce((t, _, i) => t + levelStars(s, i), 0);
  const totalStars = () => GAME.subjects.reduce((t, s) => t + subjectStars(s), 0);
  const maxStars = () => GAME.subjects.reduce((t, s) => t + s.levels.length * 3, 0);
  const unlocked = (s, i) => i === 0 || levelStars(s, i - 1) > 0;

  /* ---------- Utilidades ---------- */
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const materia = q => (CFG.materias || {})[q.m] || {};
  // Baraja las preguntas de un bloque sin que se repita la misma asignatura dos veces seguidas:
  // en cada paso se elige, entre las distintas de la anterior, la asignatura a la que le quedan más
  function mezclar(questions) {
    let quedan = shuffle(questions), salida = [];
    const cuantas = m => quedan.filter(q => q.m === m).length;
    while (quedan.length) {
      const antes = salida.length ? salida[salida.length - 1].m : null;
      const otras = quedan.filter(q => q.m !== antes);
      const q = (otras.length ? otras : quedan).reduce((a, b) => (cuantas(b.m) > cuantas(a.m) ? b : a));
      salida.push(q); quedan = quedan.filter(x => x !== q);
    }
    return salida;
  }
  const starsHTML = (n, max = 3) => Array.from({ length: max }, (_, i) => `<span class="st ${i < n ? 'on' : ''}">★</span>`).join('');
  // Pinta una pantalla: cambia la clase de #app (cada pantalla tiene su rejilla en quiz.css)
  function render(html, cls) { app.className = cls || ''; app.innerHTML = html; app.scrollTop = 0; window.scrollTo(0, 0); }
  function on(sel, fn) { app.querySelectorAll(sel).forEach(el => el.addEventListener('click', fn)); }
  const txt = t => String(t).replace(/\{alba\}/g, HERO.name).replace(/\{edad\}/g, age()).replace(/\{jugador\}/g, who() || HERO.name);

  const age = () => HERO.edad;
  // Longitud visible del título (lo que va en <small> cuenta menos): quiz.css la usa para que quepa en UNA línea
  function titleLen() {
    const small = (CFG.tituloHTML.match(/<small>(.*?)<\/small>/g) || []).join('').replace(/<[^>]+>/g, '').length;
    return Math.max(12, CFG.tituloHTML.replace(/<[^>]+>/g, '').length - small * 0.45);
  }

  /* ---------- Sonidos (sintetizados, sin ficheros) ---------- */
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
    } catch (e) { /* el dispositivo no tiene audio */ }
  }
  const sfx = {
    ok: () => tone([660, 880, 1320], 0.1, 'triangle'),
    ko: () => tone([300, 220], 0.16, 'sine'),
    win: () => tone([523, 659, 784, 1047, 784, 1047], 0.12, 'triangle'),
    tap: () => tone([520], 0.05, 'triangle')
  };

  /* ---------- Voz: instrucción, pregunta y opciones, cada parte en su idioma ----------
     AVENTURA.voz = { i, q, o } (instrucción, pregunta, opciones). Una tierra con «lang»
     (p. ej. la Isla del Inglés del Bosque) usa ese idioma para la pregunta y las opciones. */
  const VOZ = Object.assign({ i: 'es-ES', q: 'es-ES', o: 'es-ES' }, CFG.voz);
  function sayQuestion(q, s) {
    if (!('speechSynthesis' in window)) return;
    speechSynthesis.cancel();
    const clean = t => t.replace(/_{2,}/g, ' … ').replace(/ \/ /g, ', ').replace(/×/g, ' por ').replace(/÷/g, ' entre ').replace(/−/g, ' menos ');
    const qLang = q.qes ? 'es-ES' : materia(q).lang || s.lang || VOZ.q, oLang = q.oes ? 'es-ES' : materia(q).lang || s.lang || VOZ.o;
    [[q.i, VOZ.i], [clean(q.q), qLang], [q.shuffled.map(o => clean(o.t)).join('. '), oLang]]
      .forEach(([t, l]) => t && speak(t, l));
  }
  function speak(text, lang) {
    const u = new SpeechSynthesisUtterance(text.replace(/[«»]/g, '"'));
    u.lang = lang; u.rate = 0.9;
    // Busca una voz del idioma exacto (es-ES) y, si no hay, una del mismo idioma (es-*)
    const voices = speechSynthesis.getVoices(), norm = v => (v.lang || '').replace('_', '-').toLowerCase();
    const v = voices.find(v => norm(v) === lang.toLowerCase()) || voices.find(v => norm(v).startsWith(lang.slice(0, 2).toLowerCase()));
    if (v) u.voice = v;
    speechSynthesis.speak(u);
  }

  /* ---------- Fondo (#sky): un dibujo por cada estrella posible, que se ilumina al conseguirla ----------
     AVENTURA.cielo = { icono, particulas, direccion: 'up'|'down', izquierda, derecha }
     o bien AVENTURA.cielo.pintar(conseguidas, total) → HTML propio (Bosque y Navidad). */
  function drawSky() {
    const sky = document.getElementById('sky'), S = CFG.cielo || {};
    const lit = totalStars(), max = maxStars();
    const fog = `<div class="fog" style="opacity:${(0.7 * (1 - lit / max)).toFixed(2)}"></div>`;   // la niebla se va con las estrellas
    if (S.pintar) { sky.innerHTML = S.pintar(lit, max) + fog; return; }
    const parts = S.particulas || ['✦'];
    let html = '';
    // Partículas que suben o caen sin parar
    for (let i = 0; i < 28; i++) {
      html += `<i class="pt ${S.direccion || 'up'}" style="left:${(i * 37 + 3) % 100}%;animation-duration:${9 + (i % 6) * 1.8}s;animation-delay:-${(i * 1.7) % 13}s;font-size:${1.6 + (i % 4) * .8}vh">${esc(parts[i % parts.length])}</i>`;
    }
    // Tres filas onduladas con un dibujo por estrella
    const rows = 3, per = Math.ceil(max / rows);
    for (let i = 0; i < max; i++) {
      const r = Math.floor(i / per), t = (i % per + 0.5) / per;
      const y = 1.5 + r * 5.5 + 2.2 * Math.sin(Math.PI * 4 * t + r);
      html += `<i class="glyph ${i < lit ? 'on' : ''}" style="left:${(1 + 98 * t).toFixed(2)}%;top:${y.toFixed(2)}%;animation-delay:${(i % 5) * 0.35}s">${esc(S.icono || '★')}</i>`;
    }
    sky.innerHTML = html + fog + `<div class="ground"><span class="gl">${esc(S.izquierda || '')}</span><span class="gr">${esc(S.derecha || '')}</span></div>`;
  }

  /* ---------- Jugador y ranking global ----------
     El nombre es común a todas las aventuras (js/jugador.js, se pide en el catálogo).
     El récord de esta aventura va ligado a un id propio del dispositivo (save.player.id):
     al borrar el progreso se crea un id nuevo y el récord antiguo se queda en el ranking. */
  const who = () => (window.Jugador ? Jugador.get() : '');
  const hasPlayer = () => !!(who() && save.player && save.player.id);
  const newId = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, '0')).join('');
  function ensureRecord() {
    if (!save.player || !save.player.id) { save.player = { id: newId(), synced: -1 }; persist(); }
    syncRecord();
  }
  // Sube el récord si ha cambiado (estrellas o nombre). Sin conexión, se reintenta al volver internet.
  let syncing = false;
  async function syncRecord() {
    if (!hasPlayer() || syncing) return;
    const stars = totalStars(), name = who();
    if (save.player.synced === stars && save.player.syncedName === name) return;
    syncing = true;
    try {
      const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ aventura: CFG.ranking, id: save.player.id, nombre: name, estrellas: stars }) });
      const d = await r.json().catch(() => ({}));
      if (d.ok) { save.player.synced = stars; save.player.syncedName = name; persist(); }
    } catch (e) { /* sin conexión */ } finally { syncing = false; }
  }
  window.addEventListener('online', syncRecord);

  // Entrar al mapa: si aún no hay nombre (se entró directo a la aventura), se pide antes
  function start() {
    sfx.tap(); save.seenStory = true; persist();
    if (!who()) return nameScreen();
    ensureRecord(); mapScreen();
  }

  /* =====================================================================
     PANTALLAS. Cada una pinta #app con una clase (screen-…) que define su rejilla.
     ===================================================================== */

  // Portada: Alba a la izquierda; título, botones y ranking a la derecha
  function titleScreen() {
    drawSky();
    render(`
      <section class="title split">
        <div class="side"><div class="hero-big">${albaIMG('happy', true)}</div></div>
        <div class="main">
          ${who() ? `<p class="hello">¡Hola, ${esc(who())}!</p>` : ''}
          <h1 style="--tlen:${titleLen()}">${CFG.tituloHTML}</h1>
          ${CFG.subtitulo ? `<p class="sub">${esc(CFG.subtitulo)}</p>` : ''}
          <div class="title-btns">
            <button class="btn big" id="play">Empezar la aventura</button>
            <button class="btn big ghost" id="story">Ver la historia</button>
          </div>
          <div class="title-btns extra">
            <button class="btn rank-btn" id="rank"><span class="cup">🏆</span> Ranking</button>
            ${CFG.cancion ? `<a class="btn rank-btn song-btn" href="${RAIZ + esc(CFG.cancion.url)}">🎵 ${esc(CFG.cancion.texto)}</a>` : ''}
          </div>
          <a class="btn ghost all" href="../">Salir</a>
        </div>
      </section>`, 'screen-title');
    on('#play', start);
    on('#story', () => storyScreen(0));
    on('#rank', () => { sfx.tap(); rankingScreen(); });
  }

  // Nombre del jugador (solo si se entra a la aventura sin pasar por el catálogo)
  function nameScreen() {
    drawSky();
    render(`
      <section class="title split name-screen">
        <div class="side"><div class="hero-big">${albaIMG('happy', true)}</div></div>
        <div class="main">
          <h1>¿Cómo te llamas?</h1>
          <p class="name-help">Te llamaremos así en todas las aventuras y saldrás en el ranking con tus estrellas.</p>
          <form id="nameform" autocomplete="off">
            <input id="pname" type="text" maxlength="${Jugador.MAX}" value="${esc(who())}" placeholder="Tu nombre" aria-label="Tu nombre" enterkeyhint="go">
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
      if (!Jugador.valid(n)) { err.textContent = `Escribe tu nombre con letras (máximo ${Jugador.MAX}).`; return; }
      const btn = document.getElementById('nok'); btn.disabled = true;
      if (!(await Jugador.check(n))) { btn.disabled = false; err.textContent = 'Ese nombre no vale. ¡Prueba con otro!'; return; }
      Jugador.set(n);
      start();
    });
  }

  // Ranking: los 5 mejores de esta aventura (y tu puesto si no estás entre ellos)
  async function rankingScreen() {
    drawSky();
    render(`
      <section class="title split ranking-screen">
        <div class="side"><div class="hero-big">${albaIMG('cheer', true)}</div></div>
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
      const r = await fetch(`${API}?aventura=${CFG.ranking}${yo}&t=${Date.now()}`, { cache: 'no-store' });
      const d = await r.json();
      if (!d.ok) throw new Error();
      if (!document.body.contains(list)) return;   // ya se ha cambiado de pantalla
      const medal = p => ['🥇', '🥈', '🥉'][p - 1] || p + 'º';
      const row = (x, me) => `<div class="rank-row ${me ? 'me' : ''}"><span class="pos">${medal(x.puesto)}</span><span class="nm">${esc(x.nombre)}${me ? ' <small>(tú)</small>' : ''}</span><span class="sc">★ ${x.estrellas}</span></div>`;
      let html = d.top.length ? d.top.map(x => row(x, x.yo)).join('') : '<p class="rank-msg">Todavía no hay nadie. ¡Sé la primera persona en jugar!</p>';
      if (d.yo && !d.top.some(x => x.yo)) html += '<div class="rank-gap">⋯</div>' + row(d.yo, true);
      list.innerHTML = html;
    } catch (e) {
      if (document.body.contains(list)) list.innerHTML = '<p class="rank-msg">Necesitas conexión a internet para ver el ranking.</p>';
    }
  }

  // Historia en viñetas: Alba (y el guía si la viñeta lleva guia: true) a la izquierda, texto a la derecha
  function storyScreen(i) {
    const STORY = CFG.historia, p = STORY[i], last = i === STORY.length - 1;
    drawSky();
    render(`
      <section class="story split">
        <div class="side">
          <div class="scene">
            <div class="hero-mid">${albaIMG(p.mood, true)}</div>
            ${p.guia ? `<div class="guia-wrap">${CFG.guia.svg()}</div>` : ''}
          </div>
        </div>
        <div class="main">
          <div class="bubble"><p>${esc(txt(p.text))}</p></div>
          <div class="row">
            ${i > 0 ? '<button class="btn ghost" id="prev">◀</button>' : ''}
            <button class="btn ${last ? 'big' : ''}" id="next">${last ? esc(CFG.vamos || '¡Vamos!') : 'Seguir ▶'}</button>
          </div>
          <div class="pager">${STORY.map((_, j) => `<i class="${j === i ? 'on' : ''}"></i>`).join('')}</div>
          ${last ? '' : '<button class="btn ghost skip" id="skip">Saltar la historia ⏭</button>'}
        </div>
      </section>`, 'screen-story');
    on('#prev', () => storyScreen(i - 1));
    on('#next', () => { if (last) start(); else { sfx.tap(); storyScreen(i + 1); } });
    on('#skip', start);
  }

  // Cabecera común: flecha ←, cara de Alba con el título, estrellas y sonido
  function header(back) {
    const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20z"/></svg>';
    return `<header class="top">
      <button class="icon nav" id="${back ? 'back' : 'home'}" aria-label="${back ? 'Volver' : 'Inicio'}">${arrow}</button>
      <div class="me">${albaIMG('happy')}<b>${esc(CFG.titulo)}</b></div>
      <div class="score">★ ${totalStars()} <small>/ ${maxStars()}</small></div>
      <button class="icon" id="snd" aria-label="Sonido">${save.sound ? '🔊' : '🔇'}</button>
    </header>`;
  }
  // back: a dónde lleva la flecha (por defecto, al mapa; en el mapa, a la portada)
  function wireHeader(back) {
    on('#back', back || mapScreen);
    on('#home', titleScreen);
    on('#snd', e => { save.sound = !save.sound; persist(); e.currentTarget.textContent = save.sound ? '🔊' : '🔇'; });
  }

  // Mapa: las 6 tierras en rejilla 3 × 2, con el consejo del guía y la barra de progreso
  function mapScreen() {
    drawSky();
    const pct = Math.round(100 * totalStars() / maxStars());
    const M = CFG.mapa;
    const todas = GAME.subjects.every(s => save.done[s.id]);
    const tip = pct === 100 ? txt(M.final) : todas && M.completo ? txt(M.completo) : pct === 0 ? txt(M.inicio) : txt(M.medio).replace('{pct}', pct);
    render(`${header(false)}
      <section class="map">
        <div class="guia-tip"><div class="guia-sm">${CFG.guia.svg()}</div><p>${esc(tip)}</p></div>
        <div class="progress"><div style="width:${pct}%"></div></div>
        <div class="lands">
          ${GAME.subjects.map((s, i) => {
            const got = subjectStars(s), max = s.levels.length * 3;
            return `<button class="land" data-i="${i}" style="--c:${s.color}">
              <span class="ic">${s.icon}</span>
              <span class="nm">${esc(s.land)}</span>
              <span class="sb">${esc(save.done[s.id] && s.hecho ? s.hecho : s.name)}</span>
              <span class="mini">★ ${got}/${max}${got === max ? ' ✔' : ''}</span>
            </button>`;
          }).join('')}
        </div>
        <button class="btn ghost small" id="reset">Borrar progreso</button>
      </section>`, 'screen-map');
    wireHeader();
    on('.land', e => { sfx.tap(); landScreen(GAME.subjects[+e.currentTarget.dataset.i]); });
    // Borrar progreso pide confirmación (segundo toque)
    on('#reset', e => {
      const b = e.currentTarget;
      if (b.dataset.sure) { save = { seenStory: true, stars: {}, sound: save.sound, done: {}, player: null }; persist(); ensureRecord(); mapScreen(); }
      else { b.dataset.sure = 1; b.textContent = '¿Seguro? Pulsa otra vez para borrar'; }
    });
  }

  // Tierra: intro y sus 4 bloques (los bloqueados con candado)
  function landScreen(s) {
    drawSky();
    render(`${header(true)}
      <section class="land-view" style="--c:${s.color}">
        <h2><span>${s.icon}</span> ${esc(s.land)}</h2>
        <p class="intro">${esc(txt(s.intro))}</p>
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
        ${save.done[s.id] ? `<div class="bubble small ${s.premio ? 'con-premio' : ''}">${s.premio ? `<div class="premio">${s.premio()}</div>` : ''}<p>${esc(txt(s.ending))}</p></div>` : ''}
      </section>`, 'screen-land');
    wireHeader();
    on('.level:not(.locked)', e => { sfx.tap(); quiz(s, +e.currentTarget.dataset.i); });
  }

  // Bloque de preguntas: 10 preguntas barajadas, con sus opciones barajadas
  function quiz(s, li) {
    const level = s.levels[li];
    const qs = mezclar(level.questions).map(q => ({ ...q, shuffled: shuffle(q.options.map((t, i) => ({ t, ok: i === 0 }))) }));
    let n = 0, right = 0;

    function show() {
      const q = qs[n];
      const long = q.shuffled.some(o => o.t.length > 28);   // opciones largas → letra algo menor
      render(`${header(true)}
        <section class="quiz" style="--c:${s.color}">
          <div class="qhead"><span>${s.icon} ${esc(level.title)}</span>${materia(q).nombre ? `<span class="materia">${esc(materia(q).nombre)}</span>` : ''}<span>${n + 1} / ${qs.length}</span></div>
          <div class="dots">${qs.map((_, j) => `<i class="${j < n ? 'done' : j === n ? 'now' : ''}"></i>`).join('')}</div>
          <div class="qcard">
            <div class="hero-sm" id="face">${albaIMG('think')}</div>
            <div class="qtxt">${q.i ? `<p class="qi">${esc(q.i)}</p>` : ''}<p class="q ${q.q.length > 70 ? 'long' : ''}">${esc(q.q)}</p></div>
            ${q.pic ? picHTML(q.pic) : ''}
            <button class="icon say" id="say" aria-label="Leer en voz alta">🗣️</button>
          </div>
          <div class="opts ${q.shuffled.length === 2 ? 'two' : ''} ${long ? 'long' : ''}">
            ${q.shuffled.map((o, j) => `<button class="opt" data-j="${j}">${esc(o.t)}</button>`).join('')}
          </div>
          <div id="feedback"></div>
        </section>`, 'screen-quiz');
      wireHeader(() => landScreen(s));
      on('#say', () => sayQuestion(q, s));
      on('.opt', e => answer(+e.currentTarget.dataset.j));
    }

    // Marca la correcta (y la elegida si es errónea) y muestra el mensaje en su hueco fijo
    function answer(j) {
      const q = qs[n], opts = app.querySelectorAll('.opt');
      opts.forEach(b => (b.disabled = true));
      const good = q.shuffled[j].ok;
      const correctIdx = q.shuffled.findIndex(o => o.ok);
      opts[correctIdx].classList.add('right');
      if (good) { right++; sfx.ok(); flyStar(opts[j]); }
      else { opts[j].classList.add('wrong'); sfx.ko(); }
      document.getElementById('face').innerHTML = albaIMG(good ? 'cheer' : 'oops');
      document.getElementById('feedback').innerHTML = `<div class="fb ${good ? 'good' : 'bad'}">
          <div class="txt"><b>${good ? esc(txt(pick(CFG.bien))) : esc(CFG.mal || '¡Uy! La respuesta era:') + ' ' + esc(q.shuffled[correctIdx].t)}</b>
          ${q.tip ? `<span>💡 ${esc(q.tip)}</span>` : ''}</div>
          <button class="btn" id="go">${n + 1 < qs.length ? 'Siguiente ▶' : 'Ver resultado'}</button>
        </div>`;
      on('#go', () => { n++; n < qs.length ? show() : finish(); });
    }

    // Resultado: 3 estrellas con 9-10 aciertos, 2 con 7-8, 1 con 5-6
    function finish() {
      const ratio = right / qs.length;
      const st = ratio >= 0.9 ? 3 : ratio >= 0.7 ? 2 : ratio >= 0.5 ? 1 : 0;
      const prev = levelStars(s, li);
      const firstUnlock = st > 0 && prev === 0 && li + 1 < s.levels.length;
      if (st > prev) save.stars[key(s, li)] = st;
      const allDone = s.levels.every((_, i) => levelStars(s, i) > 0);
      const newlyDone = allDone && !save.done[s.id];     // primera vez que se completa la tierra → su final
      if (allDone) save.done[s.id] = true;
      persist();
      syncRecord();
      drawSky();
      render(`${header(true)}
        <section class="result" style="--c:${s.color}">
          <div class="hero-mid">${newlyDone && s.premio ? s.premio() : albaIMG(st > 0 ? 'cheer' : 'think')}</div>
          <div class="big-stars">${starsHTML(st)}</div>
          <h2>${right} de ${qs.length} correctas</h2>
          <p>${esc(txt(CFG.resultado[st]))}</p>
          ${firstUnlock ? '<p class="unlock">🔓 ¡Nuevo nivel desbloqueado!</p>' : ''}
          ${newlyDone ? `<div class="bubble small"><p>${esc(txt(s.ending))}</p></div>` : ''}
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

  /* ---------- Dibujos ---------- */
  // Alba: la ilustración que da Jorge (img/alba.jpg) sin modificar; img/alba-cara.jpg es un recorte de la cara.
  // El «mood» (happy, cheer, think, oops) solo cambia la animación.
  function albaIMG(mood = 'happy', full = false) {
    return full
      ? `<img class="alba alba-full alba-${mood}" src="img/alba.jpg" alt="Alba">`
      : `<img class="alba alba-face alba-${mood}" src="img/alba-cara.jpg" alt="Alba">`;
  }
  // Dibujo de la pregunta: cada emoji en su casilla; si hay muchos (para contar), más pequeños y en dos filas
  function picHTML(pic) {
    const g = window.Intl && Intl.Segmenter ? [...new Intl.Segmenter('es', { granularity: 'grapheme' }).segment(pic)].map(x => x.segment) : [...pic];
    const items = g.filter(x => x.trim());
    const cls = items.length > 6 ? 'many' : items.length > 3 ? 'some' : '';
    const cols = items.length > 3 ? Math.ceil(items.length / 2) : items.length;
    return `<div class="pic ${cls}" style="--cols:${cols}">${items.map(x => `<span>${esc(x)}</span>`).join('')}</div>`;
  }

  /* ---------- Efectos ---------- */
  // Estrella que vuela desde la respuesta hacia el marcador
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

  /* ---------- Arranque: cuando ya se han cargado las tierras de js/data/ y jugador.js ---------- */
  window.addEventListener('DOMContentLoaded', () => {
    if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register(RAIZ + 'sw.js').catch(() => {});
    titleScreen();
    syncRecord();
  });
})();
