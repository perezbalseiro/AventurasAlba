/* Alba y el Tesoro del Mar — aventura de Ciencias Naturales (3º de Primaria).
   Textos, historia y guía. La lógica está en ../quiz/motor.js y las preguntas en js/data/. */
window.AVENTURA = {
  titulo: 'Alba y el Tesoro del Mar',
  tituloHTML: 'Alba <small>y el</small> Tesoro del Mar',
  subtitulo: '🌿 Una aventura de Ciencias Naturales',
  saveKey: 'alba-mar-v1',          // progreso en el dispositivo (no cambiar: se perdería)
  ranking: 'tesoro-mar',         // id en api/ranking.php
  voz: { i: 'es-ES', q: 'es-ES', o: 'es-ES' },
  cielo: { icono: '🐚', particulas: ['○', '◦', '°', '○', '◦'], direccion: 'up', izquierda: '🏰', derecha: '⛱️' },
  guia: {
    nombre: 'Estela',
    // Estela: una estrella de mar sonriente con un lazo
    svg: () => `<svg class="guia" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Estela, la estrella de mar">
      <path d="M50 6 L61 37 L94 38 L68 58 L78 91 L50 72 L22 91 L32 58 L6 38 L39 37 Z" fill="#ff8a65" stroke="#f4511e" stroke-width="3" stroke-linejoin="round"/>
      <g fill="#ffccbc"><circle cx="50" cy="22" r="2.4"/><circle cx="78" cy="42" r="2.4"/><circle cx="68" cy="76" r="2.4"/><circle cx="32" cy="76" r="2.4"/><circle cx="22" cy="42" r="2.4"/></g>
      <circle cx="43" cy="48" r="5.4" fill="#fff"/><circle cx="57" cy="48" r="5.4" fill="#fff"/>
      <circle cx="44" cy="49" r="3" fill="#3e2723"/><circle cx="58" cy="49" r="3" fill="#3e2723"/>
      <circle cx="45" cy="48" r="1" fill="#fff"/><circle cx="59" cy="48" r="1" fill="#fff"/>
      <circle cx="37" cy="57" r="3.5" fill="#ff5252" opacity=".5"/><circle cx="63" cy="57" r="3.5" fill="#ff5252" opacity=".5"/>
      <path d="M44 58 Q50 64 56 58" stroke="#3e2723" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <path d="M52 12 L60 6 L60 18 Z M52 12 L44 6 L44 18 Z" fill="#29b6f6"/><circle cx="52" cy="12" r="2.6" fill="#0288d1"/>
    </svg>`
  },
  historia: [
    { mood: 'happy', text: 'Esta es {alba}, de {edad} años, con su sombrero de paja y su cubo de colores. ¡Hoy pasa el día en la playa y ha construido el castillo de arena más bonito de la orilla!' },
    { mood: 'think', text: 'De pronto, una ola dejó a sus pies una botella con un mensaje: «El tesoro del mar está en peligro. Solo quien conozca la naturaleza podrá salvarlo».' },
    { mood: 'oops', text: 'El culpable era el Pirata Plasticón, un pirata muy despistado que va tirando bolsas y botellas al agua. Con tanto plástico, los peces, las plantas y hasta las gaviotas se han hecho un lío y ya no saben ni lo que son.' },
    { mood: 'oops', guia: true, text: '—¡Hola, Alba! —dijo una estrella de mar con un lazo azul—. Soy Estela. El tesoro del mar no es oro: es la vida que hay en él. ¡Y necesitamos a alguien que sepa mucho de animales, plantas y del cuerpo humano!' },
    { mood: 'happy', guia: true, text: '—Cada respuesta correcta hará aparecer una concha brillante. Recorre los seis rincones de la playa y enséñale a Plasticón a cuidar el planeta.' },
    { mood: 'cheer', text: '¿Preparada, {alba}? ¡A bucear entre preguntas!' }
  ],
  vamos: '¡Al agua!',
  mapa: {
    inicio: '¡Hola, {jugador}! Elige un rincón de la playa para empezar.',
    medio: '¡Ya has encontrado el {pct}% de las conchas! El mar está cada vez más limpio.',
    final: '¡Has encontrado el tesoro del mar! Plasticón ahora recicla y la playa brilla. ¡Eres una gran científica, {jugador}!'
  },
  bien: ['¡Correcto!', '¡Muy bien!', '¡Genial!', '¡Exacto!', '¡Así se hace, {jugador}!', '¡Perfecto!', '¡Bravo!', '¡Qué científica!'],
  mal: '¡Uy! La respuesta era:',
  resultado: [
    'Plasticón sigue liándolo todo… ¡Inténtalo otra vez! Tú puedes.',
    '¡Bien hecho! Repite el bloque para conseguir más conchas.',
    '¡Muy bien! Ya casi lo tienes.',
    '¡Increíble, {jugador}! ¡Todas las estrellas!'
  ]
};
