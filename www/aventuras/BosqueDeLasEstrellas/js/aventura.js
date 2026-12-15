/* Alba y el Bosque de las Estrellas — 1ª aventura, de Cultura general (3º de Primaria).
   Alba va de pequeña bruja. Villano: la Niebla del Olvido. Guía: Lumi, la luciérnaga.
   Textos, historia, guía y cielo. La lógica está en ../quiz/motor.js y las preguntas en js/data/
   (una tierra por asignatura; cada tierra lleva «lang», el idioma de su voz). */
window.AVENTURA = {
  titulo: 'Alba y el Bosque de las Estrellas',
  tituloHTML: 'Alba <small>y el</small> Bosque de las Estrellas',
  subtitulo: '✨ Una aventura de Cultura general',
  saveKey: 'alba-estrellas-v1',          // progreso en el dispositivo (no cambiar: se perdería)
  ranking: 'bosque-estrellas',           // id en api/ranking.php
  voz: { i: 'es-ES', q: 'es-ES', o: 'es-ES' },
  cielo: {
    // Cielo nocturno: estrellitas de adorno, una «Estrella del Saber» por cada estrella posible
    // (se enciende al conseguirla) y árboles al fondo
    pintar(lit, max) {
      let html = '';
      for (let i = 0; i < 40; i++) html += `<i class="dot" style="left:${(i * 37) % 100}%;top:${(i * 53) % 60}%;animation-delay:${(i % 7) * 0.4}s"></i>`;
      for (let i = 0; i < max; i++) {
        const x = (i * 61 + 7) % 96 + 2, y = (i * 29 + 11) % 45 + 3;
        html += `<i class="big ${i < lit ? 'on' : ''}" style="left:${x}%;top:${y}%;animation-delay:${(i % 5) * 0.3}s">★</i>`;
      }
      return html + '<div class="trees"></div>';
    }
  },
  guia: {
    nombre: 'Lumi',
    // Lumi: una luciérnaga con alas y antenas
    svg: () => `<svg class="guia" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Lumi, la luciérnaga">
      <circle cx="50" cy="55" r="40" fill="#fff59d" opacity=".25"/>
      <ellipse cx="32" cy="38" rx="16" ry="10" fill="#e3f2fd" opacity=".85" transform="rotate(-30 32 38)"/>
      <ellipse cx="68" cy="38" rx="16" ry="10" fill="#e3f2fd" opacity=".85" transform="rotate(30 68 38)"/>
      <ellipse cx="50" cy="66" rx="16" ry="18" fill="#ffe14d"/>
      <circle cx="50" cy="44" r="15" fill="#5c4b8a"/>
      <circle cx="44" cy="42" r="3.5" fill="#fff"/><circle cx="56" cy="42" r="3.5" fill="#fff"/>
      <circle cx="45" cy="43" r="1.8" fill="#222"/><circle cx="57" cy="43" r="1.8" fill="#222"/>
      <path d="M44 50 Q50 55 56 50" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M44 30 Q40 20 36 18 M56 30 Q60 20 64 18" stroke="#5c4b8a" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <circle cx="36" cy="18" r="3" fill="#ffe14d"/><circle cx="64" cy="18" r="3" fill="#ffe14d"/>
    </svg>`
  },
  historia: [
    { mood: 'happy', text: 'Esta es {alba}, una pequeña aprendiz de bruja de {edad} años, con rizos traviesos, un sombrero mágico y la sonrisa más grande de toda la Comunitat Valenciana.' },
    { mood: 'think', text: 'Una noche, mientras removía su caldero en el Bosque de las Estrellas, {alba} vio algo muy raro: el cielo se estaba apagando. La Niebla del Olvido se estaba tragando las Estrellas del Saber.' },
    { mood: 'oops', guia: true, text: '—¡Alba, Alba! —dijo una lucecita—. Soy Lumi, la luciérnaga. Sin estrellas, el bosque se quedará a oscuras para siempre…' },
    { mood: 'happy', guia: true, text: '—Pero tú puedes salvarlo. Tu magia es el saber: cada vez que respondas bien a una pregunta, una estrella volverá al cielo. ¡Te esperan seis tierras mágicas!' },
    { mood: 'cheer', text: '¿Estás lista para devolver la luz al bosque, {alba}?' }
  ],
  vamos: '¡Sí, vamos!',
  mapa: {
    inicio: '¡Elige una tierra mágica para empezar, {jugador}!',
    medio: '¡Ya has recuperado el {pct}% del cielo! Sigue así.',
    final: '¡Lo has conseguido! El cielo brilla como nunca. ¡Eres increíble, {jugador}!'
  },
  bien: ['¡Muy bien!', '¡Genial!', '¡Fantástico!', '¡Eso es!', '¡Bravo, {jugador}!', '¡Perfecto!'],
  mal: '¡Casi! La respuesta era:',
  // Mensaje del resultado según las estrellas conseguidas (0, 1, 2 o 3)
  resultado: [
    'La niebla aún es fuerte… ¡Inténtalo otra vez, tú puedes!',
    '¡Bien hecho! Puedes intentarlo otra vez para conseguir más estrellas.',
    '¡Muy bien! Ya casi lo tienes.',
    '¡Increíble, {jugador}! ¡Todas las estrellas!'
  ]
};
