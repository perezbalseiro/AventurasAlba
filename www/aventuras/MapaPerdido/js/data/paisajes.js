/* Lugar 2: el paisaje. El relieve, la costa, los ríos, paisaje natural y humanizado. */
GAME.addSubject({
  id: "paisajes",
  name: "El paisaje",
  land: "El Valle de los Paisajes",
  icon: "🏞️",
  color: "#43a047",
  intro: "Tiquitaca ha escondido una pieza del mapa en el valle. Para encontrarla, tienes que saber cómo se llama cada parte del paisaje.",
  ending: "Entre las rocas del río aparece otra pieza del mapa. Rumbo da un saltito: «¡Conoces el paisaje como una exploradora de verdad, {alba}!»",
  levels: [
    {
      title: "El relieve",
      questions: [
        { q: "Una gran elevación del terreno es una…", pic: "⛰️", options: ["montaña", "llanura", "playa", "isla"] },
        { q: "Un terreno grande y llano es una…", options: ["llanura", "montaña", "cordillera", "colina"] },
        { q: "Una elevación pequeña, más baja que una montaña, es una…", options: ["colina", "cordillera", "llanura", "playa"] },
        { q: "Muchas montañas juntas forman una…", options: ["cordillera", "colina", "llanura", "bahía"] },
        { q: "El terreno hundido entre montañas por donde suele pasar un río es un…", options: ["valle", "pico", "cabo", "golfo"] },
        { q: "La parte más alta de una montaña es la…", options: ["cima", "falda", "base", "orilla"] },
        { q: "La ladera de una montaña también se llama…", options: ["falda", "cima", "desembocadura", "cabo"] },
        { q: "Una montaña que puede expulsar lava es un…", pic: "🌋", options: ["volcán", "valle", "cerro", "lago"] },
        { q: "Una meseta es…", options: ["una llanura alta", "un río largo", "una isla grande", "un lago salado"] },
        { q: "La montaña más alta de España es el Teide, que está en…", options: ["Canarias", "Valencia", "Madrid", "Galicia"] }
      ]
    },
    {
      title: "La costa",
      questions: [
        { q: "Una porción de tierra rodeada de agua por todas partes es una…", pic: "🏝️", options: ["isla", "península", "cabo", "golfo"] },
        { q: "Una tierra rodeada de agua por todas partes menos por una es una…", options: ["península", "isla", "playa", "bahía"] },
        { q: "España está en la Península…", options: ["Ibérica", "Itálica", "Balear", "Canaria"] },
        { q: "Una parte de tierra que entra en el mar es un…", options: ["cabo", "golfo", "lago", "río"] },
        { q: "Una parte de mar que entra en la tierra es un…", options: ["golfo", "cabo", "pico", "monte"] },
        { q: "Una costa alta con rocas que caen al mar es un…", options: ["acantilado", "valle", "delta", "llano"] },
        { q: "Una zona de arena junto al mar es una…", pic: "🏖️", options: ["playa", "montaña", "meseta", "cordillera"] },
        { q: "El golfo de Valencia está en el mar…", options: ["Mediterráneo", "Cantábrico", "Atlántico", "Rojo"] },
        { q: "Las Islas Baleares están en el mar…", options: ["Mediterráneo", "Cantábrico", "Atlántico", "Caribe"] },
        { q: "El cabo de la Nao está en…", options: ["Alicante", "Madrid", "Toledo", "Zaragoza"] }
      ]
    },
    {
      title: "Los ríos",
      questions: [
        { q: "El lugar donde nace un río es su…", options: ["nacimiento", "desembocadura", "afluente", "cauce"] },
        { q: "El lugar donde un río llega al mar es su…", options: ["desembocadura", "nacimiento", "fuente", "cima"] },
        { q: "Un río que desemboca en otro río es un…", options: ["afluente", "mar", "lago", "cabo"] },
        { q: "Los ríos suelen nacer en…", options: ["las montañas", "el mar", "las playas", "las ciudades"] },
        { q: "El camino por donde va el agua de un río es su…", options: ["cauce", "cima", "falda", "costa"] },
        { q: "El agua de los ríos es agua…", options: ["dulce", "salada", "de mar", "con sal"] },
        { q: "Una gran extensión de agua dulce rodeada de tierra es un…", options: ["lago", "golfo", "cabo", "río"] },
        { q: "Un muro que se construye para guardar el agua de un río es un…", options: ["embalse", "puente", "faro", "puerto"] },
        { q: "El río más largo de la Península Ibérica es el…", options: ["Tajo", "Turia", "Júcar", "Segura"] },
        { q: "Los ríos de la Comunitat Valenciana desembocan en el mar…", options: ["Mediterráneo", "Cantábrico", "Atlántico", "Báltico"] }
      ]
    },
    {
      title: "Paisaje natural y humanizado",
      questions: [
        { q: "Un paisaje donde casi no se nota la mano de las personas es…", options: ["natural", "urbano", "humanizado", "industrial"] },
        { q: "Un paisaje cambiado por las personas, con casas y carreteras, es…", options: ["humanizado", "natural", "salvaje", "volcánico"] },
        { q: "Un paisaje con calles, edificios y mucha gente es…", pic: "🏙️", options: ["urbano", "rural", "natural", "de montaña"] },
        { q: "Un paisaje con campos, granjas y pueblos pequeños es…", options: ["rural", "urbano", "industrial", "lunar"] },
        { q: "¿Qué elemento del paisaje es natural?", options: ["un río", "un puente", "una carretera", "una fábrica"] },
        { q: "¿Qué elemento del paisaje es humano?", options: ["un puente", "una montaña", "un lago", "un bosque"] },
        { q: "Los campos de naranjos son un paisaje…", pic: "🍊", options: ["agrícola", "volcánico", "polar", "desértico"] },
        { q: "El paisaje de interior está…", options: ["lejos del mar", "junto al mar", "dentro del agua", "en una isla"] },
        { q: "El paisaje de costa está…", options: ["junto al mar", "en el centro de la península", "en la cima de una montaña", "bajo tierra"] },
        { q: "Un pueblo valenciano lejos del mar, rodeado de naranjos y sierras, tiene un paisaje…", options: ["de interior, con campos y montañas", "de alta montaña con nieve todo el año", "de desierto", "polar"] }
      ]
    }
  ]
});
