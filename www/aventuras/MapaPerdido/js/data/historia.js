/* Lugar 6: el tiempo histórico. Medir el tiempo, la línea del tiempo y las fuentes, la Prehistoria, las edades de la historia. */
GAME.addSubject({
  id: "historia",
  name: "El paso del tiempo",
  land: "La Cueva del Tiempo",
  icon: "🦴",
  color: "#6d4c41",
  intro: "¡Tiquitaca ha volado hasta una cueva con pinturas de hace miles de años! Allí guarda la última pieza del mapa. Viaja al pasado para conseguirla.",
  ending: "En el nido de Tiquitaca, entre chapas y llaves brillantes, está la última pieza. La urraca te la da a cambio de una chapa. El Mapa de los Exploradores está completo… ¡y lleva tu nombre, {alba}!",
  levels: [
    {
      title: "Medir el tiempo",
      questions: [
        { q: "Lo que ya ha pasado es el…", options: ["pasado", "presente", "futuro", "mañana"] },
        { q: "Lo que está pasando ahora es el…", options: ["presente", "pasado", "futuro", "ayer"] },
        { q: "Lo que todavía no ha pasado es el…", options: ["futuro", "pasado", "presente", "anteayer"] },
        { q: "Diez años son una…", options: ["década", "semana", "hora", "estación"] },
        { q: "Cien años son un…", options: ["siglo", "mes", "milenio", "año"] },
        { q: "Mil años son un…", options: ["milenio", "siglo", "lustro", "día"] },
        { q: "Cinco años son un…", options: ["lustro", "siglo", "milenio", "trimestre"] },
        { q: "Ahora vivimos en el siglo…", options: ["XXI", "XX", "XIX", "XV"] },
        { q: "El instrumento para saber en qué día estamos es el…", pic: "📅", options: ["calendario", "termómetro", "mapa", "pluviómetro"] },
        { q: "Antes de los relojes, para medir el tiempo se usaban…", pic: "⏳", options: ["relojes de sol y de arena", "móviles", "ordenadores", "televisores"] }
      ]
    },
    {
      title: "La línea del tiempo y las fuentes",
      questions: [
        { q: "Una línea donde ponemos los hechos en orden es una…", options: ["línea del tiempo", "línea de meta", "línea de costa", "línea de autobús"] },
        { q: "En una línea del tiempo, lo más antiguo va…", options: ["al principio", "al final", "en medio", "en cualquier sitio"] },
        { q: "Ordena la vida de Alba: ¿qué pasó primero?", options: ["nació", "aprendió a andar", "empezó el cole", "hizo 3º de Primaria"] },
        { q: "Las cosas que nos ayudan a conocer el pasado se llaman…", options: ["fuentes históricas", "fuentes de agua", "juguetes", "deberes"] },
        { q: "¿Qué es una fuente histórica escrita?", options: ["un libro antiguo", "una vasija", "un hueso", "una pintura de una cueva"] },
        { q: "¿Qué es una fuente histórica material?", options: ["una vasija antigua", "un cuento inventado", "una película de dibujos", "un videojuego"] },
        { q: "Una foto de tus abuelos de jóvenes es una fuente…", pic: "📷", options: ["gráfica", "oral", "material", "escrita"] },
        { q: "Si tu abuela te cuenta cómo era el cole antes, es una fuente…", options: ["oral", "escrita", "material", "gráfica"] },
        { q: "Las personas que estudian el pasado son los…", options: ["historiadores", "astronautas", "veterinarios", "meteorólogos"] },
        { q: "Las personas que excavan para encontrar restos antiguos son los…", pic: "⛏️", options: ["arqueólogos", "bomberos", "carteros", "pescadores"] }
      ]
    },
    {
      title: "La Prehistoria",
      questions: [
        { q: "La Prehistoria es la época antes de que se inventara la…", options: ["escritura", "rueda", "pintura", "música"] },
        { q: "En la Prehistoria, las personas vivían al principio en…", options: ["cuevas", "pisos", "castillos", "rascacielos"] },
        { q: "Las primeras herramientas se hacían de…", pic: "🪨", options: ["piedra", "plástico", "hierro", "cristal"] },
        { q: "Las pinturas en las paredes de las cuevas se llaman pinturas…", options: ["rupestres", "modernas", "al óleo", "digitales"] },
        { q: "Las personas de la Prehistoria pintaban sobre todo…", options: ["animales y escenas de caza", "coches", "castillos", "trenes"] },
        { q: "Un gran descubrimiento de la Prehistoria fue el…", pic: "🔥", options: ["fuego", "teléfono", "avión", "ordenador"] },
        { q: "Al principio, las personas de la Prehistoria conseguían comida…", options: ["cazando y recolectando", "en el supermercado", "pidiéndola a domicilio", "en restaurantes"] },
        { q: "Cuando aprendieron a cultivar, las personas empezaron a vivir en…", options: ["poblados", "barcos", "aviones", "cuevas de hielo"] },
        { q: "Un animal gigante y peludo de la Prehistoria era el…", pic: "🦣", options: ["mamut", "canguro", "panda", "camello"] },
        { q: "En la Cueva de la Araña, en Bicorp (Valencia), hay una pintura muy famosa de…", pic: "🍯", options: ["una persona cogiendo miel", "un coche", "un castillo", "un tren"] }
      ]
    },
    {
      title: "Las edades de la historia",
      questions: [
        { q: "La etapa que empieza con la invención de la escritura es la Edad…", options: ["Antigua", "Media", "Moderna", "Contemporánea"] },
        { q: "Los castillos y los caballeros son típicos de la Edad…", pic: "🏰", options: ["Media", "Antigua", "Contemporánea", "de Piedra"] },
        { q: "Las pirámides de Egipto se construyeron en la Edad…", options: ["Antigua", "Media", "Moderna", "Contemporánea"] },
        { q: "Los romanos vivieron en la Edad…", options: ["Antigua", "Media", "Contemporánea", "Moderna"] },
        { q: "Colón llegó a América en 1492, al empezar la Edad…", pic: "⛵", options: ["Moderna", "Antigua", "Media", "de Piedra"] },
        { q: "La época en la que vivimos ahora es la Edad…", options: ["Contemporánea", "Media", "Antigua", "Moderna"] },
        { q: "El teatro romano de Sagunto es de la época de los…", options: ["romanos", "dinosaurios", "astronautas", "vikingos"] },
        { q: "En la Edad Media, el rey Jaume I conquistó…", options: ["Valencia", "América", "la Luna", "Egipto"] },
        { q: "¿Qué invento es más moderno?", options: ["internet", "la rueda", "la escritura", "el fuego"] },
        { q: "Ordena las edades: ¿cuál fue primero?", options: ["la Prehistoria", "la Edad Media", "la Edad Moderna", "la Edad Contemporánea"] }
      ]
    }
  ]
});
