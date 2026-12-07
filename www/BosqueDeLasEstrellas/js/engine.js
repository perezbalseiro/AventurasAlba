/* Registro de asignaturas. Cada fichero de js/data/ llama a GAME.addSubject({...}).
   Formato de una pregunta:
     { q: 'Enunciado', options: ['CORRECTA', 'mal 1', 'mal 2', 'mal 3'], tip: 'explicación opcional' }
   La PRIMERA opción es siempre la correcta: el juego las baraja al mostrarlas. */
window.GAME = {
  subjects: [],
  addSubject(subject) { this.subjects.push(subject); }
};
