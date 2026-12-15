/* Prueba 5: vocabulario. Sinónimos, antónimos, familias de palabras, compuestas, aumentativos y diminutivos. */
GAME.addSubject({
  id: "vocabulario",
  name: "Vocabulario",
  land: "La Carrera del Vocabulario",
  icon: "🏃‍♀️",
  color: "#8e24aa",
  intro: "¡Carrera de relevos! Cada palabra le pasa el testigo a su compañera. El Duende Tachón ha mezclado las parejas: ¡encuéntralas!",
  ending: "Las palabras cruzan la meta de la mano de sus parejas. Ardi grita por el megáfono: «¡Récord del mundo para {alba}!»",
  levels: [
    {
      title: "Sinónimos",
      questions: [
        { q: "Las palabras que significan lo mismo se llaman…", options: ["sinónimos", "antónimos", "diminutivos", "compuestas"] },
        { i: "Elige el sinónimo", q: "contento", options: ["alegre", "triste", "cansado", "enfadado"] },
        { i: "Elige el sinónimo", q: "hermoso", options: ["bonito", "feo", "pequeño", "rápido"] },
        { i: "Elige el sinónimo", q: "empezar", options: ["comenzar", "terminar", "parar", "dormir"] },
        { i: "Elige el sinónimo", q: "rápido", options: ["veloz", "lento", "alto", "flojo"] },
        { i: "Elige el sinónimo", q: "hablar", options: ["conversar", "callar", "escuchar", "correr"] },
        { i: "Elige el sinónimo", q: "regalo", options: ["obsequio", "juguete", "caja", "fiesta"] },
        { i: "Elige el sinónimo", q: "chico", options: ["muchacho", "señor", "anciano", "bebé"] },
        { i: "Elige el sinónimo", q: "asustado", options: ["miedoso", "valiente", "contento", "tranquilo"] },
        { i: "Elige el sinónimo", q: "mirar", options: ["observar", "oír", "tocar", "oler"] }
      ]
    },
    {
      title: "Antónimos",
      questions: [
        { q: "Las palabras que significan lo contrario se llaman…", options: ["antónimos", "sinónimos", "aumentativos", "compuestas"] },
        { i: "Elige el antónimo", q: "alto", options: ["bajo", "grande", "largo", "gordo"] },
        { i: "Elige el antónimo", q: "abrir", options: ["cerrar", "entrar", "subir", "romper"] },
        { i: "Elige el antónimo", q: "día", options: ["noche", "tarde", "sol", "mañana"] },
        { i: "Elige el antónimo", q: "limpio", options: ["sucio", "claro", "bonito", "nuevo"] },
        { i: "Elige el antónimo", q: "subir", options: ["bajar", "saltar", "trepar", "volar"] },
        { i: "Elige el antónimo", q: "caliente", options: ["frío", "templado", "rojo", "seco"] },
        { i: "Elige el antónimo", q: "posible", options: ["imposible", "difícil", "fácil", "rápido"] },
        { i: "Elige el antónimo", q: "ganar", options: ["perder", "jugar", "correr", "empatar"] },
        { i: "Elige el antónimo", q: "lleno", options: ["vacío", "grande", "pesado", "redondo"] }
      ]
    },
    {
      title: "Familias de palabras",
      questions: [
        { i: "¿Cuál es de la familia de «pan»?", q: "pan", options: ["panadero", "pantalón", "pantera", "panda"] },
        { i: "¿Cuál es de la familia de «flor»?", q: "flor", options: ["florero", "foca", "flojo", "flan"] },
        { i: "¿Cuál es de la familia de «mar»?", q: "mar", options: ["marinero", "marrón", "martes", "mariposa"] },
        { i: "¿Cuál es de la familia de «zapato»?", q: "zapato", options: ["zapatería", "zapallo", "zanahoria", "zarpa"] },
        { i: "¿Cuál es de la familia de «libro»?", q: "libro", options: ["librería", "libre", "liebre", "lirio"] },
        { i: "¿Cuál NO es de la familia?", q: "leche, lechero, lechuga, lechería", options: ["lechuga", "leche", "lechero", "lechería"] },
        { i: "¿Cuál NO es de la familia?", q: "jardín, jardinero, jarra, jardinería", options: ["jarra", "jardín", "jardinero", "jardinería"] },
        { q: "La persona que arregla tuberías es el…", options: ["fontanero", "panadero", "carpintero", "cartero"] },
        { q: "La tienda donde se venden frutas es la…", options: ["frutería", "panadería", "pescadería", "librería"] },
        { q: "El árbol que da naranjas es el…", pic: "🍊", options: ["naranjo", "manzano", "limonero", "olivo"] }
      ]
    },
    {
      title: "Compuestas, aumentativos y diminutivos",
      questions: [
        { i: "Palabra compuesta", q: "saca + puntas =", options: ["sacapuntas", "puntasaca", "sacapunta", "sacapuntos"] },
        { i: "Palabra compuesta", q: "para + aguas =", options: ["paraguas", "aguapara", "paragua", "paraaguas"] },
        { i: "Palabra compuesta", q: "medio + día =", options: ["mediodía", "díamedio", "mediodias", "medio-día"] },
        { q: "¿Qué palabra es compuesta?", options: ["girasol", "girar", "solar", "gira"] },
        { i: "Diminutivo", q: "perro → ___", options: ["perrito", "perrazo", "perrera", "perruno"] },
        { i: "Diminutivo", q: "casa → ___", options: ["casita", "casona", "caserío", "casero"] },
        { i: "Aumentativo", q: "gato → ___", options: ["gatazo", "gatito", "gatera", "gatuno"] },
        { i: "Aumentativo", q: "zapato → ___", options: ["zapatón", "zapatito", "zapatero", "zapatilla"] },
        { q: "«Florecilla» es un…", options: ["diminutivo", "aumentativo", "antónimo", "verbo"] },
        { q: "«Grandullón» es un…", options: ["aumentativo", "diminutivo", "sinónimo", "verbo"] }
      ]
    }
  ]
});
