/* Aula 4: la división (repartos), mitad, tercio y cuarto, y problemas de repartir. */
GAME.addSubject({
  id: "repartos",
  name: "Dividir y fracciones",
  land: "La Biblioteca de los Repartos",
  icon: "➗",
  color: "#8e24aa",
  intro: "En la biblioteca hay que repartir los libros en las estanterías, pero Borratón ha borrado los carteles. ¡Reparte en partes iguales!",
  ending: "Cada estantería tiene sus libros bien repartidos. La bibliotecaria sonríe: «¡Ni uno de más ni uno de menos! Gracias, {alba}.»",
  levels: [
    {
      title: "Repartir en partes iguales",
      questions: [
        { q: "Reparte 12 caramelos entre 3 niños. ¿Cuántos le tocan a cada uno?", pic: "🍬", options: ["4", "3", "6", "9"] },
        { q: "Reparte 10 globos entre 2 amigas. ¿Cuántos le tocan a cada una?", pic: "🎈", options: ["5", "8", "2", "12"] },
        { q: "Reparte 20 cromos entre 4 primos. ¿Cuántos le tocan a cada uno?", options: ["5", "4", "16", "6"] },
        { q: "Reparte 18 fresas en 6 platos. ¿Cuántas van en cada plato?", pic: "🍓", options: ["3", "4", "12", "2"] },
        { q: "Reparte 15 lápices en 5 botes. ¿Cuántos van en cada bote?", pic: "✏️", options: ["3", "5", "10", "4"] },
        { i: "¿Cuántas hay en cada grupo?", q: "8 manzanas en 2 grupos iguales", pic: "🍎🍎🍎🍎🍎🍎🍎🍎", options: ["4", "2", "6", "8"] },
        { i: "¿Cuántas hay en cada grupo?", q: "9 estrellas en 3 grupos iguales", pic: "⭐⭐⭐⭐⭐⭐⭐⭐⭐", options: ["3", "6", "9", "4"] },
        { q: "Si reparto 7 galletas entre 2 niños, a cada uno le tocan 3. ¿Cuántas sobran?", pic: "🍪", options: ["1", "0", "2", "3"], tip: "Lo que sobra en un reparto se llama «resto»." },
        { q: "En una división exacta, el resto es…", options: ["0", "1", "el divisor", "el cociente"] },
        { q: "Si reparto 13 cromos entre 4 amigos, ¿cuántos sobran?", options: ["1", "3", "0", "4"], tip: "4 × 3 = 12, y de 12 a 13 sobra 1." }
      ]
    },
    {
      title: "Dividir con las tablas",
      questions: [
        { q: "24 ÷ 6 =", options: ["4", "3", "6", "18"] },
        { q: "35 ÷ 5 =", options: ["7", "6", "5", "30"] },
        { q: "42 ÷ 7 =", options: ["6", "7", "8", "5"] },
        { q: "56 ÷ 8 =", options: ["7", "6", "8", "9"] },
        { q: "81 ÷ 9 =", options: ["9", "8", "7", "72"] },
        { q: "16 ÷ 2 =", options: ["8", "6", "14", "4"] },
        { q: "30 ÷ 3 =", options: ["10", "9", "27", "33"] },
        { q: "48 ÷ 6 =", options: ["8", "7", "9", "6"] },
        { i: "Partes de la división", q: "En 20 ÷ 4 = 5, el 5 es el…", options: ["cociente", "dividendo", "divisor", "resto"] },
        { i: "La prueba de la división", q: "Si 27 ÷ 3 = 9, entonces 9 × 3 =", options: ["27", "12", "30", "24"] }
      ]
    },
    {
      title: "Mitad, tercio y cuarto",
      questions: [
        { q: "¿Cuál es la mitad de 18?", options: ["9", "8", "36", "6"] },
        { q: "¿Cuál es la mitad de 50?", options: ["25", "20", "100", "30"] },
        { q: "¿Cuál es la tercera parte de 12?", options: ["4", "3", "6", "36"] },
        { q: "¿Cuál es la cuarta parte de 20?", options: ["5", "4", "10", "80"] },
        { i: "Fracciones", q: "Una pizza partida en 4 trozos iguales: cada trozo es…", pic: "🍕", options: ["un cuarto", "un medio", "un tercio", "un quinto"] },
        { i: "Fracciones", q: "¿Cómo se lee 1/2?", options: ["un medio", "un doble", "un cuarto", "uno y dos"] },
        { i: "Fracciones", q: "¿Cómo se lee 3/4?", options: ["tres cuartos", "cuatro tercios", "tres medios", "tres y cuatro"] },
        { i: "Fracciones", q: "En 2/5, el número de abajo (5) se llama…", options: ["denominador", "numerador", "cociente", "resto"], tip: "El denominador dice en cuántas partes iguales se divide la unidad." },
        { q: "¿Cuántos medios hay en una unidad?", options: ["2", "1", "4", "3"] },
        { q: "Media hora son…", options: ["30 minutos", "50 minutos", "15 minutos", "60 minutos"] }
      ]
    },
    {
      title: "Problemas de repartir",
      questions: [
        { q: "Hay 28 niños y se hacen equipos de 7. ¿Cuántos equipos salen?", options: ["4", "3", "21", "5"] },
        { q: "Alba tiene 36 cuentas para 4 pulseras iguales. ¿Cuántas cuentas lleva cada pulsera?", options: ["9", "8", "32", "6"] },
        { q: "40 pasteles se ponen en bandejas de 10. ¿Cuántas bandejas se llenan?", pic: "🧁", options: ["4", "30", "5", "10"] },
        { q: "Un paquete de 24 rotuladores se reparte entre 3 mesas. ¿Cuántos tiene cada mesa?", options: ["8", "7", "21", "6"] },
        { q: "Mamá reparte 45 € entre sus 5 sobrinos. ¿Cuánto le da a cada uno?", options: ["9 €", "8 €", "40 €", "10 €"] },
        { q: "Hay 63 sillas en 9 filas iguales. ¿Cuántas sillas hay en cada fila?", options: ["7", "6", "8", "54"] },
        { q: "Un granjero coloca 30 huevos en cajas de 6. ¿Cuántas cajas necesita?", pic: "🥚", options: ["5", "6", "24", "4"] },
        { q: "Alba lee 8 páginas cada día. ¿Cuántos días tarda en leer 64 páginas?", options: ["8", "7", "56", "9"] },
        { q: "Un coche tiene 4 ruedas. Si hay 32 ruedas, ¿cuántos coches hay?", pic: "🚗", options: ["8", "7", "28", "9"] },
        { q: "Tengo 50 cromos y los reparto a partes iguales entre 2 amigos. ¿Cuántos le doy a cada uno?", options: ["25", "48", "20", "100"] }
      ]
    }
  ]
});
