/* Lugar 1: orientación. Puntos cardinales, planos y mapas, leyenda y símbolos, orientarse. */
GAME.addSubject({
  id: "orientacion",
  name: "Orientación y mapas",
  land: "El Mirador de la Brújula",
  icon: "🧭",
  color: "#e53935",
  intro: "Desde el mirador se ve toda la montaña. Rumbo está mareado: ¡ayúdale a encontrar el norte y a leer el mapa!",
  ending: "Rumbo deja de dar vueltas y su aguja señala el norte. «¡Ya sé dónde estamos! Gracias, {alba}.» Y en el suelo brilla la primera pieza del mapa.",
  levels: [
    {
      title: "Los puntos cardinales",
      questions: [
        { q: "¿Cuántos puntos cardinales hay?", options: ["4", "2", "3", "8"] },
        { q: "Los puntos cardinales son norte, sur, este y…", options: ["oeste", "arriba", "centro", "izquierda"] },
        { q: "El sol sale por el…", pic: "🌅", options: ["este", "oeste", "norte", "sur"] },
        { q: "El sol se pone por el…", options: ["oeste", "este", "norte", "sur"] },
        { q: "Lo contrario del norte es el…", options: ["sur", "este", "oeste", "centro"] },
        { q: "Lo contrario del este es el…", options: ["oeste", "sur", "norte", "arriba"] },
        { q: "El instrumento que señala el norte es la…", pic: "🧭", options: ["brújula", "regla", "lupa", "balanza"] },
        { q: "Si miras al norte, a tu derecha está el…", options: ["este", "oeste", "sur", "norte"] },
        { q: "Si miras al norte, a tu espalda está el…", options: ["sur", "este", "oeste", "norte"] },
        { q: "En la mayoría de los mapas, el norte está…", options: ["arriba", "abajo", "a la izquierda", "a la derecha"] }
      ]
    },
    {
      title: "Planos y mapas",
      questions: [
        { q: "Un dibujo de un lugar visto desde arriba es un…", options: ["plano", "retrato", "cuento", "paisaje pintado"] },
        { q: "Para ver tu clase desde arriba usarías un…", options: ["plano de la clase", "mapa del mundo", "globo terráqueo", "calendario"] },
        { q: "Para ver toda España usarías un…", options: ["mapa", "plano de tu casa", "plano de tu clase", "reloj"] },
        { q: "La Tierra representada como una bola es un…", pic: "🌍", options: ["globo terráqueo", "plano", "mapa del tiempo", "dibujo de la calle"] },
        { q: "Un mapa que muestra montañas, ríos y llanuras es un mapa…", options: ["físico", "político", "del tiempo", "del tesoro"] },
        { q: "Un mapa que muestra países, provincias y ciudades es un mapa…", options: ["político", "físico", "del tiempo", "de carreteras"] },
        { q: "Un plano de la ciudad sirve para…", options: ["encontrar calles", "medir la temperatura", "saber la hora", "ver los planetas"] },
        { q: "En un mapa, la escala sirve para saber…", options: ["las distancias reales", "los colores", "la hora", "el tiempo que hará"] },
        { q: "Los mapas de hoy se hacen con ayuda de…", pic: "🛰️", options: ["satélites", "cometas", "pájaros", "barcos de vela"] },
        { q: "El GPS de un móvil sirve para…", options: ["saber dónde estamos", "hacer fotos", "llamar por teléfono", "escuchar música"] }
      ]
    },
    {
      title: "La leyenda y los símbolos",
      questions: [
        { q: "La parte del mapa que explica qué significa cada símbolo es la…", options: ["leyenda", "escala", "rosa de los vientos", "portada"] },
        { q: "En los mapas físicos, el color azul suele indicar…", options: ["agua", "montañas", "ciudades", "desiertos"] },
        { q: "En los mapas físicos, el color marrón suele indicar…", options: ["montañas", "mar", "ríos", "lagos"] },
        { q: "En los mapas físicos, el color verde suele indicar…", options: ["llanuras", "mar", "montañas altas", "nieve"] },
        { q: "Una línea azul en un mapa suele ser…", options: ["un río", "una carretera", "una frontera", "un tren"] },
        { q: "El dibujo que señala los puntos cardinales en un mapa es la…", options: ["rosa de los vientos", "leyenda", "escala", "brújula de bolsillo"] },
        { q: "En un plano, una cruz roja suele indicar…", pic: "🏥", options: ["un hospital", "un colegio", "una piscina", "un parque"] },
        { q: "En un plano, una «P» azul suele indicar…", pic: "🅿️", options: ["un aparcamiento", "una piscina", "un parque", "una panadería"] },
        { q: "En un mapa de montaña, un dibujo de tienda de campaña indica…", pic: "⛺", options: ["un campamento", "un hospital", "un colegio", "una tienda de ropa"] },
        { q: "Los símbolos de un mapa sirven para…", options: ["entenderlo sin tanto texto", "decorarlo", "que pese más", "nada"] }
      ]
    },
    {
      title: "Orientarse en el plano",
      questions: [
        { q: "Si el parque está al norte del colegio, el colegio está al… del parque.", options: ["sur", "norte", "este", "oeste"] },
        { q: "Si vas hacia donde sale el sol, vas hacia el…", options: ["este", "oeste", "norte", "sur"] },
        { q: "Si la estrella polar brilla por la noche, nos indica el…", pic: "⭐", options: ["norte", "sur", "este", "oeste"] },
        { q: "El musgo suele crecer en la cara de los árboles que da al…", options: ["norte", "sur", "este", "oeste"], tip: "En nuestro hemisferio, la cara norte recibe menos sol y está más húmeda." },
        { q: "Para orientarte en un lugar que no conoces, lo mejor es…", options: ["usar un mapa", "cerrar los ojos", "correr", "dar vueltas"] },
        { q: "Si giras a la derecha mirando al sur, ahora miras al…", options: ["oeste", "este", "norte", "sur"] },
        { q: "Los puntos que están entre norte y este se llaman…", options: ["noreste", "suroeste", "noroeste", "sureste"] },
        { q: "Valencia está en el… de España.", options: ["este", "oeste", "norte", "centro"] },
        { q: "El mar Mediterráneo está al… de la Comunitat Valenciana.", options: ["este", "oeste", "norte", "sur"] },
        { q: "Si te pierdes en la montaña, lo primero es…", options: ["quedarte quieta y pedir ayuda", "separarte del grupo", "esconderte", "bajar corriendo por las rocas"] }
      ]
    }
  ]
});
