/* Tierra 1: vocabulario navideño.
   Formato de una pregunta (la PRIMERA opción es la correcta; el juego las baraja):
     { i: "instrucción en castellano (opcional)", q: "texto en inglés", pic: "emoji (opcional)",
       options: ["CORRECTA", "mal", "mal", "mal"], oes: true si las opciones están en castellano, tip: "explicación (opcional)" } */
GAME.addSubject({
  id: "navidad",
  name: "Christmas words",
  land: "El Bosque de los Abetos",
  icon: "🎄",
  color: "#2e9d5b",
  intro: "Mister Muddle ha borrado los nombres de las cosas de Navidad. ¡Devuélveselos en inglés!",
  ending: "Los abetos se iluminan uno a uno: «Merry Christmas, Alba!» (¡Feliz Navidad, Alba!)",
  levels: [
    {
      title: "What is it? (1)",
      questions: [
        { i: "¿Qué es?", q: "What is it?", pic: "🎄", options: ["a Christmas tree", "a snowman", "a present", "a star"] },
        { i: "¿Qué es?", q: "What is it?", pic: "⛄", options: ["a snowman", "a snowball", "a reindeer", "a candle"] },
        { i: "¿Qué es?", q: "What is it?", pic: "🎁", options: ["a present", "a bell", "a sock", "a card"] },
        { i: "¿Qué es?", q: "What is it?", pic: "⭐", options: ["a star", "a moon", "a sun", "a tree"] },
        { i: "¿Qué es?", q: "What is it?", pic: "🔔", options: ["a bell", "a ball", "a bed", "a box"] },
        { i: "¿Qué es?", q: "What is it?", pic: "🕯️", options: ["a candle", "a cookie", "a pencil", "a chimney"] },
        { i: "¿Qué es?", q: "What is it?", pic: "🦌", options: ["a reindeer", "a horse", "a dog", "a rabbit"] },
        { i: "¿Qué es?", q: "What is it?", pic: "🛷", options: ["a sleigh", "a bike", "a car", "a boat"] },
        { i: "¿Qué es?", q: "What is it?", pic: "❄️", options: ["a snowflake", "a flower", "a star", "a cloud"] },
        { i: "¿Qué es?", q: "What is it?", pic: "🎅", options: ["Santa Claus", "an elf", "an angel", "a teacher"] }
      ]
    },
    {
      title: "What is it? (2)",
      questions: [
        { i: "¿Qué significa?", q: "stocking", pic: "🧦", options: ["calcetín de Navidad", "chimenea", "estrella", "guante"], oes: true },
        { i: "¿Qué significa?", q: "chimney", options: ["chimenea", "cocina", "ventana", "tejado"], oes: true },
        { i: "¿Qué significa?", q: "elf", pic: "🧝", options: ["duende", "ángel", "reno", "rey"], oes: true },
        { i: "¿Qué significa?", q: "angel", pic: "👼", options: ["ángel", "duende", "bebé", "estrella"], oes: true },
        { i: "¿Qué significa?", q: "cookie", pic: "🍪", options: ["galleta", "pastel", "caramelo", "pan"], oes: true },
        { i: "¿Cómo se dice en inglés?", qes: true, q: "«caramelo»", pic: "🍬", options: ["sweet", "salt", "soup", "seat"] },
        { i: "¿Cómo se dice en inglés?", qes: true, q: "«tarjeta de Navidad»", options: ["Christmas card", "Christmas tree", "Christmas bell", "Christmas sock"] },
        { i: "¿Cómo se dice en inglés?", qes: true, q: "«adornos del árbol»", pic: "🎄", options: ["decorations", "presents", "candles", "reindeer"] },
        { i: "¿Cómo se dice en inglés?", qes: true, q: "«luces»", pic: "✨", options: ["lights", "lines", "lions", "legs"] },
        { i: "¿Cómo se dice en inglés?", qes: true, q: "«villancico»", pic: "🎶", options: ["carol", "card", "cake", "candle"] }
      ]
    },
    {
      title: "Christmas colours",
      questions: [
        { i: "¿De qué color es?", q: "What colour is Santa’s coat?", pic: "🎅", options: ["red", "blue", "purple", "orange"] },
        { i: "¿De qué color es?", q: "What colour is the Christmas tree?", pic: "🎄", options: ["green", "pink", "black", "red"] },
        { i: "¿De qué color es?", q: "What colour is the snow?", pic: "❄️", options: ["white", "brown", "green", "yellow"] },
        { i: "¿De qué color es?", q: "What colour is the star?", pic: "⭐", options: ["yellow", "blue", "grey", "green"] },
        { i: "¿De qué color es?", q: "What colour is the reindeer?", pic: "🦌", options: ["brown", "pink", "blue", "white"] },
        { i: "¿Qué color es?", q: "red + white = …", options: ["pink", "purple", "orange", "grey"], tip: "Red and white make pink: rojo y blanco hacen rosa." },
        { i: "¿Qué color es?", q: "blue + yellow = …", options: ["green", "orange", "purple", "brown"], tip: "Blue and yellow make green." },
        { i: "¿Qué color es?", q: "red + yellow = …", options: ["orange", "green", "pink", "black"], tip: "Red and yellow make orange." },
        { i: "¿Qué significa?", q: "gold", options: ["dorado", "gris", "plateado", "marrón"], oes: true },
        { i: "¿Qué significa?", q: "silver", options: ["plateado", "dorado", "morado", "negro"], oes: true }
      ]
    },
    {
      title: "Christmas Day",
      questions: [
        { i: "¿Cómo se dice en inglés?", qes: true, q: "«¡Feliz Navidad!»", options: ["Merry Christmas!", "Happy birthday!", "Good night!", "Thank you!"] },
        { i: "¿Cómo se dice en inglés?", qes: true, q: "«¡Feliz Año Nuevo!»", options: ["Happy New Year!", "Happy Christmas tree!", "Good morning!", "See you!"] },
        { i: "¿Qué día es Navidad?", q: "Christmas Day is on…", pic: "📅", options: ["the 25th of December", "the 6th of January", "the 1st of May", "the 31st of October"] },
        { i: "¿Qué significa?", q: "Christmas Eve", options: ["Nochebuena", "Nochevieja", "Reyes", "el día de Navidad"], oes: true },
        { i: "¿Qué significa?", q: "New Year’s Eve", options: ["Nochevieja", "Nochebuena", "Año Nuevo", "Navidad"], oes: true },
        { i: "¿Por dónde entra Santa en las casas?", q: "Santa comes down the…", pic: "🏠", options: ["chimney", "garden", "door", "window"] },
        { i: "¿Qué tiran los renos?", q: "The reindeer pull the…", pic: "🦌", options: ["sleigh", "chimney", "tree", "bell"] },
        { i: "Completa", q: "We put presents under the…", pic: "🎁", options: ["Christmas tree", "snowman", "moon", "sky"] },
        { i: "Completa", q: "We sing Christmas…", pic: "🎶", options: ["carols", "cookies", "candles", "cards"] },
        { i: "¿Qué dices cuando te dan un regalo?", q: "Here’s a present for you!", pic: "🎁", options: ["Thank you!", "Goodbye!", "I’m sorry!", "Good night!"] }
      ]
    }
  ]
});
