/* Cuidado 1: dar de comer a Simba.
   Cada pregunta lleva «m», su asignatura (ver «materias» en ../aventura.js): el juego las alterna.
   La PRIMERA opción es la correcta; el juego las baraja. qes / oes: la pregunta / las opciones van en castellano. */
GAME.addSubject({
  id: "comida",
  name: "Dar de comer a Simba",
  hecho: "🔔 ¡Simba ya ha comido!",
  land: "La Cocina de Simba",
  icon: "🐟",
  color: "#fb8c00",
  intro: "A Simba le suenan las tripas y el cuenco está vacío. Pulgón ha escondido un cascabel en el saco de pienso. ¡Responde y llénale el cuenco!",
  ending: "¡Ñam, ñam! Simba se ha comido todo el cuenco y se relame los bigotes. ¡Cuidado hecho y un cascabel recuperado!",
  // Simba con su cuenco de comida
  premio: () => SIMBA('<path d="M24 84 H76 L70 99 H30 Z" fill="#29b6f6" stroke="#0277bd" stroke-width="1.5"/><ellipse cx="50" cy="84" rx="26" ry="5" fill="#8d5a2b"/><path d="M38 82 Q48 73 58 82 Q48 90 38 82 Z M58 82 L66 77 V87 Z" fill="#ffb74d" stroke="#e65100" stroke-width="1"/><circle cx="43" cy="81" r="1.2" fill="#222"/>'),
  levels: [
    {
      title: "El cuenco de pienso",
      questions: [
        { m: "mates", q: "Simba come 40 gramos de pienso por la mañana y 35 por la noche. ¿Cuántos gramos come al día?", options: ["75", "65", "80", "5"] },
        { m: "mates", q: "Un saco tiene 900 gramos de pienso y ya hemos gastado 250. ¿Cuántos gramos quedan?", options: ["650", "750", "1150", "550"] },
        { m: "lengua", q: "¿Cuál es el plural de «pez»?", options: ["peces", "pezes", "pezs", "peses"], tip: "Las palabras que acaban en z forman el plural con -ces." },
        { m: "lengua", q: "En «El pienso está crujiente», ¿qué palabra es un adjetivo?", options: ["crujiente", "pienso", "está", "el"] },
        { m: "val", q: "¿Cómo se dice «cuchara» en valenciano?", pic: "🥄", qes: true, options: ["cullera", "forqueta", "ganivet", "got"] },
        { m: "val", i: "Completa la frase", q: "El gat ___ peix.", options: ["menja", "menjar", "mengen", "menges"] },
        { m: "nat", q: "Los gatos son cazadores y comen sobre todo carne. Por eso son…", options: ["carnívoros", "herbívoros", "omnívoros", "insectívoros"] },
        { m: "nat", q: "¿Con qué parte de la boca mastica Simba el pienso?", options: ["con los dientes", "con la lengua", "con los labios", "con el paladar"] },
        { m: "soc", q: "¿En qué tienda se compra el pescado fresco?", options: ["en la pescadería", "en la papelería", "en la frutería", "en la ferretería"] },
        { m: "eng", i: "¿Qué es?", q: "What is it?", pic: "🐟", options: ["a fish", "a cat", "a bird", "a mouse"] }
      ]
    },
    {
      title: "Agua fresca",
      questions: [
        { m: "mates", q: "¿Cuántos mililitros hay en un litro?", options: ["1000", "100", "10", "500"] },
        { m: "mates", q: "Con una botella de agua llenamos 8 cuencos. ¿Cuántos cuencos llenamos con 3 botellas?", options: ["24", "16", "11", "32"] },
        { m: "lengua", q: "¿Qué palabra es de la familia de «agua»?", options: ["aguacero", "aguja", "águila", "aguantar"], tip: "Un aguacero es una lluvia fuerte que dura poco." },
        { m: "val", i: "Completa la frase", q: "Simba beu ___.", pic: "💧", options: ["aigua", "pa", "formatge", "arròs"] },
        { m: "nat", q: "¿Con qué recoge el agua un gato cuando bebe?", options: ["con la lengua", "con los bigotes", "con las patas", "con la nariz"] },
        { m: "nat", q: "¿A qué temperatura se convierte el agua en hielo?", pic: "🧊", options: ["a 0 grados", "a 100 grados", "a 50 grados", "a 20 grados"] },
        { m: "soc", q: "Antes de llegar al grifo de casa, el agua se limpia en una…", options: ["potabilizadora", "gasolinera", "panadería", "biblioteca"] },
        { m: "soc", q: "¿Qué gesto ahorra agua?", options: ["ducharse en vez de bañarse", "dejar el grifo abierto", "regar cuando llueve", "llenar la bañera hasta arriba"] },
        { m: "eng", i: "Completa la frase", q: "The cat is drinking ___.", pic: "💧", options: ["water", "bread", "cheese", "an apple"] },
        { m: "eng", q: "¿Cómo se dice «Tengo sed.» en inglés?", qes: true, options: ["I’m thirsty.", "I’m hungry.", "I’m sleepy.", "I’m happy."] }
      ]
    },
    {
      title: "La lista de la compra",
      questions: [
        { m: "mates", q: "Una lata de atún cuesta 2 € y compramos 6. ¿Cuánto pagamos?", options: ["12 €", "8 €", "10 €", "14 €"] },
        { m: "mates", q: "La compra cuesta 37 € y pagamos con un billete de 50 €. ¿Cuánto nos devuelven?", options: ["13 €", "23 €", "17 €", "3 €"] },
        { m: "lengua", q: "En «Compramos pienso, leche y pan», ¿para qué sirve la coma?", options: ["para separar las cosas de una lista", "para terminar la frase", "para hacer una pregunta", "para empezar un título"] },
        { m: "lengua", q: "¿Qué lista de la compra está en orden alfabético?", options: ["arroz, leche, pan", "pan, leche, arroz", "leche, arroz, pan", "arroz, pan, leche"] },
        { m: "val", q: "¿Cómo se dice «huevo» en valenciano?", pic: "🥚", qes: true, options: ["ou", "oli", "all", "os"] },
        { m: "val", i: "Elige el plural", q: "una poma → dues ___", pic: "🍎🍎", options: ["pomes", "pomas", "poma", "poms"] },
        { m: "nat", q: "¿Qué alimento viene de un animal?", options: ["el queso", "el arroz", "la lechuga", "la manzana"] },
        { m: "nat", q: "¿Qué alimento hay que guardar en la nevera para que no se estropee?", options: ["el pescado", "la sal", "el azúcar", "el arroz"] },
        { m: "soc", q: "¿Quién sale al mar a buscar los peces que compramos?", options: ["el pescador", "el panadero", "el ganadero", "el carpintero"] },
        { m: "eng", q: "¿Cómo se dice «huevos» en inglés?", pic: "🥚🥚", qes: true, options: ["eggs", "apples", "legs", "bags"] }
      ]
    },
    {
      title: "¡A comer!",
      questions: [
        { m: "mates", q: "Simba come 3 veces al día. ¿Cuántas veces come en una semana?", options: ["21", "10", "24", "18"] },
        { m: "mates", q: "Alba reparte 18 premios entre 3 gatos. ¿Cuántos le tocan a cada uno?", options: ["6", "5", "9", "15"] },
        { m: "lengua", q: "¿Qué frase está bien escrita?", options: ["Simba tiene mucha hambre.", "Simba tiene mucha ambre.", "simba tiene mucha hambre.", "Simba tiene mucha hanbre."] },
        { m: "val", i: "¿Qué significa?", q: "Bon profit!", oes: true, options: ["¡Buen provecho!", "¡Buen viaje!", "¡Buenos días!", "¡Buena suerte!"] },
        { m: "nat", q: "¿Adónde va la comida después de tragarla?", options: ["al estómago", "a los pulmones", "al corazón", "al cerebro"] },
        { m: "nat", q: "¿Qué alimento es peligroso para un gato?", options: ["el chocolate", "el pollo cocido", "el pescado cocido", "el pienso"], tip: "El chocolate es tóxico para los gatos y los perros." },
        { m: "soc", q: "Por la mañana desayunamos, a mediodía comemos y por la noche…", options: ["cenamos", "merendamos", "almorzamos", "desayunamos"] },
        { m: "soc", q: "¿A qué contenedor va la lata vacía de la comida de Simba?", pic: "🥫", options: ["al amarillo", "al azul", "al verde", "al marrón"] },
        { m: "eng", i: "Completa la frase", q: "Simba ___ fish.", options: ["likes", "like", "liking", "are"], tip: "Con he, she o it, el verbo lleva -s." },
        { m: "eng", i: "¿Qué significa?", q: "lunch", oes: true, options: ["la comida del mediodía", "el desayuno", "la cena", "la merienda"] }
      ]
    }
  ]
});
