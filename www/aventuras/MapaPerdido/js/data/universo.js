/* Lugar 3: la Tierra y el universo. El sistema solar, el día y la noche, las estaciones, el tiempo atmosférico. */
GAME.addSubject({
  id: "universo",
  name: "La Tierra y el universo",
  land: "La Cima de las Estrellas",
  icon: "🔭",
  color: "#3949ab",
  intro: "En la cima hay un viejo observatorio. Tiquitaca ha escondido allí otra pieza, junto al telescopio. ¡Demuestra lo que sabes del cielo!",
  ending: "Por el telescopio se ven la Luna y los planetas… y, enganchada en él, ¡otra pieza del mapa! «¡Eres de otro planeta, {alba}!», ríe Rumbo.",
  levels: [
    {
      title: "El sistema solar",
      questions: [
        { q: "La estrella más cercana a la Tierra es…", pic: "☀️", options: ["el Sol", "la Luna", "Marte", "la Estrella Polar"] },
        { q: "La Tierra es un…", pic: "🌍", options: ["planeta", "satélite", "estrella", "cometa"] },
        { q: "La Luna es el… de la Tierra.", pic: "🌙", options: ["satélite", "planeta", "sol", "cometa"] },
        { q: "¿Cuántos planetas tiene el sistema solar?", options: ["8", "9", "6", "12"] },
        { q: "El planeta más grande del sistema solar es…", options: ["Júpiter", "la Tierra", "Mercurio", "Marte"] },
        { q: "El planeta rojo es…", options: ["Marte", "Venus", "Saturno", "Neptuno"] },
        { q: "El planeta con unos anillos muy famosos es…", pic: "🪐", options: ["Saturno", "Marte", "la Tierra", "Mercurio"] },
        { q: "El planeta más cercano al Sol es…", options: ["Mercurio", "Neptuno", "la Tierra", "Júpiter"] },
        { q: "La Tierra da vueltas alrededor del…", options: ["Sol", "la Luna", "Marte", "nada"] },
        { q: "Las personas que viajan al espacio se llaman…", pic: "🧑‍🚀", options: ["astronautas", "marineros", "pilotos de coche", "astrólogos"] }
      ]
    },
    {
      title: "El día y la noche",
      questions: [
        { q: "La Tierra gira sobre sí misma. A ese movimiento se le llama…", options: ["rotación", "traslación", "salto", "eclipse"] },
        { q: "El movimiento de rotación produce…", options: ["el día y la noche", "las estaciones", "las mareas solo", "los terremotos"] },
        { q: "¿Cuánto tarda la Tierra en dar una vuelta sobre sí misma?", options: ["un día", "un año", "una semana", "un mes"] },
        { q: "La Tierra da vueltas alrededor del Sol. A ese movimiento se le llama…", options: ["traslación", "rotación", "giro", "eclipse"] },
        { q: "¿Cuánto tarda la Tierra en dar una vuelta alrededor del Sol?", options: ["un año", "un día", "un mes", "una hora"] },
        { q: "Cuando en España es de día, en el otro lado de la Tierra es…", options: ["de noche", "también de día", "siempre mediodía", "verano"] },
        { q: "La Luna tarda en dar una vuelta a la Tierra más o menos…", options: ["un mes", "un día", "un año", "una hora"] },
        { q: "Cuando la Luna se ve entera y redonda, es luna…", pic: "🌕", options: ["llena", "nueva", "creciente", "menguante"] },
        { q: "Cuando no vemos la Luna en el cielo, es luna…", options: ["nueva", "llena", "creciente", "gigante"] },
        { q: "Las fases de la Luna son: nueva, creciente, llena y…", options: ["menguante", "brillante", "pequeña", "oscura"] }
      ]
    },
    {
      title: "Las estaciones",
      questions: [
        { q: "¿Cuántas estaciones tiene el año?", options: ["4", "2", "12", "6"] },
        { q: "Las estaciones son primavera, verano, otoño e…", options: ["invierno", "infancia", "inverso", "ingreso"] },
        { q: "La estación en la que más calor hace es el…", pic: "🏖️", options: ["verano", "invierno", "otoño", "primavera"] },
        { q: "La estación en la que se caen las hojas de muchos árboles es el…", pic: "🍂", options: ["otoño", "verano", "invierno", "primavera"] },
        { q: "La estación en la que florecen muchas plantas es la…", pic: "🌸", options: ["primavera", "otoño", "invierno", "verano"] },
        { q: "La estación más fría es el…", pic: "⛄", options: ["invierno", "verano", "otoño", "primavera"] },
        { q: "Las Fallas, en marzo, llegan justo antes de la…", options: ["primavera", "Navidad", "vuelta al cole", "Nochevieja"] },
        { q: "El cumpleaños de Alba, el 22 de septiembre, es casi al empezar el…", options: ["otoño", "verano", "invierno", "carnaval"] },
        { q: "La Navidad, en diciembre, es en…", pic: "🎄", options: ["invierno", "verano", "primavera", "otoño"] },
        { q: "Las estaciones se producen por el movimiento de…", options: ["traslación", "rotación", "la Luna", "las nubes"] }
      ]
    },
    {
      title: "El tiempo atmosférico",
      questions: [
        { q: "El instrumento que mide la temperatura es el…", pic: "🌡️", options: ["termómetro", "pluviómetro", "reloj", "metro"] },
        { q: "El pluviómetro mide…", options: ["la lluvia que cae", "el calor", "el viento", "la altura"] },
        { q: "La veleta indica…", options: ["de dónde viene el viento", "la temperatura", "la lluvia", "la hora"] },
        { q: "Las personas que estudian el tiempo atmosférico son los…", options: ["meteorólogos", "geólogos", "astronautas", "médicos"] },
        { q: "El tiempo atmosférico es…", options: ["el estado del aire en un momento", "la hora del reloj", "los años que tienes", "el clima de siempre"] },
        { q: "Si en el mapa del tiempo sale un sol, mañana…", pic: "☀️", options: ["hará sol", "lloverá", "nevará", "habrá tormenta"] },
        { q: "Cuando hay rayos y truenos hay…", pic: "⛈️", options: ["tormenta", "niebla", "sol", "arcoíris"] },
        { q: "Las nubes muy bajas que no dejan ver bien son…", pic: "🌫️", options: ["niebla", "nieve", "granizo", "arena"] },
        { q: "El agua que cae congelada en bolitas es…", options: ["granizo", "lluvia", "rocío", "niebla"] },
        { q: "El clima de la costa valenciana es…", options: ["mediterráneo, con veranos calurosos", "polar, con hielo todo el año", "de selva, con lluvia diaria", "de desierto, sin lluvia nunca"] }
      ]
    }
  ]
});
