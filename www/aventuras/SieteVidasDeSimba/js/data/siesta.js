/* Cuidado 6: mimos y siesta. Mismo formato que comida.js. */
GAME.addSubject({
  id: "siesta",
  name: "Mimos y siesta",
  hecho: "🔔 ¡Simba duerme feliz!",
  land: "La Cama de los Mimos",
  icon: "🌙",
  color: "#5c6bc0",
  intro: "Simba ya bosteza. Necesita lo más importante: un cuento, una manta y muchos mimos. ¡Hay un cascabel debajo de la almohada!",
  ending: "Simba se ha dormido ronroneando en los brazos de Alba: prrr, prrr… Pulgón, emocionado, ha devuelto el cascabel sin hacer ruido.",
  // Simba dormido, con la manta y las zetas
  premio: () => SIMBA('<path d="M16 82 Q50 72 84 82 L90 100 H10 Z" fill="#7986cb"/><path d="M14 90 Q50 80 86 90 M34 78 L30 100 M50 76 V100 M66 78 L70 100" stroke="#c5cae9" stroke-width="2" fill="none"/><g fill="#fff" font-family="Arial, sans-serif" font-weight="bold"><text x="76" y="24" font-size="10">Z</text><text x="85" y="15" font-size="13">Z</text></g>', true),
  levels: [
    {
      title: "El ronroneo",
      questions: [
        { m: "mates", q: "Un gato duerme unas 14 horas al día. ¿Cuántas horas está despierto?", options: ["10", "14", "12", "8"], tip: "Un día tiene 24 horas: 24 − 14 = 10." },
        { m: "mates", q: "Simba ha ronroneado 35 minutos hoy y ayer, el doble. ¿Cuántos minutos ronroneó ayer?", options: ["70", "60", "65", "37"] },
        { m: "lengua", q: "El gato maúlla y el perro…", options: ["ladra", "relincha", "muge", "pía"] },
        { m: "lengua", q: "¿Cuál está bien escrita?", options: ["maullar", "mauyar", "maular", "mahullar"] },
        { m: "val", q: "¿Cómo se dice «mejor amigo» en valenciano?", qes: true, options: ["millor amic", "gran amic", "bon germà", "amic nou"] },
        { m: "val", i: "Completa la frase", q: "Jo ___ molt el meu gat.", options: ["estime", "estima", "estimen", "estimar"] },
        { m: "nat", q: "¿Para qué necesitamos dormir?", options: ["para que el cuerpo descanse", "para no respirar", "para tener más hambre", "para que crezcan los dientes"] },
        { m: "nat", q: "Los mamíferos, como Simba, respiran por…", options: ["los pulmones", "las branquias", "la piel", "las orejas"] },
        { m: "soc", q: "El hermano de mi madre es mi…", options: ["tío", "primo", "abuelo", "sobrino"] },
        { m: "eng", q: "¿Cómo se dice «Te quiero.» en inglés?", pic: "❤️", qes: true, options: ["I love you.", "I like pizza.", "I see you.", "Thank you."] }
      ]
    },
    {
      title: "La manta de cuadros",
      questions: [
        { m: "mates", q: "La manta tiene 6 filas de 8 cuadros. ¿Cuántos cuadros tiene?", options: ["48", "14", "42", "56"] },
        { m: "mates", q: "Una manta cuadrada mide 2 metros de lado. ¿Cuánto mide todo su borde?", options: ["8 metros", "4 metros", "6 metros", "2 metros"], tip: "Se suman los 4 lados: 2 + 2 + 2 + 2 = 8." },
        { m: "lengua", q: "¿Cuál es el plural de «La manta es suave.»?", options: ["Las mantas son suaves.", "Las manta son suave.", "La mantas es suaves.", "Las mantas es suave."] },
        { m: "val", i: "Completa la frase", q: "En hivern fa ___.", pic: "⛄", options: ["fred", "calor", "estiu", "platja"] },
        { m: "nat", q: "¿Por qué nos abriga una manta?", options: ["porque guarda el calor del cuerpo", "porque fabrica calor", "porque da luz", "porque tiene agua caliente"] },
        { m: "nat", q: "¿Con qué material se hacen los jerséis que más abrigan?", pic: "🧶", options: ["con lana", "con papel", "con vidrio", "con madera"] },
        { m: "soc", q: "¿En qué mes empieza el invierno en España?", options: ["en diciembre", "en marzo", "en junio", "en septiembre"] },
        { m: "soc", q: "¿Qué hacemos al salir de una habitación para ahorrar energía?", pic: "💡", options: ["apagar la luz", "abrir el grifo", "encender la tele", "abrir la nevera"] },
        { m: "eng", i: "¿Qué es?", q: "What is it?", pic: "🛏️", options: ["a bed", "a table", "a chair", "a door"] },
        { m: "eng", i: "¿Qué significa?", q: "blanket", oes: true, options: ["manta", "blanco", "almohada", "banco"] }
      ]
    },
    {
      title: "Un cuento y una nana",
      questions: [
        { m: "mates", q: "El cuento tiene 96 páginas y Alba ha leído 40. ¿Cuántas le faltan?", options: ["56", "46", "66", "136"] },
        { m: "mates", q: "Alba lee 2 cuentos cada noche. ¿Cuántos lee en 9 noches?", options: ["18", "11", "16", "20"] },
        { m: "lengua", q: "¿Cómo empiezan muchos cuentos?", options: ["Érase una vez…", "Colorín, colorado…", "Hasta mañana…", "Muchas gracias…"] },
        { m: "lengua", q: "¿Qué palabra rima con «gato»?", options: ["zapato", "ratón", "perro", "sofá"] },
        { m: "val", q: "¿Cómo se dice «cuento» en valenciano?", pic: "📖", qes: true, options: ["conte", "cançó", "carta", "quadre"] },
        { m: "val", i: "¿Qué significa?", q: "Hi havia una vegada…", oes: true, options: ["Había una vez…", "Hasta la vista…", "Muchas gracias…", "Buenas noches…"] },
        { m: "nat", q: "El sonido de la nana llega a nuestros oídos por…", options: ["el aire", "la luz", "la sombra", "el color"] },
        { m: "nat", q: "¿Cuál de estos sonidos es el más flojito?", options: ["un susurro", "un trueno", "una sirena", "un tambor"] },
        { m: "soc", q: "¿Dónde podemos pedir libros prestados?", pic: "📚", options: ["en la biblioteca", "en el mercado", "en la piscina", "en la farmacia"] },
        { m: "eng", q: "¿Cómo se dice «canción» en inglés?", pic: "🎵", qes: true, options: ["song", "book", "story", "sun"] }
      ]
    },
    {
      title: "Dulces sueños",
      questions: [
        { m: "mates", q: "Alba se duerme a las 9 de la noche y duerme 10 horas. ¿A qué hora se despierta?", options: ["a las 7", "a las 6", "a las 8", "a las 10"] },
        { m: "mates", q: "Si cada gato tiene 7 vidas, ¿cuántas vidas tienen 6 gatos?", options: ["42", "13", "36", "48"] },
        { m: "lengua", q: "«Dormir como un tronco» significa dormir…", options: ["profundamente", "muy poco", "en el bosque", "de pie"] },
        { m: "val", i: "¿Qué significa?", q: "Bona nit!", oes: true, options: ["¡Buenas noches!", "¡Buenos días!", "¡Buenas tardes!", "¡Buen viaje!"] },
        { m: "nat", q: "¿Por qué se hace de noche?", options: ["porque la Tierra gira", "porque el Sol se apaga", "porque la Luna tapa el Sol", "porque salen las nubes"] },
        { m: "nat", q: "¿Qué ave ve muy bien de noche, como los gatos?", options: ["el búho", "la gallina", "la paloma", "el canario"] },
        { m: "soc", q: "¿Cuánto tarda la Tierra en dar una vuelta sobre sí misma?", pic: "🌍", options: ["un día", "un año", "un mes", "una hora"] },
        { m: "soc", q: "¿Cuánto tarda la Luna en dar una vuelta a la Tierra?", pic: "🌕", options: ["casi un mes", "un día", "un año", "una hora"] },
        { m: "eng", i: "¿Qué significa?", q: "Sweet dreams!", oes: true, options: ["¡Dulces sueños!", "¡Buen provecho!", "¡Feliz cumpleaños!", "¡Buen viaje!"] },
        { m: "eng", i: "¿Qué es?", q: "What is it?", pic: "🌙", options: ["the moon", "the sun", "a star", "a cloud"] }
      ]
    }
  ]
});
