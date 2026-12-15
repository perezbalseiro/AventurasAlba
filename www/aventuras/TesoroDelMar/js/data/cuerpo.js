/* Rincón 3: el cuerpo humano. Los sentidos, huesos y músculos, aparatos de la nutrición, salud y alimentación. */
GAME.addSubject({
  id: "cuerpo",
  name: "El cuerpo humano",
  land: "La Caseta del Socorrista",
  icon: "🛟",
  color: "#fb8c00",
  intro: "El socorrista de la playa necesita una ayudante que sepa mucho del cuerpo humano. ¡Y el Pirata Plasticón le ha mezclado los apuntes!",
  ending: "El socorrista te da un silbato de honor: «Con lo que sabes del cuerpo, ¡ya puedes ser mi ayudante, {alba}!»",
  levels: [
    {
      title: "Los sentidos",
      questions: [
        { q: "¿Cuántos sentidos tenemos?", options: ["5", "3", "4", "7"] },
        { q: "¿Con qué órgano vemos?", pic: "👀", options: ["los ojos", "la nariz", "los oídos", "la piel"] },
        { q: "¿Con qué órgano oímos?", pic: "👂", options: ["los oídos", "los ojos", "la lengua", "la nariz"] },
        { q: "El sentido del gusto está en…", pic: "👅", options: ["la lengua", "la nariz", "las manos", "los ojos"] },
        { q: "El sentido del olfato está en…", pic: "👃", options: ["la nariz", "la boca", "las orejas", "la piel"] },
        { q: "Con el tacto, que está en la piel, notamos si algo está…", options: ["frío o caliente", "rojo o azul", "lejos o cerca", "dulce o salado"] },
        { q: "Para saber si el helado es dulce usamos el…", pic: "🍦", options: ["gusto", "oído", "olfato", "tacto"] },
        { q: "Para escuchar las olas del mar usamos el…", pic: "🌊", options: ["oído", "gusto", "olfato", "tacto"] },
        { q: "Para proteger los ojos del sol en la playa usamos…", pic: "🕶️", options: ["gafas de sol", "tapones", "guantes", "bufanda"] },
        { q: "Las personas ciegas leen con el tacto gracias al sistema…", options: ["braille", "morse", "solar", "digital"] }
      ]
    },
    {
      title: "Huesos y músculos",
      questions: [
        { q: "El conjunto de todos los huesos se llama…", pic: "🦴", options: ["esqueleto", "músculo", "piel", "corazón"] },
        { q: "El hueso que protege el cerebro es el…", options: ["cráneo", "fémur", "codo", "tobillo"] },
        { q: "Las costillas protegen…", options: ["el corazón y los pulmones", "los pies", "las manos", "los ojos"] },
        { q: "La columna vertebral está en…", options: ["la espalda", "la cabeza", "el brazo", "la pierna"] },
        { q: "Los músculos sirven para…", pic: "💪", options: ["movernos", "pensar", "ver", "oler"] },
        { q: "Las uniones entre los huesos se llaman…", options: ["articulaciones", "músculos", "venas", "uñas"] },
        { q: "¿Cuál es una articulación?", options: ["la rodilla", "el cráneo", "la uña", "el pelo"] },
        { q: "El hueso más largo del cuerpo está en el muslo y se llama…", options: ["fémur", "cráneo", "costilla", "húmero"] },
        { q: "Para tener los huesos fuertes es bueno tomar…", pic: "🥛", options: ["leche y lácteos", "golosinas", "refrescos", "patatas fritas"] },
        { q: "Antes de hacer deporte conviene…", options: ["calentar los músculos", "comer mucho", "dormir", "no beber agua"] }
      ]
    },
    {
      title: "Aparatos de la nutrición",
      questions: [
        { q: "El aparato que transforma los alimentos es el…", options: ["aparato digestivo", "aparato respiratorio", "aparato circulatorio", "esqueleto"] },
        { q: "La comida baja de la boca al estómago por el…", options: ["esófago", "pulmón", "corazón", "riñón"] },
        { q: "El aparato que toma el oxígeno del aire es el…", options: ["aparato respiratorio", "aparato digestivo", "aparato excretor", "aparato locomotor"] },
        { q: "Los órganos con los que respiramos son los…", pic: "🫁", options: ["pulmones", "riñones", "intestinos", "huesos"] },
        { q: "El corazón bombea…", pic: "❤️", options: ["la sangre", "el aire", "la comida", "el agua salada"] },
        { q: "La sangre viaja por todo el cuerpo por los…", options: ["vasos sanguíneos", "huesos", "músculos", "pelos"] },
        { q: "Al coger aire, los pulmones se…", options: ["hinchan", "encogen", "paran", "vacían"] },
        { q: "Los dientes sirven para…", pic: "🦷", options: ["triturar los alimentos", "respirar", "oír", "ver"] },
        { q: "El sudor y la orina sirven para…", options: ["eliminar lo que sobra", "pensar", "crecer", "ver mejor"] },
        { q: "El órgano que manda en todo el cuerpo es el…", pic: "🧠", options: ["cerebro", "estómago", "pulmón", "corazón"] }
      ]
    },
    {
      title: "Salud y alimentación",
      questions: [
        { q: "¿Qué alimento conviene comer todos los días?", options: ["fruta", "golosinas", "bollería", "refrescos"] },
        { q: "¿Qué alimento hay que tomar solo de vez en cuando?", options: ["las chuches", "las verduras", "el agua", "la fruta"] },
        { q: "Al día, ¿cuántas veces conviene lavarse los dientes?", pic: "🪥", options: ["después de cada comida", "una vez a la semana", "nunca", "solo en verano"] },
        { q: "¿Cuántas horas debe dormir un niño de 8 años?", pic: "😴", options: ["unas 10 horas", "unas 4 horas", "unas 2 horas", "unas 20 horas"] },
        { q: "En la playa, para no quemarnos la piel usamos…", pic: "🧴", options: ["crema solar", "colonia", "pasta de dientes", "champú"] },
        { q: "Antes de comer hay que…", options: ["lavarse las manos", "correr", "ver la tele", "bañarse en el mar"] },
        { q: "La legumbre es un alimento como…", options: ["las lentejas", "el pollo", "la leche", "el pan"] },
        { q: "El pescado, la carne y los huevos nos dan…", options: ["proteínas", "solo azúcar", "solo agua", "vitamina de chocolate"] },
        { q: "La mejor bebida para quitar la sed es…", pic: "💧", options: ["el agua", "el refresco", "el batido de chocolate", "el café"] },
        { q: "Hacer deporte y jugar al aire libre es…", options: ["bueno para la salud", "malo para los huesos", "aburrido para el corazón", "solo para mayores"] }
      ]
    }
  ]
});
