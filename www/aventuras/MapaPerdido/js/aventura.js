/* Alba y el Mapa Perdido — aventura de Ciencias Sociales (3º de Primaria).
   Textos, historia y guía. La lógica está en ../quiz/motor.js y las preguntas en js/data/. */
window.AVENTURA = {
  titulo: 'Alba y el Mapa Perdido',
  tituloHTML: 'Alba <small>y el</small> Mapa Perdido',
  subtitulo: '🧭 Una aventura de Ciencias Sociales',
  saveKey: 'alba-mapa-v1',          // progreso en el dispositivo (no cambiar: se perdería)
  ranking: 'mapa-perdido',         // id en api/ranking.php
  voz: { i: 'es-ES', q: 'es-ES', o: 'es-ES' },
  cielo: { icono: '🧩', particulas: ['🍃', '🍂', '🍃', '✦'], direccion: 'down', izquierda: '⛺', derecha: '🏔️' },
  guia: {
    nombre: 'Rumbo',
    // Rumbo: una brújula parlanchina
    svg: () => `<svg class="guia" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rumbo, la brújula">
      <circle cx="50" cy="12" r="6" fill="none" stroke="#b8860b" stroke-width="4"/>
      <circle cx="50" cy="56" r="40" fill="#c99a2e"/><circle cx="50" cy="56" r="34" fill="#fffde7" stroke="#8d6e63" stroke-width="2"/>
      <g font-family="Arial, sans-serif" font-weight="900" font-size="10" fill="#5d4037" text-anchor="middle">
        <text x="50" y="31">N</text><text x="50" y="89">S</text><text x="79" y="60">E</text><text x="21" y="60">O</text></g>
      <path d="M50 36 L56 56 L50 52 L44 56 Z" fill="#e53935"/><path d="M50 76 L56 56 L50 60 L44 56 Z" fill="#90a4ae"/>
      <circle cx="38" cy="50" r="5" fill="#fff" stroke="#5d4037" stroke-width="1.4"/><circle cx="62" cy="50" r="5" fill="#fff" stroke="#5d4037" stroke-width="1.4"/>
      <circle cx="39" cy="51" r="2.6" fill="#3e2723"/><circle cx="63" cy="51" r="2.6" fill="#3e2723"/>
      <circle cx="33" cy="62" r="3.5" fill="#ff8a80" opacity=".6"/><circle cx="67" cy="62" r="3.5" fill="#ff8a80" opacity=".6"/>
      <path d="M42 66 Q50 73 58 66" stroke="#3e2723" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    </svg>`
  },
  historia: [
    { mood: 'happy', text: 'Esta es {alba}, de {edad} años, con su sombrero de exploradora, su mochila y su bastón. Hoy se va de excursión a la montaña con un mapa muy especial: ¡el Mapa de los Exploradores!' },
    { mood: 'think', text: 'Dicen que quien recorre todo el mapa descubre los secretos de los paisajes, de los pueblos y del pasado. {alba} lo abrió en lo alto del primer sendero…' },
    { mood: 'oops', text: '¡Flap, flap! Tiquitaca, una urraca a la que le encanta todo lo que brilla, se lanzó en picado y arrancó trocitos del mapa con su pico. ¡Ahora el mapa está lleno de agujeros y las piezas se han repartido por toda la montaña!' },
    { mood: 'oops', guia: true, text: '—¡Norte, sur, este, oeste… ay, qué mareo! —dijo la brújula que colgaba de la mochila—. Soy Rumbo. Sin el mapa no sabremos volver… pero tú sabes mucho de lugares y de historia.' },
    { mood: 'happy', guia: true, text: '—Cada respuesta correcta recupera una pieza del mapa. Visita los seis lugares de la montaña y lo completaremos. ¡Rumbo a la aventura!' },
    { mood: 'cheer', text: '¿Preparada, {alba}? ¡Mochila a la espalda y a explorar!' }
  ],
  vamos: '¡A explorar!',
  mapa: {
    inicio: '¡Hola, {jugador}! Elige un lugar de la montaña para empezar.',
    medio: '¡Ya has recuperado el {pct}% de las piezas del mapa! Tiquitaca está nerviosa.',
    final: '¡El Mapa de los Exploradores está completo! Tiquitaca te ha devuelto la última pieza a cambio de una chapa brillante. ¡Gran exploradora, {jugador}!'
  },
  bien: ['¡Correcto!', '¡Muy bien!', '¡Genial!', '¡Exacto!', '¡Así se hace, {jugador}!', '¡Perfecto!', '¡Bravo!', '¡Pieza recuperada!'],
  mal: '¡Uy! La respuesta era:',
  resultado: [
    'Tiquitaca se ha llevado la pieza… ¡Inténtalo otra vez! Tú puedes.',
    '¡Bien hecho! Repite el bloque para recuperar más piezas.',
    '¡Muy bien! Ya casi lo tienes.',
    '¡Increíble, {jugador}! ¡Todas las estrellas!'
  ]
};
