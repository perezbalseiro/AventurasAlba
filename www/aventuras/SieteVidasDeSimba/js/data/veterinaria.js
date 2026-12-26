/* Cuidado 4: llevar a Simba a la veterinaria. Mismo formato que comida.js. */
GAME.addSubject({
  id: "veterinaria",
  name: "Ir a la veterinaria",
  hecho: "🔔 ¡Simba está sanísimo!",
  land: "La Clínica Veterinaria",
  icon: "🩺",
  color: "#26a69a",
  intro: "Hoy toca revisión. Simba va en su transportín y Alba le da la patita para que no tenga miedo. ¡Pulgón ha escondido un cascabel en la clínica!",
  ending: "La veterinaria dice que Simba está sano y fuerte, y que ha sido muy valiente. ¡De premio, un cascabel y un mimo detrás de las orejas!",
  // Simba con el fonendoscopio y un corazón
  premio: () => SIMBA('<path d="M32 62 Q28 86 46 90 M68 62 Q72 86 54 90" stroke="#455a64" stroke-width="2.6" fill="none" stroke-linecap="round"/><circle cx="50" cy="91" r="6" fill="#cfd8dc" stroke="#455a64" stroke-width="2"/><path d="M88 34 C80 26 76 20 82 16 C86 14 88 18 88 20 C88 18 91 14 95 16 C100 20 96 26 88 34 Z" fill="#ef5350"/>'),
  levels: [
    {
      title: "La sala de espera",
      questions: [
        { m: "mates", q: "Son las 4:00 y la cita de Simba es a las 4:30. ¿Cuántos minutos faltan?", options: ["30", "20", "15", "40"] },
        { m: "mates", q: "En la sala hay 6 perros, 4 gatos y 2 conejos. ¿Cuántos animales hay?", options: ["12", "10", "11", "14"] },
        { m: "lengua", q: "¿Cuál está bien escrita?", options: ["veterinaria", "beterinaria", "veterinarea", "veterinarria"] },
        { m: "lengua", q: "¿Qué palabra es de la familia de «animal»?", options: ["animalito", "ánimo", "anillo", "amigo"] },
        { m: "val", i: "Elige el animal", q: "Quin animal fa «bub, bub»?", options: ["el gos", "el gat", "el pardal", "la vaca"], tip: "En valenciano, los perros hacen «bub, bub»." },
        { m: "val", i: "Elige el plural", q: "un gat → tres ___", pic: "🐱🐱🐱", options: ["gats", "gates", "gat", "gatos"] },
        { m: "nat", q: "¿Qué animal de la sala de espera es un mamífero?", options: ["el conejo", "el loro", "la tortuga", "el pez"] },
        { m: "nat", q: "¿Cómo se desplaza una serpiente?", pic: "🐍", options: ["reptando", "volando", "saltando", "galopando"] },
        { m: "soc", q: "¿Quién cura a los animales enfermos?", options: ["la veterinaria", "la dentista", "la maestra", "la alcaldesa"] },
        { m: "eng", i: "¿Qué significa?", q: "rabbit", oes: true, options: ["conejo", "ratón", "perro", "caballo"] }
      ]
    },
    {
      title: "¿Cuánto pesa Simba?",
      questions: [
        { m: "mates", q: "Simba pesa 5 kilos. ¿Cuántos gramos son?", options: ["5000", "500", "50", "5"] },
        { m: "mates", q: "Un gatito pesa 1 kilo y Simba pesa 5. ¿Cuántos kilos más pesa Simba?", options: ["4", "6", "5", "3"] },
        { m: "lengua", q: "¿Qué es lo contrario de «pesado»?", options: ["ligero", "grande", "fuerte", "lento"] },
        { m: "val", q: "¿Cómo se dice «pequeño» en valenciano?", qes: true, options: ["xicotet", "gran", "alt", "fort"] },
        { m: "nat", q: "¿Con qué instrumento sabemos cuánto pesa Simba?", options: ["con una báscula", "con un termómetro", "con una regla", "con un reloj"] },
        { m: "nat", q: "¿De qué se alimenta un gatito recién nacido?", options: ["de la leche de su madre", "de pienso", "de pescado", "de hierba"] },
        { m: "soc", q: "¿Dónde apuntamos el día de la próxima cita?", options: ["en el calendario", "en el mapa", "en la brújula", "en el termómetro"] },
        { m: "soc", q: "¿A qué número de teléfono llamamos en una emergencia?", options: ["al 112", "al 100", "al 999", "al 123"] },
        { m: "eng", i: "Elige lo contrario", q: "big", options: ["small", "long", "red", "happy"] },
        { m: "eng", q: "¿Cómo se dice «Es un gato grande.» en inglés?", qes: true, options: ["It’s a big cat.", "It’s a small cat.", "It’s a big dog.", "It’s a cat big."], tip: "En inglés, el adjetivo va delante: a big cat." }
      ]
    },
    {
      title: "La revisión",
      questions: [
        { m: "mates", q: "El corazón de Simba late 3 veces en un segundo. ¿Cuántas veces late en 10 segundos?", options: ["30", "13", "33", "300"] },
        { m: "mates", q: "La veterinaria ha visto 14 animales por la mañana y 17 por la tarde. ¿Cuántos ha visto hoy?", options: ["31", "21", "30", "3"] },
        { m: "lengua", q: "¿Qué palabra lleva la fuerza en la última sílaba?", options: ["corazón", "pata", "médico", "bigote"] },
        { m: "lengua", q: "En «La veterinaria mira las orejas de Simba», ¿cuál es el verbo?", options: ["mira", "veterinaria", "orejas", "las"] },
        { m: "val", q: "¿Cómo se dice «ojo» en valenciano?", pic: "👁️", qes: true, options: ["ull", "nas", "dent", "peu"] },
        { m: "val", i: "¿Qué significa?", q: "Em fa mal la panxa.", oes: true, options: ["Me duele la barriga.", "Me duele la cabeza.", "Tengo hambre.", "Tengo sueño."] },
        { m: "nat", q: "¿Con qué aparato escucha la veterinaria el corazón de Simba?", pic: "🩺", options: ["con el fonendoscopio", "con el microscopio", "con el telescopio", "con el termómetro"], tip: "También se llama estetoscopio." },
        { m: "nat", q: "¿Dónde está el cerebro?", options: ["en la cabeza", "en la barriga", "en el pecho", "en la espalda"] },
        { m: "soc", q: "¿Cómo hay que estar en una sala de espera?", options: ["tranquilos y esperando el turno", "corriendo y gritando", "colándose los primeros", "con la música muy alta"] },
        { m: "eng", i: "¿Qué parte del cuerpo es?", q: "Choose the word.", pic: "👃", options: ["nose", "ear", "hand", "foot"] }
      ]
    },
    {
      title: "La vacuna",
      questions: [
        { m: "mates", q: "Simba se vacuna 2 veces al año. ¿Cuántas vacunas se pone en 8 años?", options: ["16", "10", "8", "18"] },
        { m: "mates", q: "La visita cuesta 25 € y la vacuna, 20 €. ¿Cuánto cuesta todo?", options: ["45 €", "55 €", "40 €", "5 €"] },
        { m: "lengua", q: "¿Qué signo falta al principio de «___Has sido muy valiente!»?", options: ["¡", "¿", "«", "!"] },
        { m: "val", q: "¿Cómo se dice «hasta luego» en valenciano?", qes: true, options: ["fins després", "bon dia", "moltes gràcies", "per favor"] },
        { m: "nat", q: "¿Para qué sirven las vacunas?", options: ["para protegernos de enfermedades", "para crecer más", "para correr más", "para ver mejor"] },
        { m: "nat", q: "¿Qué tipo de animal es una pulga como Pulgón?", options: ["un insecto", "un reptil", "un ave", "un anfibio"] },
        { m: "soc", q: "¿Dónde compramos las medicinas?", options: ["en la farmacia", "en la panadería", "en la librería", "en la pescadería"] },
        { m: "soc", q: "¿Para qué sirve el microchip de Simba?", options: ["para encontrar a su familia si se pierde", "para que aprenda a hablar", "para que coma menos", "para que corra más rápido"] },
        { m: "eng", i: "¿A qué pregunta responde?", q: "I’m fine, thank you.", options: ["How are you?", "How old are you?", "What’s your name?", "Where are you?"] },
        { m: "eng", i: "¿Qué significa?", q: "Simba is a good cat.", oes: true, options: ["Simba es un buen gato.", "Simba es un gato grande.", "Simba es un gato negro.", "Simba tiene un gato."] }
      ]
    }
  ]
});
