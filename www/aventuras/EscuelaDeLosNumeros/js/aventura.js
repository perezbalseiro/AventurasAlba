/* Alba y la Escuela de los Números — aventura de Matemáticas (3º de Primaria).
   Textos, historia y guía. La lógica está en ../quiz/motor.js y las preguntas en js/data/. */
window.AVENTURA = {
  titulo: 'Alba y la Escuela de los Números',
  tituloHTML: 'Alba <small>y la</small> Escuela de los Números',
  subtitulo: '🔢 Una aventura de Matemáticas',
  saveKey: 'alba-numeros-v1',          // progreso en el dispositivo (no cambiar: se perdería)
  ranking: 'escuela-numeros',         // id en api/ranking.php
  voz: { i: 'es-ES', q: 'es-ES', o: 'es-ES' },
  cielo: { icono: '⭐', particulas: ['1', '2', '3', '+', '−', '×', '÷', '=', '7', '9'], direccion: 'up', izquierda: '✏️', derecha: '📐' },
  guia: {
    nombre: 'Ábaco',
    // Ábaco: un búho sabio con gafas y birrete
    svg: () => `<svg class="guia" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ábaco, el búho">
      <ellipse cx="50" cy="62" rx="30" ry="32" fill="#8d6e63"/>
      <ellipse cx="50" cy="70" rx="19" ry="21" fill="#d7ccc8"/>
      <path d="M38 64 q3 3 6 0 M47 70 q3 3 6 0 M56 64 q3 3 6 0 M42 78 q3 3 6 0 M52 78 q3 3 6 0" stroke="#a1887f" stroke-width="2" fill="none"/>
      <path d="M22 54 Q14 70 26 84 Q28 68 22 54 Z M78 54 Q86 70 74 84 Q72 68 78 54 Z" fill="#6d4c41"/>
      <path d="M26 34 L32 22 L40 34 Z M74 34 L68 22 L60 34 Z" fill="#6d4c41"/>
      <circle cx="39" cy="46" r="11" fill="#fff"/><circle cx="61" cy="46" r="11" fill="#fff"/>
      <circle cx="40" cy="47" r="5" fill="#3e2723"/><circle cx="60" cy="47" r="5" fill="#3e2723"/>
      <circle cx="41.5" cy="45.5" r="1.6" fill="#fff"/><circle cx="61.5" cy="45.5" r="1.6" fill="#fff"/>
      <circle cx="39" cy="46" r="12" fill="none" stroke="#263238" stroke-width="2.5"/><circle cx="61" cy="46" r="12" fill="none" stroke="#263238" stroke-width="2.5"/>
      <path d="M51 46 h-2" stroke="#263238" stroke-width="2.5"/>
      <path d="M46 55 L54 55 L50 62 Z" fill="#ffb300"/>
      <path d="M40 94 l-3 4 M44 94 l0 5 M56 94 l0 5 M60 94 l3 4" stroke="#ffb300" stroke-width="3" stroke-linecap="round"/>
      <path d="M28 24 L50 14 L72 24 L50 32 Z" fill="#263238"/><rect x="42" y="24" width="16" height="8" fill="#263238"/>
      <path d="M72 24 L74 38" stroke="#ffd54f" stroke-width="2"/><circle cx="74" cy="39" r="2.6" fill="#ffd54f"/>
    </svg>`
  },
  historia: [
    { mood: 'happy', text: 'Esta es {alba}, de {edad} años. Le encantan los números: cuenta los escalones, los cromos y hasta los rizos de su pelo. Hoy llega la primera a la Escuela de los Números, donde las cuentas cobran vida.' },
    { mood: 'think', text: 'Pero esa mañana la pizarra estaba en blanco. ¡Los números se habían borrado! En los cuadernos, en el reloj de la clase, hasta en las etiquetas del comedor…' },
    { mood: 'oops', text: 'Había sido Borratón, el Borrador Travieso. Se escapó del cajón de la maestra y, de broma, a quien se lía con las cuentas… ¡le pone orejas de burro! Y a {alba} le ha tocado la primera.' },
    { mood: 'oops', guia: true, text: '—¡Uh, uh! No te preocupes —ululó un búho con gafas desde la ventana—. Soy Ábaco. Las orejas no se quitan con magia: se quitan pensando. Y tú piensas muy bien.' },
    { mood: 'happy', guia: true, text: '—Cada cuenta que resuelvas devolverá un número a su sitio y encenderá una estrella. Recorre las seis aulas de la escuela y verás qué carrera se da Borratón.' },
    { mood: 'cheer', text: '¿Preparada, {alba}? ¡Con orejas y todo, vamos a recuperar los números!' }
  ],
  vamos: '¡A contar!',
  mapa: {
    inicio: '¡Hola, {jugador}! Elige un aula de la escuela para empezar.',
    medio: '¡Ya has recuperado el {pct}% de los números! Borratón está temblando.',
    final: '¡Todos los números han vuelto a su sitio! Borratón ha vuelto al cajón. ¡Eres un genio de las mates, {jugador}!'
  },
  bien: ['¡Correcto!', '¡Muy bien!', '¡Genial!', '¡Exacto!', '¡Así se hace, {jugador}!', '¡Perfecto!', '¡Bravo!', '¡Cuenta perfecta!'],
  mal: '¡Uy! La respuesta era:',
  resultado: [
    'Borratón se ríe por lo bajo… ¡Inténtalo otra vez! Tú puedes.',
    '¡Bien hecho! Repite el bloque para conseguir más estrellas.',
    '¡Muy bien! Ya casi lo tienes.',
    '¡Increíble, {jugador}! ¡Todas las estrellas!'
  ]
};
