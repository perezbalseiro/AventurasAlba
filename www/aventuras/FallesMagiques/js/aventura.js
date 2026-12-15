/* Alba i les Falles Màgiques — aventura de Valencià (3º de Primaria).
   Instrucciones en castellano y preguntas en valenciano (voz catalana/valenciana del navegador).
   La lógica está en ../quiz/motor.js y las preguntas en js/data/. */
window.AVENTURA = {
  titulo: 'Alba i les Falles Màgiques',
  tituloHTML: 'Alba <small>i les</small> Falles Màgiques',
  subtitulo: '🎆 Una aventura en valencià',
  saveKey: 'alba-falles-v1',          // progreso en el dispositivo (no cambiar: se perdería)
  ranking: 'falles-magiques',         // id en api/ranking.php
  voz: { i: 'es-ES', q: 'ca-ES', o: 'ca-ES' },
  cielo: { icono: '🌸', particulas: ['✦', '✧', '•', '✺', '❋'], direccion: 'down', izquierda: '🧨', derecha: '🍊' },
  guia: {
    nombre: 'Taronjeta',
    // Taronjeta: una taronja valenciana amb fulles i un mocadoret de fallera
    svg: () => `<svg class="guia" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Taronjeta">
      <circle cx="50" cy="58" r="34" fill="#fb8c00"/>
      <circle cx="40" cy="46" r="10" fill="#ffb74d" opacity=".55"/>
      <g fill="#ef6c00" opacity=".5"><circle cx="30" cy="66" r="1.4"/><circle cx="70" cy="70" r="1.4"/><circle cx="62" cy="40" r="1.4"/><circle cx="46" cy="82" r="1.4"/><circle cx="74" cy="54" r="1.4"/></g>
      <path d="M50 25 Q48 18 52 14" stroke="#5d4037" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M52 18 Q66 6 80 14 Q68 26 52 18 Z" fill="#43a047"/><path d="M52 18 Q66 14 78 14" stroke="#2e7d32" stroke-width="1.4" fill="none"/>
      <path d="M48 20 Q36 10 26 18 Q36 26 48 20 Z" fill="#66bb6a"/>
      <circle cx="41" cy="56" r="5" fill="#fff"/><circle cx="59" cy="56" r="5" fill="#fff"/>
      <circle cx="42" cy="57" r="2.8" fill="#3e2723"/><circle cx="60" cy="57" r="2.8" fill="#3e2723"/>
      <circle cx="43" cy="56" r="1" fill="#fff"/><circle cx="61" cy="56" r="1" fill="#fff"/>
      <circle cx="34" cy="65" r="4" fill="#ff7043" opacity=".7"/><circle cx="66" cy="65" r="4" fill="#ff7043" opacity=".7"/>
      <path d="M42 66 Q50 74 58 66" stroke="#3e2723" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <path d="M28 82 Q50 96 72 82 L66 92 Q50 100 34 92 Z" fill="#fdd835"/><path d="M34 86 Q50 96 66 86" stroke="#e53935" stroke-width="2.4" fill="none"/>
    </svg>`
  },
  historia: [
    { mood: 'happy', text: 'Esta es {alba}, de {edad} años, vestida de fallera con su traje azul y dorado. ¡Es març y en València huele a pólvora, a buñuelos y a flores!' },
    { mood: 'think', text: 'En la plaza del Ayuntamiento todo el mundo esperaba la mascletà. Las fallas ya estaban plantadas, llenas de ninots enormes y graciosos…' },
    { mood: 'oops', text: '¡Pum! Antes de hora explotó un petardo mágico y un ninot cobró vida: el Ninot Embolicaire. Saltó de su falla y lo embolicó todo: mezcló las letras de los carteles, borró las palabras en valenciano y escondió los números de los casales.' },
    { mood: 'oops', guia: true, text: '—Bon dia, Alba! —dijo una naranja con un pañuelo de fallera—. Sóc Taronjeta. Si no arreglamos lo que ha liado el Ninot, ¡no habrá Ofrena, ni Nit del Foc, ni Cremà!' },
    { mood: 'happy', guia: true, text: '—Cada respuesta correcta en valencià hará florecer una flor para la Ofrena. Recorre los seis rincones de las Falles y desembolica las paraules. Som-hi!' },
    { mood: 'cheer', text: 'Estàs preparada, {alba}? ¿Lista para salvar las Falles?' }
  ],
  vamos: 'Som-hi!',
  mapa: {
    inicio: 'Hola, {jugador}! Elige un rincón de las Falles para empezar.',
    medio: '¡Ya han florecido el {pct}% de las flores de la Ofrena! Molt bé!',
    final: 'Totes les flors han florit! El Ninot Embolicaire ha sido indultado y las Falles están salvadas. Visca, {jugador}!'
  },
  bien: ['Molt bé!', 'Correcte!', 'Fantàstic!', 'Perfecte!', 'Bona feina, {jugador}!', 'Genial!', 'Visca!', 'Molt ben fet!'],
  mal: 'Ai, no! La respuesta era:',
  resultado: [
    'El Ninot Embolicaire encara riu… ¡Inténtalo otra vez! Tu pots!',
    'Ben fet! Repite el bloque para conseguir más flores.',
    'Molt bé! Ya casi lo tienes.',
    'Fantàstic, {jugador}! ¡Todas las estrellas!'
  ]
};
