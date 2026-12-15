/* Rincón 4: la materia. Estados de la materia, propiedades de los materiales, mezclas y cambios, las tres erres. */
GAME.addSubject({
  id: "materia",
  name: "La materia",
  land: "El Faro de la Materia",
  icon: "🗼",
  color: "#8e24aa",
  intro: "El farero guarda en su faro objetos de todos los materiales, pero el Pirata Plasticón le ha llenado la escalera de basura. ¡Ayúdale a ordenarlo y reciclarlo!",
  ending: "La escalera del faro brilla limpia y cada cosa está en su contenedor. El farero enciende la luz: «¡Gracias, {alba}! Ahora los barcos te verán desde lejos.»",
  levels: [
    {
      title: "Sólido, líquido y gas",
      questions: [
        { q: "El agua del mar está en estado…", pic: "🌊", options: ["líquido", "sólido", "gaseoso", "eléctrico"] },
        { q: "El hielo es agua en estado…", pic: "🧊", options: ["sólido", "líquido", "gaseoso", "caliente"] },
        { q: "El vapor que sale de la olla es agua en estado…", options: ["gaseoso", "sólido", "líquido", "helado"] },
        { q: "Cuando el hielo se convierte en agua decimos que se…", options: ["funde", "evapora", "congela", "quema"] },
        { q: "Cuando el agua se convierte en hielo decimos que se…", options: ["congela", "funde", "evapora", "derrite"] },
        { q: "Cuando el agua se convierte en vapor decimos que se…", options: ["evapora", "congela", "funde", "solidifica"] },
        { q: "¿Qué es un sólido?", options: ["una piedra", "el zumo", "el aire", "el aceite"] },
        { q: "¿Qué es un gas?", options: ["el aire", "la arena", "la leche", "la madera"] },
        { q: "Los líquidos toman la forma…", options: ["del recipiente", "de una pelota", "de un cubo siempre", "que quieren"] },
        { q: "Si dejas un cubito de hielo al sol, se…", options: ["derrite", "hace más grande", "congela más", "convierte en piedra"] }
      ]
    },
    {
      title: "Propiedades de los materiales",
      questions: [
        { q: "Un material que deja pasar la luz es…", options: ["transparente", "opaco", "duro", "blando"] },
        { q: "El cristal de una ventana es…", pic: "🪟", options: ["transparente", "opaco", "elástico", "blando"] },
        { q: "Un material que no deja pasar la luz es…", options: ["opaco", "transparente", "líquido", "flexible"] },
        { q: "Una goma elástica, cuando la estiras y la sueltas…", options: ["vuelve a su forma", "se rompe siempre", "se derrite", "desaparece"] },
        { q: "¿Qué material es muy duro?", options: ["el hierro", "la plastilina", "el algodón", "la esponja"] },
        { q: "¿De qué material es una camiseta?", pic: "👕", options: ["tela", "metal", "piedra", "cristal"] },
        { q: "La madera se obtiene de…", options: ["los árboles", "las rocas", "el petróleo", "los animales"] },
        { q: "El plástico se fabrica a partir del…", options: ["petróleo", "algodón", "agua del mar", "trigo"] },
        { q: "La lana se obtiene de…", pic: "🐑", options: ["las ovejas", "los árboles", "las piedras", "las vacas"] },
        { q: "Un material que flota en el agua es…", options: ["el corcho", "el hierro", "la piedra", "el plomo"] }
      ]
    },
    {
      title: "Mezclas y cambios",
      questions: [
        { q: "Si echas azúcar en la leche caliente y remueves, el azúcar se…", options: ["disuelve", "congela", "evapora", "quema"] },
        { q: "Si mezclas agua y aceite…", options: ["el aceite queda encima", "se hacen leche", "el aceite se hunde", "se convierten en hielo"] },
        { q: "Si mezclas arena y agua, ¿qué pasa con la arena?", pic: "🏖️", options: ["se queda en el fondo", "desaparece", "se disuelve", "flota"] },
        { q: "Para separar arena y agua podemos usar…", options: ["un colador con un filtro", "un imán", "una tijera", "un termómetro"] },
        { q: "Para separar clavos de hierro y arena podemos usar…", pic: "🧲", options: ["un imán", "agua", "una cuchara de madera", "una linterna"] },
        { q: "Cuando quemamos un papel, se convierte en…", options: ["ceniza", "madera", "agua", "plástico"] },
        { q: "Un clavo de hierro que se deja mucho tiempo con agua se…", options: ["oxida", "derrite", "hace transparente", "convierte en madera"] },
        { q: "El agua del mar tiene sal disuelta. Si se evapora el agua, queda…", options: ["la sal", "el azúcar", "arena", "nada"] },
        { q: "Al hornear una tarta, la masa…", pic: "🎂", options: ["se transforma y no vuelve atrás", "vuelve a ser huevos y harina", "se congela", "se hace líquida"] },
        { q: "Para que el agua hierva hay que…", options: ["calentarla", "enfriarla", "agitarla", "taparla con hielo"] }
      ]
    },
    {
      title: "Reciclar: las tres erres",
      questions: [
        { q: "Las tres erres son: reducir, reutilizar y…", options: ["reciclar", "romper", "regalar", "repetir"] },
        { q: "Las botellas de plástico y las latas van al contenedor…", pic: "🥫", options: ["amarillo", "azul", "verde", "marrón"] },
        { q: "El papel y el cartón van al contenedor…", pic: "📦", options: ["azul", "amarillo", "verde", "gris"] },
        { q: "Las botellas de vidrio van al contenedor…", pic: "🍾", options: ["verde", "amarillo", "azul", "marrón"] },
        { q: "Las pieles de fruta y los restos de comida van al contenedor…", pic: "🍌", options: ["marrón", "azul", "amarillo", "verde"] },
        { q: "Usar una bolsa de tela muchas veces es…", options: ["reutilizar", "reciclar", "tirar", "romper"] },
        { q: "Cerrar el grifo mientras te lavas los dientes es…", pic: "🚰", options: ["reducir", "reciclar", "reutilizar", "malgastar"] },
        { q: "Las pilas gastadas se llevan…", pic: "🔋", options: ["a un punto de recogida", "al mar", "al contenedor verde", "a la arena"] },
        { q: "Si tiramos plástico al mar, los animales…", options: ["pueden comérselo y enfermar", "se ponen contentos", "lo reciclan", "no lo notan"] },
        { q: "Cuando nos vamos de la playa, la basura…", options: ["nos la llevamos a la papelera", "la enterramos en la arena", "la tiramos al agua", "la dejamos en la toalla"] }
      ]
    }
  ]
});
