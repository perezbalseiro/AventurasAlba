/* Alba y las Olimpiadas de las Palabras — aventura de Lengua Castellana (3º de Primaria).
   Textos, historia y guía. La lógica está en ../quiz/motor.js y las preguntas en js/data/. */
window.AVENTURA = {
  titulo: 'Alba y las Olimpiadas de las Palabras',
  tituloHTML: 'Alba <small>y las</small> Olimpiadas de las Palabras',
  subtitulo: '📚 Una aventura de Lengua Castellana',
  saveKey: 'alba-palabras-v1',          // progreso en el dispositivo (no cambiar: se perdería)
  ranking: 'olimpiadas-palabras',         // id en api/ranking.php
  voz: { i: 'es-ES', q: 'es-ES', o: 'es-ES' },
  cielo: { icono: '🏅', particulas: ['A', 'b', 'C', 'ñ', 'á', 'e', '¿', '!', 'z', 'm'], direccion: 'down', izquierda: '🏃‍♀️', derecha: '🏆' },
  guia: {
    nombre: 'Ardi',
    // Ardi: una ardilla entrenadora con cinta en la frente y silbato
    svg: () => `<svg class="guia" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ardi, la ardilla">
      <path d="M68 86 Q98 76 92 44 Q88 22 72 26 Q84 36 78 52 Q74 66 62 72 Z" fill="#e65100"/>
      <path d="M74 34 Q84 42 80 54" stroke="#ffb74d" stroke-width="4" fill="none" stroke-linecap="round"/>
      <ellipse cx="46" cy="70" rx="22" ry="22" fill="#ef6c00"/>
      <ellipse cx="46" cy="75" rx="13" ry="15" fill="#ffe0b2"/>
      <circle cx="44" cy="42" r="20" fill="#ef6c00"/>
      <path d="M28 30 L30 14 L40 26 Z M60 30 L58 14 L48 26 Z" fill="#ef6c00"/>
      <path d="M31 27 L32 19 L37 25 Z M57 27 L56 19 L51 25 Z" fill="#ffb74d"/>
      <rect x="24" y="30" width="40" height="7" rx="3" fill="#1e88e5"/>
      <ellipse cx="44" cy="50" rx="11" ry="8" fill="#ffe0b2"/>
      <circle cx="37" cy="42" r="3.6" fill="#222"/><circle cx="51" cy="42" r="3.6" fill="#222"/>
      <circle cx="38" cy="41" r="1.2" fill="#fff"/><circle cx="52" cy="41" r="1.2" fill="#fff"/>
      <ellipse cx="44" cy="48" rx="3" ry="2.2" fill="#4e342e"/>
      <path d="M40 53 Q44 57 48 53" stroke="#4e342e" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      <path d="M44 62 L56 66" stroke="#e53935" stroke-width="2"/><rect x="55" y="63" width="9" height="6" rx="2" fill="#b0bec5"/>
      <ellipse cx="36" cy="92" rx="7" ry="4" fill="#bf360c"/><ellipse cx="56" cy="92" rx="7" ry="4" fill="#bf360c"/>
    </svg>`
  },
  historia: [
    { mood: 'happy', text: 'Esta es {alba}, de {edad} años, con su chándal azul y amarillo. Hoy se celebran en el parque las Olimpiadas de las Palabras: una carrera en la que gana quien mejor lee, escribe y habla.' },
    { mood: 'think', text: 'Todo estaba listo: la pista, las banderas, el podio… Pero cuando el juez fue a leer las normas, el papel decía: «Bienbenidos a las olinpiadas». ¡Qué desastre de letras!' },
    { mood: 'oops', text: 'Había sido el Duende Tachón, un duendecillo que odia las faltas… ¡de los demás! Se ha colado por el parque cambiando letras, quitando tildes y mezclando las frases para que nadie pueda competir.' },
    { mood: 'oops', guia: true, text: '—¡Priiii! —sonó un silbato—. Soy Ardi, la entrenadora. ¡Que no cunda el pánico! Para ganar a Tachón no hace falta correr mucho, sino pensar bien cada palabra.' },
    { mood: 'happy', guia: true, text: '—Hay seis pruebas en el parque. Cada respuesta correcta te da una medalla. ¡Calienta esas neuronas y a por todas!' },
    { mood: 'cheer', text: '¿Preparada, {alba}? En sus marcas, listos… ¡ya!' }
  ],
  vamos: '¡A competir!',
  mapa: {
    inicio: '¡Hola, {jugador}! Elige una prueba del parque para empezar.',
    medio: '¡Ya llevas el {pct}% de las medallas! El Duende Tachón no se lo puede creer.',
    final: '¡Todas las medallas son tuyas! El Duende Tachón ha prometido no tachar nunca más. ¡Campeona de las palabras, {jugador}!'
  },
  bien: ['¡Correcto!', '¡Muy bien!', '¡Medalla!', '¡Genial!', '¡Así se hace, {jugador}!', '¡Perfecto!', '¡Bravo!', '¡Récord!'],
  mal: '¡Casi! La respuesta era:',
  resultado: [
    'El Duende Tachón ha ganado esta vuelta… ¡Inténtalo otra vez! Tú puedes.',
    '¡Bien hecho! Repite la prueba para conseguir más medallas.',
    '¡Muy bien! Ya casi estás en lo más alto del podio.',
    '¡Increíble, {jugador}! ¡Medalla de oro!'
  ]
};
