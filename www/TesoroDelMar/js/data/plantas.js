/* Rincón 2: las plantas. Partes, nutrición, flores, frutos y semillas, tipos de plantas. */
GAME.addSubject({
  id: "plantas",
  name: "Las plantas",
  land: "El Jardín de las Dunas",
  icon: "🌱",
  color: "#43a047",
  intro: "En las dunas crecen plantas que sujetan la arena. ¡Sin ellas la playa se iría volando! Demuestra lo que sabes de las plantas.",
  ending: "Las plantas de las dunas vuelven a crecer verdes y fuertes. Una flor de arena se abre a tu paso: «¡Qué bien nos cuidas, {alba}!»",
  levels: [
    {
      title: "Las partes de la planta",
      questions: [
        { q: "La parte de la planta que está bajo tierra es…", options: ["la raíz", "el tallo", "la hoja", "la flor"] },
        { q: "La raíz sirve para…", options: ["sujetar la planta y absorber agua", "hacer flores", "dar sombra", "respirar por la noche"] },
        { q: "El tallo sirve para…", options: ["sostener la planta y llevar la savia", "absorber la luz del sol", "hacer semillas", "atraer abejas"] },
        { q: "El tronco de un árbol es un tipo de…", pic: "🌳", options: ["tallo", "raíz", "hoja", "fruto"] },
        { q: "¿De qué color son casi todas las hojas?", options: ["verde", "azul", "negro", "morado"] },
        { q: "Las hojas son verdes por la…", options: ["clorofila", "savia", "raíz", "arena"] },
        { q: "¿Qué parte de la planta se convierte en fruto?", options: ["la flor", "la raíz", "el tallo", "la hoja"] },
        { q: "La zanahoria que comemos es…", pic: "🥕", options: ["la raíz", "el tallo", "la hoja", "la flor"] },
        { q: "La lechuga que comemos son…", pic: "🥬", options: ["las hojas", "las raíces", "los frutos", "las semillas"] },
        { q: "El líquido que circula por dentro de la planta se llama…", options: ["savia", "sangre", "néctar", "zumo"] }
      ]
    },
    {
      title: "Cómo se alimentan",
      questions: [
        { q: "Las plantas fabrican su alimento gracias a la luz del…", options: ["sol", "la luna", "las farolas", "fuego"] },
        { q: "El proceso con el que las plantas fabrican su alimento se llama…", options: ["fotosíntesis", "digestión", "respiración", "germinación"] },
        { q: "¿Qué necesitan las plantas para vivir?", options: ["agua, luz y aire", "solo agua", "solo tierra", "chocolate"] },
        { q: "Las plantas toman el agua del suelo con…", options: ["las raíces", "las flores", "las hojas", "los frutos"] },
        { q: "En la fotosíntesis, las plantas expulsan un gas que necesitamos para respirar:", options: ["oxígeno", "humo", "vapor", "dióxido de carbono"] },
        { q: "¿Qué parte de la planta hace la fotosíntesis?", options: ["las hojas", "las raíces", "las semillas", "las flores"] },
        { q: "Si una planta no tiene luz, se…", options: ["pone amarilla y se muere", "pone más verde", "hace más grande", "convierte en flor"] },
        { q: "Las plantas son seres vivos porque…", options: ["nacen, crecen, se reproducen y mueren", "son verdes", "están quietas", "no hablan"] },
        { q: "Las plantas, ¿fabrican su propio alimento?", options: ["sí", "no", "solo en verano", "solo por la noche"] },
        { q: "¿Qué ser vivo NO es una planta?", options: ["la seta", "el pino", "el rosal", "el cactus"], tip: "Las setas son hongos: no tienen clorofila ni hacen la fotosíntesis." }
      ]
    },
    {
      title: "Flores, frutos y semillas",
      questions: [
        { q: "Las partes de colores de la flor se llaman…", pic: "🌸", options: ["pétalos", "raíces", "espinas", "semillas"] },
        { q: "Dentro del fruto están las…", options: ["semillas", "raíces", "hojas", "flores"] },
        { q: "Cuando una semilla empieza a crecer decimos que…", options: ["germina", "florece", "se seca", "madura"] },
        { q: "Las abejas llevan de flor en flor el…", pic: "🐝", options: ["polen", "agua", "rocío", "barro"] },
        { q: "¿Qué es un fruto?", options: ["la naranja", "la zanahoria", "la lechuga", "la patata"] },
        { q: "El hueso del melocotón es…", pic: "🍑", options: ["una semilla", "una raíz", "una hoja", "una flor"] },
        { q: "Para que una semilla germine necesita…", options: ["agua y calor", "frío y oscuridad", "sal", "plástico"] },
        { q: "El diente de león reparte sus semillas con ayuda del…", options: ["viento", "fuego", "hielo", "sol"] },
        { q: "Las pipas de girasol son…", pic: "🌻", options: ["semillas", "pétalos", "raíces", "hojas"] },
        { q: "Las plantas que no tienen flores, como los helechos, se reproducen por…", options: ["esporas", "huevos", "frutos", "bulbos de colores"] }
      ]
    },
    {
      title: "Tipos de plantas",
      questions: [
        { q: "Las plantas con un tronco alto y duro son…", options: ["árboles", "hierbas", "arbustos", "musgos"] },
        { q: "Las plantas con tallos leñosos que se ramifican desde el suelo son…", options: ["arbustos", "árboles", "hierbas", "algas"] },
        { q: "Las plantas con tallo blando, verde y flexible son…", options: ["hierbas", "árboles", "arbustos", "palmeras"] },
        { q: "Los árboles que no pierden las hojas en otoño son de hoja…", options: ["perenne", "caduca", "seca", "plana"] },
        { q: "Los árboles que pierden las hojas en otoño son de hoja…", options: ["caduca", "perenne", "verde", "dura"] },
        { q: "El pino es un árbol de hoja…", pic: "🌲", options: ["perenne", "caduca", "redonda", "blanda"] },
        { q: "¿Qué planta vive en el desierto y guarda agua?", pic: "🌵", options: ["el cactus", "el nenúfar", "el helecho", "el musgo"] },
        { q: "¿Qué planta vive en el agua?", options: ["el nenúfar", "el cactus", "el pino", "el olivo"] },
        { q: "El naranjo, típico de la Comunitat Valenciana, es…", pic: "🍊", options: ["un árbol", "una hierba", "un musgo", "un helecho"] },
        { q: "El romero y el tomillo son…", options: ["plantas aromáticas", "árboles gigantes", "algas", "setas"] }
      ]
    }
  ]
});
