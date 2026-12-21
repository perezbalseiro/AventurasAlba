/* Prueba 6: la oración. Sujeto y predicado, tipos de oración, signos de puntuación, orden alfabético y diccionario. */
GAME.addSubject({
  id: "oraciones",
  name: "Oraciones y diccionario",
  land: "El Podio de las Oraciones",
  icon: "🏆",
  color: "#e53935",
  intro: "¡La última prueba! En el podio, el Duende Tachón ha desordenado las frases y ha escondido los signos. ¡Gana la final!",
  ending: "El Duende Tachón se quita el gorro: «Me rindo, {alba}. Escribes mejor que yo». Y {alba} sube a lo más alto del podio con todas sus medallas.",
  levels: [
    {
      title: "Sujeto y predicado",
      questions: [
        { q: "La parte de la oración que dice quién hace la acción es el…", options: ["sujeto", "predicado", "verbo", "punto"] },
        { q: "La parte de la oración que dice lo que se hace es el…", options: ["predicado", "sujeto", "artículo", "adjetivo"] },
        { i: "¿Cuál es el sujeto?", q: "Mi gato come pienso.", options: ["Mi gato", "come pienso", "pienso", "come"] },
        { i: "¿Cuál es el sujeto?", q: "Los niños juegan en el patio.", options: ["Los niños", "juegan en el patio", "el patio", "juegan"] },
        { i: "¿Cuál es el sujeto?", q: "La profesora explica la lección.", options: ["La profesora", "explica la lección", "la lección", "explica"] },
        { i: "¿Cuál es el predicado?", q: "Alba canta una canción.", options: ["canta una canción", "Alba", "una canción", "Alba canta"] },
        { i: "¿Cuál es el predicado?", q: "El sol calienta la arena.", options: ["calienta la arena", "El sol", "la arena", "El sol calienta"] },
        { i: "¿Cuál es el predicado?", q: "Mis primas viven en Valencia.", options: ["viven en Valencia", "Mis primas", "en Valencia", "Mis primas viven"] },
        { i: "Elige la frase bien ordenada", q: "parque / juega / Alba / en el", options: ["Alba juega en el parque.", "Juega parque Alba en el.", "En el Alba juega parque.", "Parque en el juega Alba."] },
        { i: "Elige la frase bien ordenada", q: "la luna / brilla / de noche", options: ["La luna brilla de noche.", "Brilla noche la de luna.", "De la luna noche brilla.", "Noche la brilla luna de."] }
      ]
    },
    {
      title: "Tipos de oración",
      questions: [
        { i: "¿Qué tipo de oración es?", q: "¿Cómo te llamas?", options: ["interrogativa", "exclamativa", "enunciativa"] },
        { i: "¿Qué tipo de oración es?", q: "¡Qué día tan bonito!", options: ["exclamativa", "interrogativa", "enunciativa"] },
        { i: "¿Qué tipo de oración es?", q: "Hoy hace sol.", options: ["enunciativa", "interrogativa", "exclamativa"] },
        { i: "¿Qué tipo de oración es?", q: "¿Vienes a mi cumpleaños?", options: ["interrogativa", "exclamativa", "enunciativa"] },
        { i: "¿Qué tipo de oración es?", q: "¡Hemos ganado!", options: ["exclamativa", "interrogativa", "enunciativa"] },
        { q: "Una oración que pregunta algo se llama…", options: ["interrogativa", "exclamativa", "afirmativa", "negativa"] },
        { i: "¿Afirmativa o negativa?", q: "No me gustan las espinacas.", options: ["negativa", "afirmativa"] },
        { i: "¿Afirmativa o negativa?", q: "Me encanta bailar.", options: ["afirmativa", "negativa"] },
        { i: "Transforma en negativa", q: "Alba tiene frío.", options: ["Alba no tiene frío.", "Alba tiene mucho frío.", "¿Alba tiene frío?", "¡Alba tiene frío!"] },
        { i: "Transforma en pregunta", q: "Tu perro es grande.", options: ["¿Tu perro es grande?", "¡Tu perro es grande!", "Tu perro no es grande.", "Tu perro es grande."] }
      ]
    },
    {
      title: "Signos de puntuación",
      questions: [
        { q: "Al final de una oración se pone…", options: ["un punto", "una coma", "una tilde", "un guion"] },
        { q: "Para separar las palabras de una lista usamos…", options: ["la coma", "el punto", "la tilde", "la interrogación"] },
        { i: "¿Qué frase está bien escrita?", q: "Fíjate en los signos.", options: ["¿Qué hora es?", "Qué hora es?", "¿Qué hora es¿", "?Qué hora es?"], tip: "En castellano, las preguntas llevan signo al principio y al final: ¿…?" },
        { i: "¿Qué frase está bien escrita?", q: "Fíjate en los signos.", options: ["¡Feliz cumpleaños!", "Feliz cumpleaños!", "¡Feliz cumpleaños¡", "!Feliz cumpleaños!"] },
        { i: "¿Qué frase está bien escrita?", q: "Fíjate en las comas.", options: ["Compré peras, uvas y fresas.", "Compré, peras uvas y fresas.", "Compré peras uvas, y fresas.", "Compré peras uvas y, fresas."] },
        { q: "Los signos ¿ ? se llaman…", options: ["signos de interrogación", "signos de exclamación", "comillas", "paréntesis"] },
        { q: "Los signos ¡ ! se llaman…", options: ["signos de exclamación", "signos de interrogación", "puntos suspensivos", "guiones"] },
        { q: "En los diálogos, antes de lo que dice cada personaje se pone…", options: ["una raya", "una coma", "una tilde", "un punto"] },
        { q: "Los tres puntitos ( … ) se llaman…", options: ["puntos suspensivos", "dos puntos", "punto y aparte", "punto final"] },
        { q: "Al terminar un párrafo y empezar otro se pone…", options: ["punto y aparte", "punto y seguido", "coma", "punto y coma"] }
      ]
    },
    {
      title: "Orden alfabético y diccionario",
      questions: [
        { q: "¿Cuántas letras tiene el abecedario español?", options: ["27", "26", "30", "24"], tip: "Son 27 letras, con la ñ." },
        { q: "¿Qué letra va después de la n?", options: ["ñ", "o", "m", "p"] },
        { q: "¿Qué letra va antes de la h?", options: ["g", "i", "f", "j"] },
        { i: "Orden alfabético", q: "¿Qué palabra va primero?", options: ["ardilla", "búho", "conejo", "delfín"] },
        { i: "Orden alfabético", q: "¿Qué palabra va primero?", options: ["mano", "mesa", "mono", "muela"] },
        { i: "Orden alfabético", q: "¿Qué palabra va la última?", options: ["zorro", "tigre", "vaca", "oso"] },
        { i: "Orden alfabético", q: "¿Qué fila está bien ordenada?", options: ["casa, perro, sol", "sol, casa, perro", "perro, casa, sol", "casa, sol, perro"] },
        { q: "En el diccionario, las palabras están ordenadas…", options: ["por orden alfabético", "por tamaño", "por colores", "al azar"] },
        { q: "En el diccionario, los verbos aparecen en…", options: ["infinitivo", "pasado", "futuro", "plural"] },
        { i: "¿Cómo aparece en el diccionario?", q: "gatitas", options: ["gato", "gatitas", "gatas", "gatita"], tip: "En el diccionario los sustantivos aparecen en masculino singular." }
      ]
    }
  ]
});
