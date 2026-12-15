/* Alba Saves Christmas — aventura de Inglés (3º de Primaria).
   Alba va de ayudante de Santa. Villano: Mister Muddle, el Viento Revoltoso. Guía: Pip, el petirrojo.
   Instrucciones en castellano y preguntas en inglés (voz inglesa); qes / oes: true en una pregunta
   la leen en castellano. La lógica está en ../quiz/motor.js y las preguntas en js/data/. */

window.AVENTURA = {
  titulo: 'Alba Saves Christmas',
  tituloHTML: 'Alba <small>saves</small> Christmas',
  subtitulo: '🇬🇧 Una aventura en inglés',
  saveKey: 'alba-navidad-v1',            // progreso en el dispositivo (no cambiar: se perdería)
  ranking: 'salva-navidad',              // id en api/ranking.php
  voz: { i: 'es-ES', q: 'en-GB', o: 'en-GB' },
  cielo: {
    // Cielo nevado: copos que caen y tres guirnaldas con una bombilla por estrella (se enciende al conseguirla)
    pintar(lit, max) {
      const BOMBILLAS = ['#ff5252', '#ffd740', '#69f0ae', '#40c4ff', '#ff80ab', '#b388ff'];
      let html = '';
      for (let i = 0; i < 46; i++) html += `<i class="flake" style="left:${(i * 37 + 3) % 100}%;animation-duration:${7 + (i % 6) * 1.6}s;animation-delay:-${(i * 1.3) % 11}s;font-size:${8 + (i % 4) * 4}px">❄</i>`;
      const rows = 3, per = Math.ceil(max / rows), swags = 4;
      const wireY = (r, t) => 1 + r * 6 + 4.5 * Math.sin(Math.PI * ((t * swags) % 1));   // curva de cada hilo
      let wires = '';
      for (let r = 0; r < rows; r++) {
        let d = '';
        for (let k = 0; k <= 200; k++) { const t = k / 200; d += (k ? 'L' : 'M') + (1 + 98 * t).toFixed(2) + ' ' + wireY(r, t).toFixed(2); }
        wires += `<path d="${d}"/>`;
      }
      html += `<svg class="wires" viewBox="0 0 100 100" preserveAspectRatio="none">${wires}</svg>`;
      for (let i = 0; i < max; i++) {
        const r = Math.floor(i / per), t = (i % per + 0.5) / per;
        html += `<i class="bulb ${i < lit ? 'on' : ''}" style="left:${(1 + 98 * t).toFixed(2)}%;top:${wireY(r, t).toFixed(2)}%;--b:${BOMBILLAS[i % BOMBILLAS.length]};animation-delay:${(i % 5) * 0.35}s"></i>`;
      }
      return html + '<div class="hills"></div><div class="trees"></div>';
    }
  },
  guia: {
    nombre: 'Pip',
    // Pip: un petirrojo redondito con gorro de Navidad
    svg: () => `<svg class="guia" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pip, el petirrojo">
      <circle cx="50" cy="58" r="42" fill="#fff8e1" opacity=".18"/>
      <path d="M22 66 Q6 70 4 84 Q18 80 28 74 Z" fill="#6d4c41"/>
      <ellipse cx="50" cy="62" rx="30" ry="27" fill="#8d6e63"/>
      <ellipse cx="52" cy="68" rx="20" ry="18" fill="#ff7043"/>
      <ellipse cx="54" cy="76" rx="12" ry="8" fill="#fff3e0"/>
      <path d="M30 60 Q24 72 36 80 Q40 70 30 60 Z" fill="#6d4c41"/>
      <circle cx="44" cy="52" r="5" fill="#fff"/><circle cx="62" cy="52" r="5" fill="#fff"/>
      <circle cx="45" cy="53" r="2.6" fill="#222"/><circle cx="63" cy="53" r="2.6" fill="#222"/>
      <path d="M50 58 L58 58 L54 64 Z" fill="#ffb300"/>
      <circle cx="40" cy="62" r="3.5" fill="#ff8a80" opacity=".7"/><circle cx="67" cy="62" r="3.5" fill="#ff8a80" opacity=".7"/>
      <path d="M44 90 L42 97 M58 90 L60 97" stroke="#5d4037" stroke-width="3" stroke-linecap="round"/>
      <path d="M30 40 Q46 6 74 24 L70 38 Q52 32 30 40 Z" fill="#e53935"/>
      <rect x="27" y="36" width="46" height="9" rx="4.5" fill="#fff"/>
      <circle cx="76" cy="22" r="6" fill="#fff"/>
    </svg>`
  },
  historia: [
    { mood: 'happy', text: 'Esta es {alba}, de {edad} años: ¡la ayudante más pequeña de Santa Claus! Cada diciembre viaja con su vestido rojo y su varita de estrella a Snowberry, un pueblecito del Polo Norte donde todo el mundo habla inglés.' },
    { mood: 'think', text: 'Era la víspera de Navidad. Los elfos envolvían regalos, los renos ensayaban su vuelo y el Gran Árbol esperaba sus luces mágicas… cuando, de repente, empezó a soplar Mister Muddle, el Viento Revoltoso.' },
    { mood: 'oops', text: '¡Fiuuuuu! Mister Muddle lo enredó todo: borró las palabras inglesas de los juguetes, desordenó las cartas de los niños, cambió los números… ¡y apagó todas las luces del Gran Árbol!' },
    { mood: 'oops', guia: true, text: '—Hello, Alba! —pió un petirrojo con gorro—. Soy Pip. Sin las luces del Gran Árbol, el trineo de Santa no podrá despegar esta noche… ¡y ningún niño tendrá sus regalos!' },
    { mood: 'happy', guia: true, text: '—Pero tu varita tiene una magia especial: funciona en inglés. Cada respuesta correcta enciende una luz. Te esperan seis lugares del Polo Norte. ¡Desenreda todo lo que ha liado Mister Muddle!' },
    { mood: 'cheer', text: 'Are you ready, {alba}? ¿Estás lista para salvar la Navidad?' }
  ],
  vamos: 'Yes! ¡Vamos!',
  mapa: {
    inicio: 'Hello, {jugador}! Elige un lugar del Polo Norte para empezar.',
    medio: '¡Ya has encendido el {pct}% de las luces! Keep going!',
    final: '¡Todas las luces brillan y el trineo ya puede volar! Merry Christmas, {jugador}!'
  },
  bien: ['Well done!', 'Great!', 'Fantastic!', 'Excellent!', 'Good job, {jugador}!', 'Perfect!', 'Brilliant!'],
  mal: 'Oh, no! La respuesta era:',
  // Mensaje del resultado según las estrellas conseguidas (0, 1, 2 o 3)
  resultado: [
    'Mister Muddle aún sopla fuerte… ¡Inténtalo otra vez! You can do it!',
    '¡Bien hecho! Puedes intentarlo otra vez para conseguir más estrellas.',
    '¡Muy bien! Ya casi lo tienes.',
    'Amazing, {jugador}! ¡Todas las estrellas!'
  ]
};
