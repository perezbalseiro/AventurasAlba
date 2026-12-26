/* Alba y las Siete Vidas de Simba — aventura de Cultura general (3º de Primaria).
   Alba está en casa con Simba, su gato. Villano: Pulgón, la Pulga Revoltosa. Guía: el propio Simba.
   Textos, historia, guía y cielo. La lógica está en ../quiz/motor.js y las preguntas en js/data/
   (un cuidado de Simba por tierra; cada bloque mezcla las seis asignaturas). */

/* Dibujo de Simba: gato atigrado con cascabel. Lo usan el guía y el premio de cada cuidado (js/data/).
     extra   → SVG que se pinta encima (el cuenco, la espuma, el ovillo…)
     dormido → true para dibujarlo con los ojos cerrados */
window.SIMBA = (extra = '', dormido = false) => `<svg class="guia" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Simba, el gato de Alba">
  <path d="M74 84 Q96 82 90 60" stroke="#8d7355" stroke-width="8" fill="none" stroke-linecap="round"/>
  <path d="M91 68 L90 60" stroke="#3e3226" stroke-width="8" stroke-linecap="round"/>
  <ellipse cx="50" cy="80" rx="27" ry="18" fill="#8d7355"/><ellipse cx="50" cy="84" rx="14" ry="13" fill="#d8c3a2"/>
  <path d="M26 74 L35 77 M25 82 L34 84 M74 74 L65 77 M75 82 L66 84" stroke="#3e3226" stroke-width="3" stroke-linecap="round"/>
  <path d="M22 34 L24 6 L44 21 Z M78 34 L76 6 L56 21 Z" fill="#8d7355" stroke="#6b553d" stroke-width="1.5" stroke-linejoin="round"/>
  <path d="M27 27 L28 14 L38 22 Z M73 27 L72 14 L62 22 Z" fill="#e8a598"/>
  <ellipse cx="50" cy="42" rx="31" ry="26" fill="#a1866a"/>
  <path d="M50 17 L50 28 M42 18 L43 27 M58 18 L57 27 M20 40 L29 42 M21 49 L30 48 M80 40 L71 42 M79 49 L70 48" stroke="#3e3226" stroke-width="3" stroke-linecap="round"/>
  <ellipse cx="50" cy="54" rx="15" ry="11" fill="#efe0c8"/>
  ${dormido
    ? '<path d="M30 41 Q37 47 44 41 M56 41 Q63 47 70 41" stroke="#3e3226" stroke-width="2.6" fill="none" stroke-linecap="round"/>'
    : `<ellipse cx="37" cy="40" rx="7.5" ry="8" fill="#d4e157"/><ellipse cx="63" cy="40" rx="7.5" ry="8" fill="#d4e157"/>
  <ellipse cx="37.5" cy="40" rx="3.6" ry="6" fill="#222"/><ellipse cx="62.5" cy="40" rx="3.6" ry="6" fill="#222"/>
  <circle cx="39" cy="37" r="1.6" fill="#fff"/><circle cx="64" cy="37" r="1.6" fill="#fff"/>`}
  <path d="M46 49 L54 49 L50 53 Z" fill="#d2695e"/>
  <path d="M50 53 Q47 60 41 57 M50 53 Q53 60 59 57" stroke="#3e3226" stroke-width="1.8" fill="none" stroke-linecap="round"/>
  <path d="M34 53 L14 50 M34 56 L15 59 M66 53 L86 50 M66 56 L85 59" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity=".9"/>
  <path d="M32 66 Q50 75 68 66" stroke="#e53935" stroke-width="4.5" fill="none" stroke-linecap="round"/>
  <circle cx="50" cy="73" r="5" fill="#ffca28" stroke="#c98f00" stroke-width="1.2"/><path d="M46.5 73.5 H53.5 M50 74 V77" stroke="#8a6100" stroke-width="1.2"/>
  ${extra}
</svg>`;

