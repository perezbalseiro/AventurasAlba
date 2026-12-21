/* Prueba 4: el verbo. Reconocer verbos, infinitivo y conjugaciones, pasado, presente y futuro, persona y número. */
GAME.addSubject({
  id: "verbos",
  name: "Los verbos",
  land: "El Campo de los Verbos",
  icon: "⚽",
  color: "#43a047",
  intro: "En el campo de fútbol, los verbos son los jugadores que se mueven. ¡El Duende Tachón los ha cambiado de tiempo! Ayúdalos a marcar gol.",
  ending: "¡Gooool! Los verbos juegan cada uno en su tiempo: ayer, hoy y mañana. La grada grita: «¡{alba}, {alba}!»",
  levels: [
    {
      title: "¿Cuál es el verbo?",
      questions: [
        { q: "Las palabras que dicen lo que hacemos son…", options: ["verbos", "sustantivos", "adjetivos", "artículos"] },
        { i: "¿Qué palabra es un verbo?", q: "Elige la acción.", options: ["nadar", "piscina", "azul", "agua"] },
        { i: "¿Qué palabra es un verbo?", q: "Elige la acción.", options: ["escribe", "lápiz", "cuaderno", "bonito"] },
        { i: "Busca el verbo", q: "Alba corre por el parque.", options: ["corre", "Alba", "parque", "por"] },
        { i: "Busca el verbo", q: "Los pájaros cantan.", options: ["cantan", "pájaros", "los", "ninguna"] },
        { i: "Busca el verbo", q: "Mi abuela cocina paella.", options: ["cocina", "abuela", "paella", "mi"] },
        { i: "Busca el verbo", q: "Mañana iremos a la playa.", options: ["iremos", "mañana", "playa", "la"] },
        { i: "Completa con un verbo", q: "El perro ___ en el jardín.", pic: "🐕", options: ["juega", "verde", "pelota", "contento"] },
        { i: "Completa con un verbo", q: "Yo ___ un cuento.", pic: "📖", options: ["leo", "libro", "largo", "muy"] },
        { i: "Completa con un verbo", q: "Los peces ___ en el mar.", pic: "🐟", options: ["nadan", "azules", "agua", "olas"] }
      ]
    },
    {
      title: "Infinitivo: -ar, -er, -ir",
      questions: [
        { q: "El nombre del verbo, como «cantar» o «comer», se llama…", options: ["infinitivo", "sustantivo", "plural", "pasado"] },
        { i: "¿Cuál es el infinitivo?", q: "salta", options: ["saltar", "saltando", "saltó", "salto"] },
        { i: "¿Cuál es el infinitivo?", q: "bebemos", options: ["beber", "bebida", "bebió", "bebiendo"] },
        { i: "¿Cuál es el infinitivo?", q: "escribí", options: ["escribir", "escribe", "escritor", "escrito"] },
        { i: "¿Cuál es el infinitivo?", q: "duermen", options: ["dormir", "duerme", "dormido", "sueño"] },
        { q: "Los verbos terminados en -ar son de la…", options: ["primera conjugación", "segunda conjugación", "tercera conjugación", "cuarta conjugación"] },
        { q: "Los verbos terminados en -er son de la…", options: ["segunda conjugación", "primera conjugación", "tercera conjugación", "cuarta conjugación"] },
        { q: "Los verbos terminados en -ir son de la…", options: ["tercera conjugación", "primera conjugación", "segunda conjugación", "cuarta conjugación"] },
        { q: "¿Qué verbo es de la primera conjugación?", options: ["pintar", "correr", "vivir", "leer"] },
        { q: "¿Qué verbo es de la tercera conjugación?", options: ["abrir", "jugar", "comer", "mirar"] }
      ]
    },
    {
      title: "Pasado, presente y futuro",
      questions: [
        { i: "¿Cuándo pasa?", q: "Ayer comí macarrones.", options: ["pasado", "presente", "futuro"] },
        { i: "¿Cuándo pasa?", q: "Ahora estudio inglés.", options: ["presente", "pasado", "futuro"] },
        { i: "¿Cuándo pasa?", q: "Mañana visitaré a mi tía.", options: ["futuro", "pasado", "presente"] },
        { i: "¿Cuándo pasa?", q: "El verano pasado fuimos a la playa.", options: ["pasado", "presente", "futuro"] },
        { i: "¿Cuándo pasa?", q: "El gato Alberto duerme en el sofá.", options: ["presente", "pasado", "futuro"] },
        { i: "Completa en pasado", q: "Ayer Alba ___ al parque.", options: ["fue", "va", "irá", "ir"] },
        { i: "Completa en futuro", q: "El sábado ___ una tarta.", options: ["haremos", "hicimos", "hacemos", "hacer"] },
        { i: "Completa en presente", q: "Ahora mi hermano ___ la tele.", options: ["ve", "vio", "verá", "ver"] },
        { i: "Pon el verbo en pasado", q: "Yo canto.", options: ["Yo canté.", "Yo cantaré.", "Yo cantar.", "Yo cantando."] },
        { i: "Pon el verbo en futuro", q: "Nosotros jugamos.", options: ["Nosotros jugaremos.", "Nosotros jugamos ayer.", "Nosotros jugaron.", "Nosotros jugar."] }
      ]
    },
    {
      title: "Persona y número",
      questions: [
        { i: "Completa", q: "Yo ___ (saltar).", options: ["salto", "salta", "saltamos", "saltan"] },
        { i: "Completa", q: "Tú ___ (comer) fruta.", options: ["comes", "como", "comen", "comemos"] },
        { i: "Completa", q: "Ella ___ (vivir) en Valencia.", options: ["vive", "vivo", "viven", "vives"] },
        { i: "Completa", q: "Nosotros ___ (bailar).", options: ["bailamos", "bailan", "bailo", "bailáis"] },
        { i: "Completa", q: "Vosotros ___ (leer) mucho.", options: ["leéis", "leemos", "leen", "lee"] },
        { i: "Completa", q: "Ellos ___ (escribir) cartas.", options: ["escriben", "escribe", "escribimos", "escribo"] },
        { i: "¿Qué persona es?", q: "cantamos", options: ["nosotros", "yo", "ellos", "tú"] },
        { i: "¿Qué persona es?", q: "corres", options: ["tú", "yo", "él", "vosotros"] },
        { i: "¿Qué persona es?", q: "juegan", options: ["ellos", "nosotros", "tú", "yo"] },
        { i: "¿Está en singular o en plural?", q: "Los niños ríen.", options: ["plural", "singular"] }
      ]
    }
  ]
});
