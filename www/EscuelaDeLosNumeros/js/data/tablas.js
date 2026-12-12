/* Aula 3: la multiplicación. Tablas del 2 al 10, multiplicar por una cifra, doble y triple, problemas. */
GAME.addSubject({
  id: "tablas",
  name: "Multiplicar",
  land: "El Comedor de las Tablas",
  icon: "✖️",
  color: "#fb8c00",
  intro: "En el comedor, Borratón ha borrado las tablas de multiplicar del mantel. ¡Sin ellas nadie sabe cuántas croquetas tocan!",
  ending: "Las tablas vuelven a dibujarse en el mantel. La cocinera reparte las croquetas sin equivocarse: «¡Qué bien multiplicas, {alba}!»",
  levels: [
    {
      title: "Tablas del 2, 3, 4 y 5",
      questions: [
        { q: "2 × 7 =", options: ["14", "12", "16", "9"] },
        { q: "3 × 6 =", options: ["18", "16", "21", "9"] },
        { q: "4 × 8 =", options: ["32", "28", "36", "24"] },
        { q: "5 × 9 =", options: ["45", "40", "54", "50"] },
        { q: "3 × 9 =", options: ["27", "24", "29", "36"] },
        { q: "4 × 6 =", options: ["24", "20", "26", "28"] },
        { q: "5 × 7 =", options: ["35", "30", "40", "57"] },
        { q: "2 × 10 =", options: ["20", "12", "210", "10"] },
        { i: "¿Cuántas ruedas hay?", q: "3 bicicletas, cada una con 2 ruedas", pic: "🚲🚲🚲", options: ["6", "5", "8", "3"] },
        { i: "¿Cuántas patas hay?", q: "4 perros, cada uno con 4 patas", pic: "🐕🐕🐕🐕", options: ["16", "12", "8", "20"] }
      ]
    },
    {
      title: "Tablas del 6, 7, 8 y 9",
      questions: [
        { q: "6 × 7 =", options: ["42", "36", "48", "49"] },
        { q: "7 × 8 =", options: ["56", "54", "64", "48"] },
        { q: "8 × 9 =", options: ["72", "81", "64", "63"] },
        { q: "9 × 6 =", options: ["54", "56", "45", "63"] },
        { q: "7 × 7 =", options: ["49", "47", "42", "56"] },
        { q: "6 × 8 =", options: ["48", "46", "42", "56"] },
        { q: "9 × 9 =", options: ["81", "72", "99", "89"] },
        { q: "8 × 4 =", options: ["32", "36", "24", "28"] },
        { i: "Completa", q: "7 × ___ = 63", options: ["9", "8", "7", "6"] },
        { i: "Completa", q: "___ × 6 = 36", options: ["6", "5", "7", "8"] }
      ]
    },
    {
      title: "Multiplicar por una cifra",
      questions: [
        { q: "23 × 3 =", options: ["69", "66", "96", "59"] },
        { q: "41 × 2 =", options: ["82", "84", "62", "81"] },
        { q: "15 × 4 =", options: ["60", "45", "64", "54"] },
        { q: "32 × 5 =", options: ["160", "150", "165", "175"] },
        { q: "124 × 2 =", options: ["248", "246", "224", "268"] },
        { q: "10 × 8 =", options: ["80", "18", "88", "800"] },
        { q: "100 × 6 =", options: ["600", "60", "106", "6000"] },
        { q: "213 × 3 =", options: ["639", "636", "693", "629"] },
        { q: "25 × 4 =", options: ["100", "90", "120", "75"] },
        { i: "Propiedad conmutativa", q: "Si 6 × 4 = 24, entonces 4 × 6 =", options: ["24", "10", "46", "20"], tip: "El orden de los factores no cambia el resultado." }
      ]
    },
    {
      title: "Doble, triple y problemas",
      questions: [
        { q: "¿Cuál es el doble de 35?", options: ["70", "65", "37", "105"] },
        { q: "¿Cuál es el triple de 8?", options: ["24", "16", "11", "32"] },
        { q: "¿Cuál es el doble de 150?", options: ["300", "250", "152", "350"] },
        { q: "¿Cuál es el triple de 20?", options: ["60", "40", "23", "80"] },
        { q: "Una caja tiene 6 huevos. ¿Cuántos huevos hay en 5 cajas?", pic: "🥚", options: ["30", "11", "25", "36"] },
        { q: "Alba compra 3 cuentos de 7 € cada uno. ¿Cuánto paga?", options: ["21 €", "10 €", "24 €", "17 €"] },
        { q: "En clase hay 4 filas con 6 mesas cada una. ¿Cuántas mesas hay?", options: ["24", "10", "20", "28"] },
        { q: "Una araña tiene 8 patas. ¿Cuántas patas tienen 3 arañas?", pic: "🕷️🕷️🕷️", options: ["24", "11", "16", "32"] },
        { q: "Una semana tiene 7 días. ¿Cuántos días son 4 semanas?", options: ["28", "11", "21", "35"] },
        { q: "Cada bolsa lleva 9 caramelos. ¿Cuántos caramelos hay en 6 bolsas?", options: ["54", "15", "45", "63"] }
      ]
    }
  ]
});
