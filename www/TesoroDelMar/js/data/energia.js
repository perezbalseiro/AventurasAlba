/* Rincón 5: energía y máquinas. La energía, luz y sonido, máquinas simples, imanes y fuerzas. */
GAME.addSubject({
  id: "energia",
  name: "Energía y máquinas",
  land: "El Muelle de las Máquinas",
  icon: "⚓",
  color: "#1e88e5",
  intro: "En el muelle, las grúas, las poleas y los barcos se han parado. ¡El Pirata Plasticón ha atascado las máquinas! Ponlas en marcha.",
  ending: "Las grúas suben, los barcos zarpan y el molino de viento gira. El capitán del puerto toca la bocina: «¡Bien hecho, {alba}!»",
  levels: [
    {
      title: "La energía",
      questions: [
        { q: "La energía que nos llega del sol se llama…", pic: "☀️", options: ["energía solar", "energía eólica", "energía del agua", "energía del carbón"] },
        { q: "La energía que se obtiene del viento se llama…", pic: "🌬️", options: ["energía eólica", "energía solar", "energía nuclear", "energía química"] },
        { q: "Los molinos que producen electricidad con el viento son…", options: ["aerogeneradores", "placas solares", "pilas", "baterías"] },
        { q: "¿Qué fuente de energía no se acaba?", options: ["el sol", "el petróleo", "el carbón", "el gas"], tip: "El sol, el viento y el agua son energías renovables: no se acaban." },
        { q: "¿Qué fuente de energía SÍ se puede acabar?", options: ["el petróleo", "el sol", "el viento", "el agua de los ríos"] },
        { q: "Las placas solares transforman la luz del sol en…", options: ["electricidad", "agua", "viento", "madera"] },
        { q: "Los alimentos nos dan energía para…", options: ["movernos y crecer", "brillar en la oscuridad", "volar", "dormir menos"] },
        { q: "Una linterna funciona con…", pic: "🔦", options: ["pilas", "agua", "arena", "viento"] },
        { q: "Para ahorrar energía, al salir de una habitación hay que…", pic: "💡", options: ["apagar la luz", "abrir la nevera", "encender la tele", "dejar el grifo abierto"] },
        { q: "Los coches de gasolina contaminan el aire con…", pic: "🚗", options: ["humo", "flores", "agua limpia", "oxígeno"] }
      ]
    },
    {
      title: "Luz y sonido",
      questions: [
        { q: "La luz viaja…", options: ["en línea recta", "en zigzag", "en círculos", "hacia atrás"] },
        { q: "Cuando un objeto opaco tapa la luz, se forma…", options: ["una sombra", "un arcoíris", "un eco", "un espejo"] },
        { q: "Los colores del arcoíris aparecen cuando la luz del sol atraviesa…", pic: "🌈", options: ["gotas de agua", "piedras", "la arena", "las nubes negras"] },
        { q: "Un espejo…", pic: "🪞", options: ["refleja la luz", "absorbe toda la luz", "hace ruido", "da calor"] },
        { q: "¿Qué objeto da luz propia?", options: ["una bombilla encendida", "un espejo", "la luna", "un libro"], tip: "La luna no tiene luz propia: refleja la luz del sol." },
        { q: "El sonido se produce cuando algo…", options: ["vibra", "se enfría", "se moja", "brilla"] },
        { q: "Cuando gritas en una montaña y el sonido vuelve, es el…", options: ["eco", "trueno", "viento", "silencio"] },
        { q: "Un sonido fuerte, como una mascletà, puede dañar…", options: ["los oídos", "los ojos", "los dientes", "el pelo"] },
        { q: "El sonido de un silbato es…", options: ["agudo", "grave", "mudo", "oscuro"] },
        { q: "El sonido de un tambor grande es…", pic: "🥁", options: ["grave", "agudo", "transparente", "luminoso"] }
      ]
    },
    {
      title: "Máquinas simples",
      questions: [
        { q: "Una máquina sirve para…", options: ["hacer el trabajo más fácil", "hacer los deberes sola", "gastar energía sin más", "hacer ruido"] },
        { q: "El balancín del parque es un ejemplo de…", options: ["palanca", "polea", "rueda", "plano inclinado"] },
        { q: "Una rampa para subir cosas es un…", options: ["plano inclinado", "imán", "tornillo", "engranaje"] },
        { q: "Para subir un cubo de agua de un pozo se usa una…", options: ["polea", "palanca", "tijera", "rueda dentada"] },
        { q: "Las tijeras son dos…", pic: "✂️", options: ["palancas", "poleas", "rampas", "ruedas"] },
        { q: "¿Qué máquina simple tiene una bicicleta?", pic: "🚲", options: ["ruedas", "una polea de pozo", "un plano inclinado", "un imán"] },
        { q: "Las ruedas dentadas que encajan entre sí se llaman…", options: ["engranajes", "palancas", "rampas", "cuñas"] },
        { q: "¿Qué es una máquina compleja?", options: ["un ordenador", "una rampa", "un balancín", "un cuchillo"] },
        { q: "Un abrebotellas es una…", options: ["palanca", "polea", "rueda", "rampa"] },
        { q: "Cuando usamos máquinas hay que tener cuidado y…", options: ["seguir las normas de seguridad", "tocarlas mojados", "meter los dedos", "jugar con los enchufes"] }
      ]
    },
    {
      title: "Imanes y fuerzas",
      questions: [
        { q: "Un imán atrae objetos de…", pic: "🧲", options: ["hierro", "madera", "plástico", "papel"] },
        { q: "Los dos extremos de un imán se llaman…", options: ["polos", "puntas", "esquinas", "lados"] },
        { q: "Dos polos iguales de dos imanes…", options: ["se repelen", "se atraen", "se pegan", "se rompen"] },
        { q: "La brújula funciona gracias a un…", pic: "🧭", options: ["imán", "motor", "espejo", "muelle"] },
        { q: "Cuando empujamos o tiramos de algo aplicamos una…", options: ["fuerza", "luz", "sombra", "temperatura"] },
        { q: "Las cosas caen al suelo por la fuerza de la…", options: ["gravedad", "luz", "electricidad", "música"] },
        { q: "Si empujas una pelota, esta…", pic: "⚽", options: ["se mueve", "se queda quieta", "se hace más grande", "desaparece"] },
        { q: "Si aprietas una plastilina con la mano, cambia de…", options: ["forma", "color", "olor", "sabor"] },
        { q: "Para frenar, la bicicleta usa la fuerza de…", options: ["rozamiento", "imán", "luz", "sonido"] },
        { q: "¿Qué objeto atrae un imán?", options: ["un clip", "una goma", "un lápiz de madera", "una hoja"] }
      ]
    }
  ]
});
