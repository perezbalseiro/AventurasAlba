/* Cuidado 5: salir al jardín con Simba. Mismo formato que comida.js. */
GAME.addSubject({
  id: "jardin",
  name: "Pasear con Simba",
  hecho: "🔔 ¡Simba ya ha paseado!",
  land: "El Jardín de las Mariposas",
  icon: "🦋",
  color: "#66bb6a",
  intro: "A Simba le encanta tomar el sol y mirar las mariposas. Pulgón ha colgado un cascabel en la rama más alta. ¡Vamos a explorar el jardín!",
  ending: "Simba ha trepado al árbol, ha olido todas las flores y una mariposa se le ha posado en la cabeza. ¡Cuidado hecho y un cascabel recuperado!",
  // Simba con una mariposa en la cabeza y flores
  premio: () => SIMBA('<g stroke="#4527a0" stroke-width="1"><path d="M50 14 Q34 -2 34 10 Q35 18 50 15 Z M50 14 Q66 -2 66 10 Q65 18 50 15 Z" fill="#7e57c2"/><path d="M50 15 Q38 20 42 24 Q47 26 50 16 Z M50 15 Q62 20 58 24 Q53 26 50 16 Z" fill="#b39ddb"/></g><path d="M50 9 V22" stroke="#311b92" stroke-width="2" stroke-linecap="round"/><path d="M14 98 V84" stroke="#388e3c" stroke-width="2.5"/><g fill="#ff8a65"><circle cx="14" cy="77" r="4"/><circle cx="8" cy="82" r="4"/><circle cx="20" cy="82" r="4"/><circle cx="11" cy="88" r="4"/><circle cx="17" cy="88" r="4"/></g><circle cx="14" cy="83" r="3.4" fill="#ffee58"/>'),
  levels: [
    {
      title: "Las mariposas",
      questions: [
        { m: "mates", q: "Una mariposa tiene 4 alas. ¿Cuántas alas tienen 6 mariposas?", pic: "🦋", options: ["24", "10", "20", "12"] },
        { m: "mates", q: "En el jardín hay 235 flores rojas y 142 amarillas. ¿Cuántas hay en total?", options: ["377", "367", "387", "93"] },
        { m: "lengua", q: "¿Cuál de estos nombres es femenino?", options: ["flor", "árbol", "jardín", "césped"] },
        { m: "lengua", q: "Completa: «Las mariposas ___ de flor en flor.»", options: ["vuelan", "vuela", "volar", "volamos"] },
        { m: "val", q: "¿Cómo se dice «mariposa» en valenciano?", pic: "🦋", qes: true, options: ["papallona", "pardal", "abella", "formiga"] },
        { m: "val", i: "Elige el plural", q: "una flor → moltes ___", pic: "🌼🌼🌼", options: ["flors", "flores", "flor", "florers"] },
        { m: "nat", q: "Antes de ser mariposa, fue una…", pic: "🐛", options: ["oruga", "hormiga", "araña", "abeja"] },
        { m: "nat", q: "¿Cuántas patas tienen los insectos?", options: ["6", "8", "4", "10"] },
        { m: "soc", q: "¿Quién cuida las plantas de los parques?", options: ["el jardinero", "el carnicero", "el piloto", "el cartero"] },
        { m: "eng", q: "¿Cómo se dice «flor» en inglés?", pic: "🌼", qes: true, options: ["flower", "floor", "leaf", "grass"] }
      ]
    },
    {
      title: "El árbol más alto",
      questions: [
        { m: "mates", q: "El árbol mide 9 metros y la casa, 6. ¿Cuántos metros más mide el árbol?", options: ["3", "15", "4", "2"] },
        { m: "mates", q: "Una rama tenía 48 hojas y se ha caído la mitad. ¿Cuántas hojas quedan?", options: ["24", "12", "28", "42"] },
        { m: "lengua", q: "¿Cuál es un sinónimo de «trepar»?", options: ["subir", "bajar", "dormir", "caer"] },
        { m: "val", i: "Completa la frase", q: "L’arbre té les fulles ___.", pic: "🌳", options: ["verdes", "verds", "verda", "verd"] },
        { m: "nat", q: "¿Qué parte del árbol sostiene las ramas?", options: ["el tronco", "la raíz", "la hoja", "el fruto"] },
        { m: "nat", q: "Los árboles que pierden todas las hojas en otoño son de hoja…", pic: "🍂", options: ["caduca", "perenne", "pequeña", "dura"] },
        { m: "soc", q: "Un paisaje con campos, árboles y pocas casas es un paisaje…", options: ["rural", "urbano", "industrial", "submarino"] },
        { m: "soc", q: "¿De qué árbol se recogen las aceitunas para hacer aceite?", pic: "🫒", options: ["del olivo", "del pino", "del almendro", "del limonero"] },
        { m: "eng", i: "Completa la frase", q: "The cat is in the ___.", pic: "🌳", options: ["tree", "river", "car", "school"] },
        { m: "eng", i: "¿Qué significa?", q: "green leaves", oes: true, options: ["hojas verdes", "flores rojas", "árboles altos", "hojas secas"] }
      ]
    },
    {
      title: "Gatos exploradores",
      questions: [
        { m: "mates", q: "Simba anda 120 metros, descansa y anda 80 más. ¿Cuántos metros ha andado?", options: ["200", "190", "220", "40"] },
        { m: "mates", q: "¿Cuántos minutos son un cuarto de hora?", options: ["15", "4", "25", "30"] },
        { m: "lengua", q: "¿Qué frase está bien ordenada?", options: ["Simba explora el jardín.", "Explora jardín Simba el.", "El Simba jardín explora.", "Jardín el explora Simba."] },
        { m: "lengua", q: "En «Simba es un gato curioso», ¿cuál es el nombre propio?", options: ["Simba", "gato", "curioso", "un"] },
        { m: "val", i: "Elige lo contrario", q: "El contrari de «dins» és…", options: ["fora", "dalt", "prop", "davant"] },
        { m: "val", i: "¿Qué significa?", q: "Hui plou.", oes: true, options: ["Hoy llueve.", "Hoy nieva.", "Ayer llovió.", "Hoy hace sol."] },
        { m: "nat", q: "¿Qué animal del jardín lleva su casa a cuestas?", options: ["el caracol", "la lagartija", "la hormiga", "el gorrión"] },
        { m: "nat", q: "¿Qué animal sale a volar de noche?", options: ["el murciélago", "la gallina", "la abeja", "el gorrión"] },
        { m: "soc", q: "El Sol sale por el este y se pone por el…", pic: "🌅", options: ["oeste", "norte", "sur", "nordeste"] },
        { m: "eng", i: "¿Qué significa?", q: "It’s windy.", oes: true, options: ["Hace viento.", "Llueve.", "Hace sol.", "Nieva."] }
      ]
    },
    {
      title: "Bichos y flores",
      questions: [
        { m: "mates", q: "Cada mariquita tiene 7 puntos. ¿Cuántos puntos tienen 5 mariquitas?", pic: "🐞", options: ["35", "12", "30", "42"] },
        { m: "mates", q: "De 10 flores, 4 son rojas y las demás, azules. ¿Cuántas son azules?", options: ["6", "4", "14", "5"] },
        { m: "lengua", q: "¿Cuál está bien escrita?", options: ["abeja", "aveja", "abega", "habeja"] },
        { m: "val", q: "¿Cómo se dice «hormiga» en valenciano?", pic: "🐜", qes: true, options: ["formiga", "aranya", "mosca", "abella"] },
        { m: "nat", q: "¿Qué fabrican las abejas?", pic: "🐝", options: ["miel", "leche", "seda", "lana"] },
        { m: "nat", q: "¿Por qué la araña no es un insecto?", pic: "🕷️", options: ["porque tiene 8 patas", "porque tiene 6 patas", "porque tiene alas", "porque tiene huesos"] },
        { m: "soc", q: "¿En qué estación florecen más plantas?", options: ["en primavera", "en otoño", "en invierno", "en ninguna"] },
        { m: "soc", q: "¿A qué contenedor van las hojas secas y las mondas de fruta?", options: ["al marrón", "al azul", "al verde", "al amarillo"], tip: "El marrón es el de los restos orgánicos." },
        { m: "eng", i: "Cuenta las abejas", q: "How many bees are there?", pic: "🐝🐝🐝🐝🐝🐝", options: ["six", "five", "seven", "nine"] },
        { m: "eng", i: "¿Qué significa?", q: "garden", oes: true, options: ["jardín", "cocina", "garaje", "escuela"] }
      ]
    }
  ]
});
