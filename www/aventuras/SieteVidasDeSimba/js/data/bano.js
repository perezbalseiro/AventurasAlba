/* Cuidado 2: bañar a Simba. Mismo formato que comida.js. */
GAME.addSubject({
  id: "bano",
  name: "Bañar a Simba",
  hecho: "🔔 ¡Simba ya está limpio!",
  land: "El Baño de las Burbujas",
  icon: "🛁",
  color: "#29b6f6",
  intro: "Simba se ha revolcado en la tierra y tiene barro hasta en los bigotes. Hay un cascabel escondido debajo de la espuma. ¡Al agua, gatos!",
  ending: "¡Simba huele de maravilla! Al principio no quería mojarse, pero ahora está suave y brillante. ¡Otro cascabel recuperado!",
  // Simba con espuma en la cabeza y burbujas
  premio: () => SIMBA('<g fill="#fff" stroke="#b3e5fc" stroke-width="1"><circle cx="38" cy="15" r="8"/><circle cx="62" cy="15" r="8"/><circle cx="50" cy="10" r="10"/><circle cx="24" cy="90" r="8"/><circle cx="37" cy="95" r="8"/><circle cx="50" cy="93" r="8"/><circle cx="63" cy="95" r="8"/><circle cx="76" cy="90" r="8"/></g><g fill="#b3e5fc" fill-opacity=".5" stroke="#e1f5fe" stroke-width="1.5"><circle cx="8" cy="30" r="6"/><circle cx="92" cy="26" r="7"/><circle cx="10" cy="70" r="4"/></g>'),
  levels: [
    {
      title: "Agua templada",
      questions: [
        { m: "mates", q: "La bañera tiene 18 litros de agua y echamos 9 más. ¿Cuántos litros hay ahora?", options: ["27", "26", "28", "9"] },
        { m: "mates", q: "Simba entra en el baño a las 5:00 y sale a las 5:20. ¿Cuántos minutos ha estado?", options: ["20", "5", "25", "15"] },
        { m: "lengua", q: "¿Qué es lo contrario de «mojado»?", options: ["seco", "húmedo", "limpio", "frío"] },
        { m: "lengua", q: "¿Cuál está bien escrita?", options: ["burbuja", "vurbuja", "burvuja", "burbuga"] },
        { m: "val", q: "¿Cómo se dice «jabón» en valenciano?", pic: "🧼", qes: true, options: ["sabó", "sabor", "sabata", "sopa"] },
        { m: "val", i: "Completa la frase", q: "L’aigua no està freda, està ___.", options: ["calenta", "gelada", "fresca", "seca"] },
        { m: "nat", q: "Si mezclamos agua muy caliente con agua fría, el agua queda…", options: ["templada", "congelada", "hirviendo", "sólida"] },
        { m: "nat", q: "¿Qué sentido usamos para notar si el agua está caliente?", options: ["el tacto", "la vista", "el oído", "el gusto"] },
        { m: "soc", q: "¿Quién arregla las tuberías del baño?", options: ["el fontanero", "el cartero", "el panadero", "el jardinero"] },
        { m: "eng", i: "Elige lo contrario", q: "cold", options: ["hot", "blue", "small", "clean"] }
      ]
    },
    {
      title: "Champú y espuma",
      questions: [
        { m: "mates", q: "Alba pone 5 gotas de champú en cada pata de Simba. ¿Cuántas gotas pone en las 4 patas?", options: ["20", "9", "25", "16"] },
        { m: "mates", q: "Contamos burbujas: 5, 10, 15, 20… ¿Qué número sigue?", options: ["25", "21", "30", "24"] },
        { m: "lengua", q: "¿Cuántas sílabas tiene «espuma»?", options: ["3", "2", "4", "1"] },
        { m: "val", q: "¿Cómo se dice «blanco» en valenciano?", qes: true, options: ["blanc", "blau", "negre", "groc"] },
        { m: "nat", q: "¿Qué hay dentro de una burbuja de jabón?", options: ["aire", "arena", "hielo", "champú"] },
        { m: "nat", q: "¿Por qué usamos un champú especial para gatos?", options: ["porque el nuestro puede dañar su piel", "porque huele a pescado", "porque no hace espuma", "porque le cambia el color"] },
        { m: "soc", q: "Los antiguos romanos iban a bañarse a las…", options: ["termas", "pirámides", "murallas", "cuevas"] },
        { m: "soc", q: "Antes de que hubiera lavadoras, la ropa se lavaba a mano en el…", options: ["lavadero", "granero", "horno", "molino"] },
        { m: "eng", i: "¿Qué significa?", q: "soap", oes: true, options: ["jabón", "sopa", "agua", "toalla"], tip: "Cuidado: «sopa» en inglés es «soup»." },
        { m: "eng", i: "Cuenta las pelotas de la bañera", q: "How many balls are there?", pic: "🔵🔵🔵🔵🔵🔵🔵", options: ["seven", "six", "eight", "five"] }
      ]
    },
    {
      title: "¡A frotar!",
      questions: [
        { m: "mates", q: "Un gato tiene 5 dedos en cada pata de delante y 4 en cada pata de detrás. ¿Cuántos dedos tiene en total?", options: ["18", "9", "20", "16"], tip: "Son 5 + 5 + 4 + 4 = 18." },
        { m: "mates", q: "¿Cuánto es 63 − 28?", options: ["35", "45", "91", "34"] },
        { m: "lengua", q: "¿Cuál de estas palabras es un verbo?", options: ["frotar", "esponja", "suave", "espuma"] },
        { m: "lengua", q: "En «Alba frota la espalda de Simba», ¿quién hace la acción?", options: ["Alba", "Simba", "la espalda", "la esponja"] },
        { m: "val", q: "¿Cómo se dice «oreja» en valenciano?", pic: "👂", qes: true, options: ["orella", "ovella", "ull", "nas"] },
        { m: "val", i: "Completa la frase", q: "Simba té quatre ___.", options: ["potes", "pota", "cues", "nassos"] },
        { m: "nat", q: "¿Qué cubre el cuerpo de un gato?", options: ["el pelo", "las plumas", "las escamas", "un caparazón"] },
        { m: "nat", q: "¿Qué tienen los gatos en la cara para notar lo que está muy cerca?", options: ["los bigotes", "las antenas", "los cuernos", "las plumas"] },
        { m: "soc", q: "En la Comunitat Valenciana llueve poco en verano. ¿Qué debemos hacer con el agua?", options: ["ahorrarla", "malgastarla", "tirarla", "ensuciarla"] },
        { m: "eng", i: "¿Qué parte del cuerpo es?", q: "Choose the word.", pic: "👂", options: ["ear", "eye", "nose", "mouth"] }
      ]
    },
    {
      title: "La toalla calentita",
      questions: [
        { m: "mates", q: "Una toalla mide 1 metro y 20 centímetros. ¿Cuántos centímetros son?", options: ["120", "102", "21", "1020"] },
        { m: "mates", q: "La toalla tiene 4 ángulos rectos, 2 lados largos y 2 cortos. ¿Qué figura es?", options: ["un rectángulo", "un triángulo", "un círculo", "un cuadrado"] },
        { m: "lengua", q: "¿Cuál está bien escrita?", options: ["toalla", "tualla", "toaya", "tohalla"] },
        { m: "val", i: "Elige lo contrario", q: "El contrari de «net» és…", options: ["brut", "nou", "blanc", "sec"] },
        { m: "nat", q: "Cuando el pelo de Simba se seca al sol, el agua…", options: ["se evapora", "se congela", "se vuelve sólida", "se convierte en jabón"] },
        { m: "nat", q: "Un secador de pelo usa la electricidad para dar…", options: ["aire caliente", "agua fría", "luz de colores", "vapor de agua"] },
        { m: "soc", q: "¿De qué planta se saca el tejido de muchas toallas?", options: ["del algodón", "del trigo", "del naranjo", "del olivo"] },
        { m: "soc", q: "¿Dónde se hacen miles de toallas iguales con máquinas?", options: ["en una fábrica", "en una mina", "en una granja", "en una oficina"] },
        { m: "eng", q: "¿Cómo se dice «Está limpio.» en inglés?", qes: true, options: ["It’s clean.", "It’s dirty.", "It’s wet.", "It’s big."] },
        { m: "eng", i: "Elige lo contrario", q: "wet", options: ["dry", "hot", "small", "white"] }
      ]
    }
  ]
});
