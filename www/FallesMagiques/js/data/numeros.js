/* Racó 5: números, colors, dies i mesos, les hores i el temps. */
GAME.addSubject({
  id: "numeros",
  name: "Números i calendari",
  land: "La Nit del Foc",
  icon: "🎆",
  color: "#fb8c00",
  intro: "¡El castillo de fuegos artificiales de la Nit del Foc va por números y colores! El Ninot los ha desordenado. Ordénalos para que empiece.",
  ending: "El cel s’omple de colors: roig, verd, blau i groc! La gent crida: «Visca la Nit del Foc i visca {alba}!»",
  levels: [
    {
      title: "Els números",
      questions: [
        { i: "¿Qué número es?", q: "huit", options: ["8", "6", "18", "80"] },
        { i: "¿Qué número es?", q: "dotze", options: ["12", "2", "20", "11"] },
        { i: "¿Qué número es?", q: "quinze", options: ["15", "5", "50", "14"] },
        { i: "¿Qué número es?", q: "vint", options: ["20", "2", "12", "30"] },
        { i: "¿Qué número es?", q: "cinquanta", options: ["50", "5", "15", "40"] },
        { i: "¿Cómo se escribe en valenciano?", q: "7", options: ["set", "sis", "siete", "sèt"] },
        { i: "¿Cómo se escribe en valenciano?", q: "4", options: ["quatre", "cuatre", "quatro", "catre"] },
        { i: "¿Cómo se escribe en valenciano?", q: "100", options: ["cent", "cien", "cento", "sent"] },
        { i: "¿Cuántos hay?", q: "Quantes taronges hi ha?", pic: "🍊🍊🍊🍊🍊🍊", options: ["sis", "cinc", "set", "quatre"] },
        { i: "Calcula", q: "Tres més dos són…", options: ["cinc", "sis", "quatre", "u"] }
      ]
    },
    {
      title: "Els colors",
      questions: [
        { i: "¿De qué color es?", q: "De quin color és?", pic: "🍅", options: ["roig", "verd", "groc", "blau"] },
        { i: "¿De qué color es?", q: "De quin color és?", pic: "🐸", options: ["verd", "roig", "morat", "blanc"] },
        { i: "¿De qué color es?", q: "De quin color és?", pic: "🍋", options: ["groc", "taronja", "verd", "rosa"] },
        { i: "¿De qué color es?", q: "De quin color és?", pic: "🐳", options: ["blau", "gris", "verd", "negre"] },
        { i: "¿De qué color es?", q: "De quin color és?", pic: "🍇", options: ["morat", "roig", "blau", "marró"] },
        { i: "¿De qué color es?", q: "De quin color és?", pic: "⛄", options: ["blanc", "negre", "gris", "groc"] },
        { i: "¿De qué color es?", q: "De quin color és?", pic: "🍫", options: ["marró", "negre", "roig", "taronja"] },
        { i: "¿Cómo se dice en valenciano?", q: "negro", qes: true, options: ["negre", "negro", "nègre", "negra"] },
        { i: "¿Cómo se dice en valenciano?", q: "amarillo", qes: true, options: ["groc", "amarill", "daurat", "taronja"] },
        { i: "¿Cómo se dice en valenciano?", q: "rojo", qes: true, options: ["roig", "rojo", "rosa", "rotj"] }
      ]
    },
    {
      title: "Dies i mesos",
      questions: [
        { i: "¿Qué día va después?", q: "dilluns, dimarts, ___", options: ["dimecres", "dijous", "diumenge", "divendres"] },
        { i: "¿Qué día va después?", q: "dijous, divendres, ___", options: ["dissabte", "diumenge", "dilluns", "dimecres"] },
        { i: "¿Cómo se dice en valenciano?", q: "domingo", qes: true, options: ["diumenge", "dissabte", "dilluns", "domingo"] },
        { i: "¿Cómo se dice en valenciano?", q: "sábado", qes: true, options: ["dissabte", "diumenge", "dimarts", "sàbat"] },
        { i: "¿En qué mes son las Fallas?", q: "Les Falles són al mes de…", options: ["març", "maig", "juny", "desembre"] },
        { i: "¿Qué mes va después?", q: "gener, febrer, ___", options: ["març", "abril", "maig", "desembre"] },
        { i: "¿Cómo se dice en valenciano?", q: "septiembre", qes: true, options: ["setembre", "septembre", "setiembre", "octubre"] },
        { i: "¿Cómo se dice en valenciano?", q: "enero", qes: true, options: ["gener", "enero", "giner", "febrer"] },
        { i: "¿Cuántos días tiene?", q: "Quants dies té una setmana?", options: ["set", "cinc", "deu", "trenta"] },
        { i: "¿Qué estación es?", q: "Quan fa molta calor i anem a la platja és…", options: ["l’estiu", "l’hivern", "la tardor", "la primavera"] }
      ]
    },
    {
      title: "Les hores i el temps",
      questions: [
        { i: "¿Qué hora es?", q: "Quina hora és?", pic: "🕒", options: ["Són les tres.", "És la una.", "Són les dotze.", "Són les sis."] },
        { i: "¿Qué hora es?", q: "Quina hora és?", pic: "🕐", options: ["És la una.", "Són les dues.", "Són les onze.", "Són les deu."] },
        { i: "¿Qué hora es?", q: "Quina hora és?", pic: "🕡", options: ["Són les sis i mitja.", "Són les sis.", "Són les dotze i mitja.", "Són les set."] },
        { i: "¿Qué tiempo hace?", q: "Quin temps fa?", pic: "☀️", options: ["Fa sol.", "Plou.", "Neva.", "Fa vent."] },
        { i: "¿Qué tiempo hace?", q: "Quin temps fa?", pic: "🌧️", options: ["Plou.", "Fa sol.", "Neva.", "Fa calor."] },
        { i: "¿Qué tiempo hace?", q: "Quin temps fa?", pic: "❄️", options: ["Neva.", "Plou.", "Fa sol.", "Fa calor."] },
        { i: "¿Qué tiempo hace?", q: "Quin temps fa?", pic: "🌬️", options: ["Fa vent.", "Fa sol.", "Neva.", "Plou."] },
        { i: "¿Qué significa?", q: "Fa fred.", oes: true, options: ["Hace frío.", "Hace calor.", "Hace sol.", "Hace viento."] },
        { i: "¿Cómo se dice en valenciano?", q: "por la mañana", qes: true, options: ["de matí", "de vesprada", "de nit", "a migdia"] },
        { i: "¿Cómo se dice en valenciano?", q: "por la tarde", qes: true, options: ["de vesprada", "de matí", "de nit", "de dia"] }
      ]
    }
  ]
});
