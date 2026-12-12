/* Lugar 4: la Comunitat Valenciana y España. Provincias y ciudades, relieve y ríos, España y Europa, paisajes valencianos. */
GAME.addSubject({
  id: "comunitat",
  name: "Nuestra Comunitat",
  land: "El Río de la Comunitat",
  icon: "🗺️",
  color: "#fb8c00",
  intro: "Junto al río, Tiquitaca ha dejado caer el trozo del mapa donde sale la Comunitat Valenciana. ¡Recuerda dónde está cada cosa!",
  ending: "El trozo de la Comunitat Valenciana vuelve a su sitio en el mapa: Castelló arriba, València en el centro y Alacant abajo. «¡Qué bien conoces tu tierra, {alba}!»",
  levels: [
    {
      title: "Provincias y ciudades",
      questions: [
        { q: "¿Cuántas provincias tiene la Comunitat Valenciana?", options: ["3", "2", "4", "5"] },
        { q: "Las provincias de la Comunitat Valenciana son Castellón, Valencia y…", options: ["Alicante", "Murcia", "Teruel", "Cuenca"] },
        { q: "La provincia que está más al norte de la Comunitat es…", options: ["Castellón", "Alicante", "Valencia", "Murcia"] },
        { q: "La provincia que está más al sur de la Comunitat es…", options: ["Alicante", "Castellón", "Valencia", "Teruel"] },
        { q: "La capital de la Comunitat Valenciana es…", options: ["Valencia", "Alicante", "Castellón", "Elche"] },
        { q: "Montroi está en la provincia de…", options: ["Valencia", "Alicante", "Castellón", "Murcia"] },
        { q: "La capital de España es…", options: ["Madrid", "Valencia", "Barcelona", "Sevilla"] },
        { q: "Elche, famosa por sus palmeras, está en la provincia de…", pic: "🌴", options: ["Alicante", "Castellón", "Valencia", "Murcia"] },
        { q: "Morella, con su castillo en lo alto, está en la provincia de…", pic: "🏰", options: ["Castellón", "Alicante", "Valencia", "Albacete"] },
        { q: "Las lenguas oficiales de la Comunitat Valenciana son…", options: ["el valenciano y el castellano", "el inglés y el francés", "solo el castellano", "el gallego y el vasco"] }
      ]
    },
    {
      title: "Ríos, montañas y mar",
      questions: [
        { q: "El río que pasa por Alzira y desemboca en Cullera es el…", options: ["Júcar", "Turia", "Segura", "Ebro"] },
        { q: "El río cuyo antiguo cauce es hoy un gran jardín en Valencia es el…", options: ["Turia", "Júcar", "Segura", "Mijares"] },
        { q: "El río Segura pasa por Orihuela, en la provincia de…", options: ["Alicante", "Castellón", "Valencia", "Teruel"] },
        { q: "La costa de la Comunitat Valenciana da al mar…", options: ["Mediterráneo", "Cantábrico", "Atlántico", "Negro"] },
        { q: "El lago de agua dulce junto al mar, cerca de Valencia, es la…", options: ["Albufera", "Alhambra", "Giralda", "Mezquita"] },
        { q: "La montaña más alta de la provincia de Alicante es…", options: ["Aitana", "el Teide", "el Mulhacén", "el Everest"] },
        { q: "El peñón que entra en el mar en Calp se llama…", options: ["Peñón de Ifach", "Peñón de Gibraltar", "Pico Veleta", "Monte Perdido"] },
        { q: "Las Islas Columbretes, cerca de Castellón, son…", options: ["islas volcánicas", "montañas nevadas", "un desierto", "un río"] },
        { q: "En el interior de Castellón hay muchas…", options: ["montañas", "playas de arena", "islas", "volcanes activos"] },
        { q: "Los arrozales de la Albufera sirven para cultivar…", pic: "🌾", options: ["arroz", "naranjas", "trigo", "manzanas"] }
      ]
    },
    {
      title: "España y Europa",
      questions: [
        { q: "España está en el continente…", options: ["europeo", "africano", "americano", "asiático"] },
        { q: "¿Cuántas comunidades autónomas tiene España?", options: ["17", "3", "50", "8"], tip: "Son 17 comunidades autónomas y 2 ciudades autónomas: Ceuta y Melilla." },
        { q: "El país vecino de España al oeste es…", options: ["Portugal", "Francia", "Italia", "Marruecos"] },
        { q: "El país vecino de España al norte es…", options: ["Francia", "Portugal", "Alemania", "Italia"] },
        { q: "Las montañas que separan España y Francia son los…", options: ["Pirineos", "Alpes", "Andes", "Montes de Toledo"] },
        { q: "Las Islas Canarias están en el océano…", options: ["Atlántico", "Pacífico", "Índico", "Ártico"] },
        { q: "La bandera de España es…", options: ["roja y amarilla", "azul y blanca", "verde y blanca", "roja y blanca"] },
        { q: "La bandera de la Comunitat Valenciana tiene franjas rojas y amarillas y una franja…", options: ["azul con corona", "verde con estrella", "negra", "blanca con un sol"] },
        { q: "La moneda que usamos en España es el…", pic: "💶", options: ["euro", "dólar", "peso", "yen"] },
        { q: "El grupo de países europeos al que pertenece España se llama…", options: ["Unión Europea", "Estados Unidos", "Commonwealth", "Liga Europea"] }
      ]
    },
    {
      title: "Paisajes valencianos",
      questions: [
        { q: "El cultivo más típico de la Ribera, donde está Montroi, son…", options: ["los naranjos", "los plátanos", "las palmeras de coco", "los cactus"] },
        { q: "Las tierras de cultivo junto a Valencia, con acequias, se llaman…", options: ["huerta", "selva", "tundra", "sabana"] },
        { q: "Los canales para regar los campos se llaman…", options: ["acequias", "autopistas", "túneles", "cuevas"] },
        { q: "El tribunal que reparte el agua de riego en Valencia cada jueves es el…", options: ["Tribunal de las Aguas", "Tribunal de los Ríos", "Juzgado del Mar", "Consejo de la Lluvia"] },
        { q: "El Palmeral de Elche es famoso por sus…", options: ["palmeras", "pinos", "naranjos", "olivos"] },
        { q: "En la costa de Alicante hay muchos turistas por sus…", options: ["playas", "glaciares", "volcanes", "selvas"] },
        { q: "La barraca es una casa típica de…", options: ["la huerta valenciana", "los Pirineos", "el desierto", "el Polo Norte"] },
        { q: "La Ciudad de las Artes y las Ciencias está en…", options: ["Valencia", "Alicante", "Castellón", "Madrid"] },
        { q: "El Parque Natural del Montgó está junto a…", options: ["Dénia", "Valencia", "Morella", "Requena"] },
        { q: "Requena y Utiel son famosas por sus…", options: ["viñedos", "playas", "volcanes", "rascacielos"] }
      ]
    }
  ]
});
