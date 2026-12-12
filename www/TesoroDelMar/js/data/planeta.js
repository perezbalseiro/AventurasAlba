/* Rincón 6: el planeta. Ecosistemas, cadenas alimentarias, el ciclo del agua, cuidar el planeta. */
GAME.addSubject({
  id: "planeta",
  name: "Ecosistemas y planeta",
  land: "El Arrecife del Planeta",
  icon: "🪸",
  color: "#00897b",
  intro: "El arrecife es la casa de cientos de seres vivos. ¡El Pirata Plasticón está aquí! Demuéstrale por qué hay que cuidar el planeta.",
  ending: "El Pirata Plasticón se quita el sombrero: «¡Lo siento, peces! Desde hoy, reciclaré». En el fondo del arrecife brilla el verdadero tesoro: un mar lleno de vida. ¡Gracias, {alba}!",
  levels: [
    {
      title: "Los ecosistemas",
      questions: [
        { q: "Un ecosistema está formado por los seres vivos y…", options: ["el lugar donde viven", "solo las plantas", "solo los animales", "las casas"] },
        { q: "¿Qué es un ecosistema acuático?", options: ["el mar", "el desierto", "el bosque", "la montaña"] },
        { q: "¿Qué es un ecosistema terrestre?", options: ["el bosque", "el río", "el lago", "el mar"] },
        { q: "La Albufera de Valencia es un ecosistema de…", options: ["agua dulce y aves", "nieve y osos polares", "arena y camellos", "selva y monos"] },
        { q: "¿Qué ser vivo vive en el desierto?", pic: "🐪", options: ["el camello", "el pingüino", "el delfín", "la rana"] },
        { q: "¿Qué ser vivo vive en el polo?", options: ["el oso polar", "el camello", "el loro", "la jirafa"] },
        { q: "La Posidonia es una planta que vive en…", options: ["el mar Mediterráneo", "el desierto", "las montañas", "los tejados"] },
        { q: "El lugar donde vive un animal se llama…", options: ["hábitat", "alimento", "esqueleto", "pétalo"] },
        { q: "Los seres vivos necesitan…", options: ["agua, alimento y aire", "solo juguetes", "solo luz", "solo arena"] },
        { q: "¿Qué NO es un ser vivo?", options: ["una roca", "un alga", "un cangrejo", "una seta"] }
      ]
    },
    {
      title: "Cadenas alimentarias",
      questions: [
        { q: "En una cadena alimentaria, los seres que fabrican su alimento son…", options: ["las plantas", "los leones", "los tiburones", "las personas"] },
        { q: "Pez pequeño → pez grande → ___", options: ["tiburón", "alga", "arena", "agua"] },
        { q: "Hierba → conejo → ___", options: ["zorro", "flor", "lechuga", "piedra"] },
        { q: "Alga → pez pequeño → ___", options: ["pez grande", "alga", "sol", "piedra"] },
        { q: "¿Qué va primero en una cadena alimentaria?", options: ["una planta", "un carnívoro", "un herbívoro", "un omnívoro"] },
        { q: "Si desaparecen todas las plantas, los herbívoros…", options: ["no tendrán comida", "estarán contentos", "comerán piedras", "no lo notarán"] },
        { q: "Los seres vivos que se alimentan de restos de otros seres vivos, como los hongos, son…", options: ["descomponedores", "productores", "pintores", "constructores"] },
        { q: "Las lombrices y los hongos ayudan a convertir las hojas caídas en…", options: ["tierra fértil", "plástico", "piedras", "agua salada"] },
        { q: "El conejo en la cadena alimentaria es…", pic: "🐇", options: ["herbívoro", "carnívoro", "productor", "descomponedor"] },
        { q: "La gaviota come peces. Es…", options: ["carnívora", "herbívora", "productora", "una planta"] }
      ]
    },
    {
      title: "El ciclo del agua",
      questions: [
        { q: "Con el calor del sol, el agua del mar se…", options: ["evapora", "congela", "convierte en sal", "esconde"] },
        { q: "El vapor de agua sube, se enfría y forma…", pic: "☁️", options: ["las nubes", "las olas", "los ríos", "la arena"] },
        { q: "Cuando el agua cae de las nubes decimos que…", pic: "🌧️", options: ["llueve", "hace sol", "hace viento", "amanece"] },
        { q: "Si hace mucho frío, en vez de lluvia cae…", pic: "❄️", options: ["nieve", "arena", "polvo", "calor"] },
        { q: "El agua de la lluvia va a los ríos y los ríos van a…", options: ["el mar", "las nubes", "el sol", "las montañas"] },
        { q: "El agua de los ríos es…", options: ["dulce", "salada", "de colores", "caliente siempre"] },
        { q: "El agua del mar es…", options: ["salada", "dulce", "azucarada", "gaseosa"] },
        { q: "El agua que se filtra y queda bajo tierra es agua…", options: ["subterránea", "de nubes", "salada", "de lluvia ácida"] },
        { q: "El ciclo del agua no se para nunca porque el agua…", options: ["siempre está cambiando de lugar y de estado", "se acaba", "se queda quieta", "desaparece"] },
        { q: "¿Qué parte del planeta tiene más agua?", options: ["los mares y océanos", "los ríos", "los lagos", "las nubes"] }
      ]
    },
    {
      title: "Cuidar el planeta",
      questions: [
        { q: "Para cuidar el mar, no debemos…", options: ["tirar plásticos", "nadar", "hacer castillos de arena", "mirar los peces"] },
        { q: "Para ahorrar agua, es mejor…", pic: "🚿", options: ["ducharse en vez de bañarse", "dejar el grifo abierto", "regar a mediodía", "lavar el coche cada día"] },
        { q: "Para ir al colegio contaminando menos, es mejor…", options: ["ir andando o en bici", "ir solo en coche", "ir en avión", "no ir nunca"] },
        { q: "Plantar árboles ayuda al planeta porque…", pic: "🌳", options: ["dan oxígeno y limpian el aire", "hacen ruido", "ensucian la calle", "dan calor"] },
        { q: "Las especies en peligro de extinción son las que…", options: ["pueden desaparecer", "son muy numerosas", "son nuevas", "viven en casa"] },
        { q: "¿Qué animal del Mediterráneo está en peligro por los plásticos?", pic: "🐢", options: ["la tortuga boba", "la paloma", "la hormiga", "el gato"] },
        { q: "En la naturaleza, las flores es mejor…", options: ["mirarlas sin arrancarlas", "arrancarlas todas", "pisarlas", "pintarlas"] },
        { q: "Un parque natural es un lugar…", options: ["protegido para cuidar la naturaleza", "para tirar basura", "lleno de fábricas", "sin plantas"] },
        { q: "Reutilizar un bote de cristal como lapicero ayuda a…", options: ["hacer menos basura", "gastar más", "romper cosas", "ensuciar"] },
        { q: "¿Quién debe cuidar el planeta?", options: ["todos nosotros", "solo los mayores", "solo los científicos", "nadie"] }
      ]
    }
  ]
});
