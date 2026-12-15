/* Lugar 5: la localidad. El municipio y el ayuntamiento, servicios públicos, trabajos y oficios, educación vial. */
GAME.addSubject({
  id: "pueblo",
  name: "La localidad",
  land: "El Pueblo del Valle",
  icon: "🏘️",
  color: "#8e24aa",
  intro: "Al bajar al pueblo, Tiquitaca se ha posado en el campanario con una pieza del mapa. ¡Los vecinos te ayudarán si conoces bien cómo funciona un pueblo!",
  ending: "Los vecinos aplauden y la alcaldesa sube al campanario a por la pieza: «¡Para la exploradora más lista del valle, {alba}!»",
  levels: [
    {
      title: "El municipio y el ayuntamiento",
      questions: [
        { q: "Un pueblo o una ciudad con su territorio es un…", options: ["municipio", "país", "continente", "planeta"] },
        { q: "El lugar donde se gobierna el municipio es el…", options: ["ayuntamiento", "hospital", "colegio", "mercado"] },
        { q: "La persona que dirige el ayuntamiento es el alcalde o la…", options: ["alcaldesa", "directora", "presidenta del país", "reina"] },
        { q: "Las personas que ayudan al alcalde a gobernar son los…", options: ["concejales", "bomberos", "maestros", "médicos"] },
        { q: "Los concejales y el alcalde se eligen en unas…", options: ["elecciones", "fiestas", "carreras", "rifas"] },
        { q: "Los habitantes de un municipio se llaman…", options: ["vecinos", "turistas", "extranjeros", "visitantes"] },
        { q: "Las normas de convivencia sirven para…", options: ["vivir juntos mejor", "molestar a los demás", "no hacer nada", "pelearse"] },
        { q: "Una ciudad muy grande con muchos habitantes es…", pic: "🏙️", options: ["una ciudad", "una aldea", "un caserío", "una granja"] },
        { q: "Un pueblo pequeño suele estar en una zona…", options: ["rural", "urbana", "submarina", "lunar"] },
        { q: "El ayuntamiento cuida de…", options: ["las calles, los parques y la limpieza", "los planetas", "los océanos de todo el mundo", "otros países"] }
      ]
    },
    {
      title: "Servicios públicos",
      questions: [
        { q: "Los servicios que son para todos los vecinos se llaman…", options: ["servicios públicos", "juguetes", "tiendas privadas", "secretos"] },
        { q: "Si alguien se pone enfermo va al…", pic: "🏥", options: ["centro de salud", "polideportivo", "mercado", "museo"] },
        { q: "Para apagar un incendio llamamos a los…", pic: "🚒", options: ["bomberos", "carteros", "panaderos", "jardineros"] },
        { q: "El número de teléfono de emergencias es el…", options: ["112", "123", "999", "000"] },
        { q: "El lugar público donde puedes leer y llevarte libros prestados es la…", pic: "📚", options: ["biblioteca", "librería", "papelería", "imprenta"] },
        { q: "El lugar público para hacer deporte es el…", options: ["polideportivo", "ayuntamiento", "centro de salud", "cementerio"] },
        { q: "Los servicios públicos se pagan entre todos con los…", options: ["impuestos", "cromos", "regalos", "juegos"] },
        { q: "La policía se encarga de…", pic: "👮", options: ["la seguridad", "curar enfermos", "dar clase", "apagar fuegos"] },
        { q: "El autobús y el metro son transporte…", pic: "🚌", options: ["público", "privado", "aéreo", "marítimo"] },
        { q: "Recoger la basura es un servicio de…", options: ["limpieza", "salud", "educación", "seguridad"] }
      ]
    },
    {
      title: "Trabajos y oficios",
      questions: [
        { q: "La persona que cultiva el campo es el…", pic: "👩‍🌾", options: ["agricultor", "pescador", "carpintero", "cartero"] },
        { q: "La persona que trabaja con madera es el…", pic: "🪚", options: ["carpintero", "panadero", "fontanero", "pintor"] },
        { q: "La persona que reparte las cartas es el…", pic: "✉️", options: ["cartero", "conductor", "camarero", "bombero"] },
        { q: "Los trabajos del campo, la pesca y la ganadería son del sector…", options: ["primario", "secundario", "terciario", "escolar"] },
        { q: "Los trabajos que fabrican cosas en fábricas son del sector…", pic: "🏭", options: ["secundario", "primario", "terciario", "deportivo"] },
        { q: "Los trabajos que dan servicios, como maestros o médicos, son del sector…", options: ["terciario", "primario", "secundario", "agrícola"] },
        { q: "El pescador trabaja en el sector…", pic: "🎣", options: ["primario", "secundario", "terciario", "industrial"] },
        { q: "Una maestra trabaja en el sector…", pic: "👩‍🏫", options: ["terciario", "primario", "secundario", "pesquero"] },
        { q: "La persona que hace el pan es el…", pic: "🥖", options: ["panadero", "pastor", "pescadero", "carnicero"] },
        { q: "La persona que cuida las ovejas es el…", pic: "🐑", options: ["pastor", "cartero", "panadero", "taxista"] }
      ]
    },
    {
      title: "Educación vial",
      questions: [
        { q: "Para cruzar la calle usamos el…", options: ["paso de peatones", "carril bici", "centro de la carretera", "aparcamiento"] },
        { q: "Si el semáforo de los peatones está en rojo…", pic: "🚦", options: ["esperamos", "cruzamos corriendo", "cruzamos andando", "saltamos"] },
        { q: "Si el semáforo de los peatones está en verde…", options: ["podemos cruzar mirando", "esperamos siempre", "corremos sin mirar", "nos sentamos"] },
        { q: "Las personas que van andando por la calle son…", pic: "🚶", options: ["peatones", "conductores", "pasajeros", "ciclistas"] },
        { q: "En el coche, los niños deben ir…", pic: "🚗", options: ["con su silla y el cinturón", "de pie", "sin cinturón", "en el maletero"] },
        { q: "Para montar en bici es importante llevar…", pic: "🚲", options: ["casco", "bufanda", "gafas de bucear", "chanclas"] },
        { q: "Por la acera vamos…", options: ["los peatones", "los coches", "los camiones", "las motos"] },
        { q: "Una señal con forma de triángulo y borde rojo indica…", options: ["peligro", "un hospital", "un aparcamiento", "una tienda"] },
        { q: "Una señal redonda con borde rojo indica una…", pic: "🚫", options: ["prohibición", "información", "tienda", "fiesta"] },
        { q: "Antes de cruzar hay que mirar…", options: ["a los dos lados", "solo al cielo", "al móvil", "hacia atrás"] }
      ]
    }
  ]
});
