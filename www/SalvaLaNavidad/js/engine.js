/* Registro de los lugares del Polo Norte. Cada fichero de js/data/ llama a GAME.addSubject({...}).
   Formato de una pregunta:
     { i: 'instrucción en castellano', q: 'texto en inglés', pic: '🎁🎁 (emoji, opcional)',
       options: ['CORRECTA', 'mal 1', 'mal 2', 'mal 3'], tip: 'explicación opcional' }
   - La PRIMERA opción es siempre la correcta: el juego las baraja al mostrarlas (pueden ser 2, 3 o 4).
   - oes: true  → las opciones están en castellano (el botón 🗣️ las lee con voz española).
   - qes: true  → el enunciado está en castellano (también si va entre «comillas»). */
window.GAME = {
  subjects: [],
  addSubject(subject) { this.subjects.push(subject); }
};
