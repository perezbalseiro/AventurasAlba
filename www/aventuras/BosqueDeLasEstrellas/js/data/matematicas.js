/* Tierra 1: Matemáticas (números, tablas, medidas y problemas).
   Formato: { q: 'pregunta', options: ['CORRECTA', 'mal', 'mal', 'mal'], tip: 'explicación (opcional)' }.
   La PRIMERA opción es la correcta; el juego las baraja. */
GAME.addSubject({
  id: 'mates',
  name: 'Matemáticas',
  land: 'La Montaña de los Números',
  icon: '🔢',
  color: '#ff8a65',
  lang: 'es-ES',
  intro: 'En lo alto de la montaña, los números se han desordenado con la niebla. ¡Alba tiene que ponerlos en su sitio!',
  ending: '¡Los números vuelven a brillar en la cima de la montaña! Lumi da tres vueltas de alegría alrededor de Alba.',
  levels: [
    {
      title: 'Números y sumas',
      questions: [
        { q: '¿Qué número tiene 3 centenas, 4 decenas y 5 unidades?', options: ['345', '543', '354', '3045'] },
        { q: '¿Cuánto es 248 + 135?', options: ['383', '373', '393', '283'], tip: '8 + 5 = 13 (me llevo 1), 4 + 3 + 1 = 8, 2 + 1 = 3 → 383' },
        { q: '¿Qué número va justo después del 699?', options: ['700', '600', '698', '710'] },
        { q: '¿Cuál es el número mayor?', options: ['920', '902', '899', '290'] },
        { q: '¿Cuánto es 500 − 230?', options: ['270', '330', '280', '370'] },
        { q: 'Redondea 47 a la decena más cercana.', options: ['50', '40', '45', '47'] },
        { q: '¿Cómo se escribe «seiscientos ocho»?', options: ['608', '680', '6008', '618'] },
        { q: 'Alba tiene 125 cromos y le regalan 60. ¿Cuántos tiene ahora?', options: ['185', '175', '65', '195'] },
        { q: '¿Cuánto es 356 + 427?', options: ['783', '773', '683', '793'], tip: '6 + 7 = 13 (me llevo 1), 5 + 2 + 1 = 8, 3 + 4 = 7 → 783' },
        { q: '¿Cuántas decenas hay en 90?', options: ['9', '90', '0', '19'] }
      ]
    },
    {
      title: 'Tablas de multiplicar',
      questions: [
        { q: '¿Cuánto es 3 × 4?', options: ['12', '7', '14', '10'] },
        { q: '¿Cuánto es 6 × 7?', options: ['42', '36', '48', '49'] },
        { q: '¿Cuánto es 8 × 5?', options: ['40', '45', '35', '13'] },
        { q: '¿Cuánto es 9 × 3?', options: ['27', '24', '39', '12'] },
        { q: '¿Cuánto es 7 × 8?', options: ['56', '54', '64', '48'] },
        { q: '¿Cuál es el doble de 25?', options: ['50', '27', '45', '52'] },
        { q: 'Alba tiene 4 bolsas con 6 caramelos en cada una. ¿Cuántos caramelos tiene?', options: ['24', '10', '20', '28'], tip: '4 × 6 = 24' },
        { q: '¿Cuánto es 0 × 9?', options: ['0', '9', '1', '90'], tip: 'Cualquier número multiplicado por 0 da 0.' },
        { q: '¿Cuánto es 5 × 9?', options: ['45', '40', '54', '14'] },
        { q: 'En una caja hay 3 filas de 8 lápices. ¿Cuántos lápices hay?', options: ['24', '11', '21', '32'], tip: '3 × 8 = 24' }
      ]
    },
    {
      title: 'Medidas, dinero y formas',
      questions: [
        { q: '¿Cuántos centímetros tiene un metro?', options: ['100', '10', '1000', '50'] },
        { q: '¿Cuántos lados tiene un hexágono?', options: ['6', '5', '8', '7'] },
        { q: '¿Qué medirías en litros?', options: ['el agua de una botella', 'la altura de un árbol', 'el peso de una manzana', 'la hora que es'] },
        { q: 'Un libro cuesta 3 € y pagas con un billete de 5 €. ¿Cuánto te devuelven?', options: ['2 €', '3 €', '8 €', '1 €'] },
        { q: '¿Cuántos minutos tiene una hora?', options: ['60', '100', '30', '24'] },
        { q: '¿Cuántos lados tiene un triángulo?', options: ['3', '4', '2', '5'] },
        { q: '¿Cuántos gramos tiene un kilo?', options: ['1000', '100', '10', '500'] },
        { q: 'Son las tres y media. ¿Cómo se escribe en un reloj digital?', options: ['3:30', '3:15', '3:50', '6:03'] },
        { q: '¿Cuántos días tiene una semana?', options: ['7', '5', '10', '30'] },
        { q: '¿Qué figura tiene 4 lados iguales?', options: ['el cuadrado', 'el triángulo', 'el círculo', 'el pentágono'] }
      ]
    },
    {
      title: 'Restas, repartos y problemas',
      questions: [
        { q: '¿Cuánto es 735 − 412?', options: ['323', '333', '313', '1147'] },
        { q: '¿Cuánto es 400 − 150?', options: ['250', '350', '150', '260'] },
        { q: '¿Cuánto es 12 : 3?', options: ['4', '3', '6', '9'], tip: 'Repartir 12 entre 3: a cada uno le tocan 4.' },
        { q: 'Alba reparte 20 caramelos entre 4 amigas. ¿Cuántos le tocan a cada una?', options: ['5', '4', '6', '16'], tip: '20 : 4 = 5' },
        { q: 'En el autobús van 45 niños y bajan 18. ¿Cuántos quedan?', options: ['27', '37', '63', '23'], tip: '45 − 18 = 27' },
        { q: '¿Cuál es la mitad de 30?', options: ['15', '10', '60', '20'] },
        { q: 'Un lápiz cuesta 2 € y un cuaderno 3 €. ¿Cuánto cuestan los dos juntos?', options: ['5 €', '6 €', '1 €', '23 €'] },
        { q: 'Alba lee 10 páginas cada día. ¿Cuántas páginas lee en 5 días?', options: ['50', '15', '40', '55'], tip: '5 × 10 = 50' },
        { q: '¿Cuánto es 1000 − 1?', options: ['999', '900', '1001', '990'] },
        { q: '¿Cuánto es 56 − 29?', options: ['27', '33', '37', '25'], tip: 'Como 9 no se puede quitar de 6, pedimos una decena: 16 − 9 = 7 y 4 − 2 = 2 → 27' }
      ]
    }
  ]
});
