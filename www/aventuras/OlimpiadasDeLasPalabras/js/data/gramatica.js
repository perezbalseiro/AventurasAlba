/* Prueba 3: gramática. Sustantivos, adjetivos, género y número, artículos y pronombres. */
GAME.addSubject({
  id: "gramatica",
  name: "Gramática",
  land: "La Piscina de la Gramática",
  icon: "🏊",
  color: "#00acc1",
  intro: "En la piscina, las palabras nadan cada una por su calle. ¡El Duende Tachón las ha mezclado! Ponlas en su sitio.",
  ending: "Cada palabra nada por su calle sin chocarse. Los nadadores salen del agua: «¡Gracias, {alba}! Ya sabemos quién es quién.»",
  levels: [
    {
      title: "Sustantivos",
      questions: [
        { q: "Las palabras que nombran personas, animales, cosas o lugares son…", options: ["sustantivos", "verbos", "adjetivos", "artículos"] },
        { i: "¿Qué palabra es un sustantivo?", q: "Elige el nombre.", options: ["pelota", "saltar", "bonito", "rápido"] },
        { i: "¿Qué palabra es un sustantivo?", q: "Elige el nombre.", options: ["colegio", "estudiar", "grande", "contento"] },
        { i: "¿Qué palabra es un sustantivo propio?", q: "Elige el nombre propio.", options: ["Alba", "niña", "prima", "amiga"] },
        { i: "¿Qué palabra es un sustantivo común?", q: "Elige el nombre común.", options: ["perro", "Alberto", "Valencia", "Turia"] },
        { q: "Un sustantivo que nombra un grupo, como «rebaño», se llama…", options: ["colectivo", "propio", "individual", "plural"] },
        { i: "Sustantivo colectivo", q: "Un grupo de abejas es un…", pic: "🐝", options: ["enjambre", "rebaño", "bosque", "manada"] },
        { i: "Sustantivo colectivo", q: "Un grupo de árboles es un…", pic: "🌳", options: ["bosque", "enjambre", "rebaño", "banco"] },
        { i: "Busca el sustantivo", q: "El gato duerme.", options: ["gato", "el", "duerme", "ninguna"] },
        { i: "Busca el sustantivo", q: "Mi bici es roja.", options: ["bici", "mi", "es", "roja"] }
      ]
    },
    {
      title: "Adjetivos",
      questions: [
        { q: "Las palabras que dicen cómo es un sustantivo son…", options: ["adjetivos", "verbos", "artículos", "sustantivos"] },
        { i: "¿Qué palabra es un adjetivo?", q: "Elige la que dice cómo es algo.", options: ["alto", "correr", "mesa", "ayer"] },
        { i: "¿Qué palabra es un adjetivo?", q: "Elige la que dice cómo es algo.", options: ["divertida", "jugar", "parque", "nosotros"] },
        { i: "Busca el adjetivo", q: "La playa es preciosa.", options: ["preciosa", "playa", "la", "es"] },
        { i: "Busca el adjetivo", q: "Tengo un perro pequeño.", options: ["pequeño", "perro", "tengo", "un"] },
        { i: "Busca el adjetivo", q: "El cielo azul brilla.", options: ["azul", "cielo", "brilla", "el"] },
        { i: "Completa con un adjetivo", q: "El elefante es muy ___.", pic: "🐘", options: ["grande", "corre", "trompa", "ayer"] },
        { i: "Completa con un adjetivo", q: "El helado está muy ___.", pic: "🍦", options: ["frío", "cuchara", "comer", "verano"] },
        { i: "Concordancia", q: "Las flores ___.", options: ["bonitas", "bonito", "bonitos", "bonita"] },
        { i: "Concordancia", q: "Unos zapatos ___.", options: ["nuevos", "nueva", "nuevo", "nuevas"] }
      ]
    },
    {
      title: "Género y número",
      questions: [
        { i: "¿Cuál es el femenino?", q: "el león", options: ["la leona", "la leóna", "la león", "la leonesa"] },
        { i: "¿Cuál es el femenino?", q: "el actor", options: ["la actriz", "la actora", "la actriza", "la actor"] },
        { i: "¿Cuál es el femenino?", q: "el caballo", options: ["la yegua", "la caballa", "la vaca", "la burra"] },
        { i: "¿Cuál es el masculino?", q: "la gallina", options: ["el gallo", "el gallino", "el pollo", "el pato"] },
        { i: "¿Cuál es el plural?", q: "el lápiz", options: ["los lápices", "los lápizes", "los lápiz", "los lápizs"] },
        { i: "¿Cuál es el plural?", q: "el ratón", options: ["los ratones", "los ratóns", "los ratónes", "los rata"] },
        { i: "¿Cuál es el plural?", q: "la flor", options: ["las flores", "las flors", "las flor", "las floras"] },
        { i: "¿Cuál es el singular?", q: "los peces", options: ["el pez", "el pece", "el peces", "el pes"] },
        { q: "La palabra «mesas» está en…", options: ["femenino plural", "masculino plural", "femenino singular", "masculino singular"] },
        { q: "La palabra «niño» está en…", options: ["masculino singular", "masculino plural", "femenino singular", "femenino plural"] }
      ]
    },
    {
      title: "Artículos y pronombres",
      questions: [
        { q: "«el», «la», «los» y «las» son…", options: ["artículos", "verbos", "adjetivos", "sustantivos"] },
        { i: "¿Qué artículo va en el hueco?", q: "___ montañas", options: ["las", "los", "la", "el"] },
        { i: "¿Qué artículo va en el hueco?", q: "___ árbol", options: ["el", "la", "las", "los"] },
        { i: "¿Qué artículo va en el hueco?", q: "___ agua", options: ["el", "la", "los", "las"], tip: "Decimos «el agua» porque empieza por a tónica, aunque es femenina: «el agua fría»." },
        { i: "¿Qué artículo va en el hueco?", q: "Vi ___ gato en el tejado.", options: ["un", "una", "unos", "unas"] },
        { q: "«yo», «tú», «él», «nosotros» son…", options: ["pronombres personales", "artículos", "adjetivos", "verbos"] },
        { i: "¿Qué pronombre sustituye?", q: "Mi hermano y yo", options: ["nosotros", "ellos", "vosotros", "él"] },
        { i: "¿Qué pronombre sustituye?", q: "Mis primos", options: ["ellos", "nosotros", "él", "vosotros"] },
        { i: "¿Qué pronombre sustituye?", q: "La abuela", options: ["ella", "él", "ellas", "yo"] },
        { i: "Completa", q: "___ vamos al cine.", options: ["Nosotros", "Yo", "Ellos", "Él"] }
      ]
    }
  ]
});