window.AVENTURA = {
  titulo: 'Alba y las Siete Vidas de Simba',
  tituloHTML: 'Alba <small>y las</small> Siete Vidas de Simba',
  subtitulo: '🐾 Una aventura de Cultura general',
  saveKey: 'alba-simba-v1',            // progreso en el dispositivo (no cambiar: se perdería)
  ranking: 'siete-vidas-simba',        // id en api/ranking.php
  voz: { i: 'es-ES', q: 'es-ES', o: 'es-ES' },
  // Canción de Simba en «Canta con Alba» (botón de la portada). «desde» hace que la flecha ← vuelva aquí
  cancion: { texto: 'La canción de Simba', url: 'canciones/cantar?desde=SieteVidasDeSimba#alberto' },
  // Asignaturas que se alternan en cada bloque (campo «m» de las preguntas), con el idioma de su voz
  materias: {
    mates: { nombre: 'Matemáticas' },
    lengua: { nombre: 'Lengua' },
    val: { nombre: 'Valencià', lang: 'ca-ES' },
    nat: { nombre: 'Naturales' },
    soc: { nombre: 'Sociales' },
    eng: { nombre: 'English', lang: 'en-GB' }
  },
  cielo: { icono: '🔔', particulas: ['🐾', '♥', '🐾', '·', '♥'], direccion: 'up', izquierda: '🧸', derecha: '🧶' },
  guia: { nombre: 'Simba', svg: () => SIMBA() },
  historia: [
    { mood: 'happy', text: 'Esta es {alba}, de {edad} años, y este gato atigrado es Simba, su mejor amigo. Juegan juntos, se cuentan secretos y duermen la siesta abrazados.' },
    { mood: 'happy', text: 'Dicen que los gatos tienen siete vidas. Las de Simba son siete cascabeles dorados que suenan cuando está contento: ¡tilín, tilín!' },
    { mood: 'oops', text: 'Pero esta mañana no sonaba casi ninguno. Pulgón, la Pulga Revoltosa, ha entrado dando saltos, ha escondido seis cascabeles por toda la casa y ha mezclado las hojas del Cuaderno de Cuidados.' },
    { mood: 'think', guia: true, text: '—¡Miau, Alba! —dijo Simba—. Sin el cuaderno, nadie sabe cuándo me toca comer, bañarme o ir a la veterinaria. ¡Y Pulgón solo devuelve los cascabeles a quien responde a sus preguntas!' },
    { mood: 'happy', guia: true, text: '—Hay seis cuidados y un cascabel en cada uno. El séptimo lo llevo en el collar: ese no me lo puede quitar nadie, porque es el de nuestra amistad.' },
    { mood: 'cheer', text: '¿Me ayudas a cuidar de Simba, {jugador}? ¡Vamos a recuperar sus siete vidas!' }
  ],
  vamos: '¡A cuidar de Simba!',
  mapa: {
    inicio: '¡Miau, {jugador}! ¿Por dónde empezamos a cuidarme?',
    medio: '¡Prrr! Ya brilla el {pct}% de mis cascabeles. ¡Qué bien me cuidas!',
    completo: '¡Tilín, tilín! Has recuperado mis siete vidas, {jugador}. ¿Consigues también todas las estrellas?',
    final: '¡Siete vidas y todas las estrellas! Hasta Pulgón quiere ser tu amigo. ¡Gracias por cuidarme, {jugador}!'
  },
  bien: ['¡Miau, correcto!', '¡Muy bien!', '¡Genial!', '¡Prrr, qué bien!', '¡Bravo, {jugador}!', '¡Perfecto!', '¡Tilín, tilín!'],
  mal: '¡Uy! La respuesta era:',
  resultado: [
    'Pulgón sigue dando saltos… ¡Inténtalo otra vez! Simba confía en ti.',
    '¡Bien hecho! Repite el bloque para conseguir más estrellas.',
    '¡Muy bien! Simba ya está ronroneando.',
    '¡Increíble, {jugador}! ¡Todas las estrellas!'
  ]
};
