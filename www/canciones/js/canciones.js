/* =====================================================================
   CANCIONES DE ALBA (las usan canciones/index.html en la web y canciones/cantar.html en la app)
   Para añadir una: sube el MP3 a canciones/audio/ y añade su línea AQUÍ ARRIBA del todo
   (la más reciente va siempre la primera). Su letra para el karaoke va en js/letras.js.
     id        nombre interno (el mismo que en letras.js; también sirve para enlazarla: canciones/#nana)
     file      ruta del MP3 desde la carpeta canciones/
     duration  duración en segundos (se muestra antes de cargar el audio)
     icon, colors  dibujo y degradado de la portada
     img       (opcional) imagen cuadrada de la portada, desde la carpeta canciones/; sustituye al dibujo.
               Añádela también a la lista COMUNES de sw.js
   ===================================================================== */
window.CANCIONES = [
  { id: 'la-lista-de-alba', title: 'La lista de Alba (Villancico 2026)', file: 'audio/la-lista-de-alba.mp3', duration: 213, icon: '🎄', colors: ['#e53935', '#2e7d32'] },
  { id: 'feliz-cumpleanos-albita', title: 'Feliz 8º cumpleaños, Albita', file: 'audio/feliz-cumpleanos-albita.mp3', duration: 156, icon: '🎂', colors: ['#ff8a65', '#f06292'] },
  { id: 'desde-el-primer-dia', title: 'Desde el primer día', file: 'audio/desde-el-primer-dia.mp3', duration: 200, icon: '💖', colors: ['#f48fb1', '#ce93d8'] },
  { id: 'somos-familia', title: 'Somos familia', file: 'audio/somos-familia.mp3', duration: 205, icon: '🏡', colors: ['#ffb74d', '#e07a5f'] },
  { id: 'primas', title: 'Primas', file: 'audio/primas.mp3', duration: 136, icon: '👭', colors: ['#4fc3f7', '#7986cb'], img: 'img/primas.jpg' },
  { id: 'zampona-1', title: 'Zampona I', file: 'audio/zampona-1.mp3', duration: 149, icon: '🎤', colors: ['#81c784', '#2f7f7a'] },
  { id: 'zampona-2', title: 'Zampona II – El terror de las ovejas', file: 'audio/zampona-2.mp3', duration: 186, icon: '🐑', colors: ['#aed581', '#689f38'] },
  { id: 'caraculo', title: 'Caraculo', file: 'audio/caraculo.mp3', duration: 170, icon: '😜', colors: ['#ffd54f', '#ff8a65'] },
  { id: 'alberto', title: 'Alberto', file: 'audio/alberto.mp3', duration: 160, icon: '🐱', colors: ['#ffcc80', '#a1887f'], img: 'img/alberto.jpg' },
  { id: 'nana', title: 'Nana', file: 'audio/nana.mp3', duration: 205, icon: '🌙', colors: ['#5c6bc0', '#1b1446'] }
];
