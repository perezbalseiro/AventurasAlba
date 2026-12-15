/* Tierra 6: English (vocabulario y expresiones). Voz en inglés (lang: en-GB).
   Formato: { q: 'pregunta', options: ['CORRECTA', 'mal', 'mal', 'mal'], tip: 'explicación (opcional)' }.
   La PRIMERA opción es la correcta; el juego las baraja. */
GAME.addSubject({
  id: 'ingles',
  name: 'English',
  land: 'La Isla del Inglés',
  icon: '🏝️',
  color: '#f06292',
  lang: 'en-GB',
  intro: 'En la isla todo el mundo habla inglés, pero la niebla les ha robado las palabras. ¡Ayúdales, Alba!',
  ending: 'Los loros de la isla gritan a la vez: «Thank you, Alba! You are amazing!»',
  levels: [
    {
      title: 'Colours, numbers & animals',
      questions: [
        { q: '¿Cómo se dice «rojo» en inglés?', options: ['red', 'blue', 'green', 'yellow'] },
        { q: '¿Qué significa «yellow»?', options: ['amarillo', 'verde', 'azul', 'negro'] },
        { q: '¿Qué número es «seven»?', options: ['7', '6', '9', '11'] },
        { q: '¿Cómo se dice «doce» en inglés?', options: ['twelve', 'twenty', 'two', 'eleven'] },
        { q: '¿Qué significa «cat»?', options: ['gato', 'perro', 'pájaro', 'pez'] },
        { q: '¿Cómo se dice «perro» en inglés?', options: ['dog', 'duck', 'frog', 'fish'] },
        { q: '¿Qué significa «Hello!»?', options: ['¡Hola!', '¡Adiós!', '¡Gracias!', '¡Perdón!'] },
        { q: '¿Cómo se dice «verde» en inglés?', options: ['green', 'grey', 'brown', 'pink'] },
        { q: '¿Qué significa «bird»?', options: ['pájaro', 'perro', 'pez', 'caballo'] },
        { q: '¿Qué número es «twenty»?', options: ['20', '12', '2', '200'] }
      ]
    },
    {
      title: 'My family & my school',
      questions: [
        { q: '¿Qué significa «mother»?', options: ['madre', 'padre', 'hermana', 'abuela'] },
        { q: '¿Cómo se dice «hermano» en inglés?', options: ['brother', 'sister', 'father', 'grandma'] },
        { q: '¿Qué significa «pencil»?', options: ['lápiz', 'goma', 'regla', 'mochila'] },
        { q: '¿Cómo se dice «libro» en inglés?', options: ['book', 'bag', 'desk', 'rubber'] },
        { q: '¿Qué significa «Monday»?', options: ['lunes', 'martes', 'domingo', 'viernes'] },
        { q: '«What’s your name?» ¿Qué respondes?', options: ['My name is Alba.', 'I’m eight.', 'I like apples.', 'It’s sunny.'] },
        { q: '«How old are you?» ¿Qué respondes?', options: ['I’m eight.', 'My name is Alba.', 'I’m fine.', 'It’s blue.'] },
        { q: '¿Qué significa «It’s sunny.»?', options: ['Hace sol.', 'Llueve.', 'Hace frío.', 'Nieva.'] },
        { q: '¿Qué significa «teacher»?', options: ['profesor o profesora', 'pizarra', 'alumno', 'mochila'] },
        { q: '¿Cómo se dice «abuela» en inglés?', options: ['grandmother', 'mother', 'sister', 'aunt'] }
      ]
    },
    {
      title: 'Food & clothes',
      questions: [
        { q: '¿Qué significa «apple»?', options: ['manzana', 'plátano', 'naranja', 'pera'] },
        { q: '¿Cómo se dice «leche» en inglés?', options: ['milk', 'water', 'juice', 'bread'] },
        { q: '¿Qué significa «bread»?', options: ['pan', 'queso', 'huevo', 'pescado'] },
        { q: '¿Cómo se dice «plátano» en inglés?', options: ['banana', 'apple', 'orange', 'lemon'] },
        { q: '«I like pizza.» significa…', options: ['Me gusta la pizza.', 'No me gusta la pizza.', 'Quiero una pizza.', 'Hago una pizza.'] },
        { q: '¿Qué significa «T-shirt»?', options: ['camiseta', 'pantalones', 'zapatos', 'gorra'] },
        { q: '¿Cómo se dice «zapatos» en inglés?', options: ['shoes', 'socks', 'shorts', 'shirts'] },
        { q: '¿Qué significa «hat»?', options: ['sombrero', 'gato', 'casa', 'mano'] },
        { q: '¿Cómo se dice «falda» en inglés?', options: ['skirt', 'dress', 'coat', 'scarf'] },
        { q: '¿Qué significa «I’m hungry.»?', options: ['Tengo hambre.', 'Tengo sed.', 'Tengo sueño.', 'Tengo frío.'] }
      ]
    },
    {
      title: 'My body, days & weather',
      questions: [
        { q: '¿Qué significa «head»?', options: ['cabeza', 'mano', 'pie', 'ojo'] },
        { q: '¿Cómo se dice «ojos» en inglés?', options: ['eyes', 'ears', 'nose', 'hands'] },
        { q: '¿Qué significa «feet»?', options: ['pies', 'dedos', 'piernas', 'brazos'] },
        { q: '¿Qué día es «Friday»?', options: ['viernes', 'lunes', 'domingo', 'martes'] },
        { q: '¿Cómo se dice «domingo» en inglés?', options: ['Sunday', 'Saturday', 'Monday', 'Tuesday'] },
        { q: '¿Qué significa «It’s raining.»?', options: ['Está lloviendo.', 'Hace sol.', 'Hace viento.', 'Está nevando.'] },
        { q: '¿Cómo se dice «Hace frío.» en inglés?', options: ['It’s cold.', 'It’s hot.', 'It’s windy.', 'It’s sunny.'] },
        { q: '¿Qué significa «winter»?', options: ['invierno', 'verano', 'otoño', 'primavera'] },
        { q: '«Good night!» significa…', options: ['¡Buenas noches!', '¡Buenos días!', '¡Hola!', '¡Hasta luego!'] },
        { q: '¿Qué significa «happy»?', options: ['feliz', 'triste', 'cansado', 'enfadado'] }
      ]
    }
  ]
});
