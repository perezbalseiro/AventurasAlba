/* Aula 1: números hasta el 99.999, valor posicional, comparar y ordenar, pares e impares, series. */
GAME.addSubject({
  id: "numeros",
  name: "Los números",
  land: "El Aula de los Números",
  icon: "🔢",
  color: "#1e88e5",
  intro: "Borratón ha borrado las cifras de los cuadernos. ¡Ayuda a los números a volver a su casilla!",
  ending: "Los cuadernos vuelven a llenarse de cifras ordenaditas. Ábaco aplaude con las alas: «¡Uh, uh! ¡Qué buena vista tienes para los números!»",
  levels: [
    {
      title: "Unidades, decenas y centenas",
      questions: [
        { i: "¿Cuántas decenas hay?", q: "En el número 47 hay…", options: ["4 decenas", "7 decenas", "47 decenas", "40 decenas"] },
        { i: "Valor de la cifra", q: "En 538, ¿qué vale el 5?", options: ["500", "50", "5", "5000"] },
        { i: "Valor de la cifra", q: "En 362, ¿qué vale el 6?", options: ["60", "6", "600", "6000"] },
        { i: "¿Qué número es?", q: "3 centenas, 4 decenas y 2 unidades", options: ["342", "324", "432", "3042"] },
        { i: "¿Qué número es?", q: "7 centenas y 5 unidades", options: ["705", "750", "75", "7005"] },
        { i: "Descompón", q: "641 = 600 + ___ + 1", options: ["40", "4", "400", "14"] },
        { q: "¿Cuántas unidades son 1 decena?", options: ["10", "100", "1", "1000"] },
        { q: "¿Cuántas decenas son 1 centena?", options: ["10", "100", "1", "5"] },
        { i: "¿Cómo se escribe?", q: "novecientos ocho", options: ["908", "980", "98", "9008"] },
        { i: "¿Cómo se lee?", q: "416", options: ["cuatrocientos dieciséis", "cuatrocientos sesenta", "cuarenta y dieciséis", "cuatro mil dieciséis"] }
      ]
    },
    {
      title: "Números de cuatro y cinco cifras",
      questions: [
        { i: "¿Cómo se escribe?", q: "dos mil trescientos cuarenta", options: ["2340", "2304", "23.040", "2034"] },
        { i: "¿Cómo se escribe?", q: "cinco mil seis", options: ["5006", "5060", "5600", "506"] },
        { i: "¿Cómo se lee?", q: "7250", options: ["siete mil doscientos cincuenta", "setecientos veinticinco", "siete mil veinticinco", "setenta y dos mil cincuenta"] },
        { i: "Valor de la cifra", q: "En 4813, ¿qué vale el 4?", options: ["4000", "400", "40", "4"] },
        { i: "¿Qué número es?", q: "2 unidades de millar, 0 centenas, 9 decenas y 1 unidad", options: ["2091", "2901", "2190", "291"] },
        { i: "¿Cómo se escribe?", q: "doce mil quinientos", options: ["12.500", "1250", "12.050", "125.000"] },
        { i: "Valor de la cifra", q: "En 36.204, ¿qué vale el 3?", options: ["30.000", "3000", "300", "3"] },
        { q: "¿Cuántas unidades son 1 unidad de millar?", options: ["1000", "100", "10", "10.000"] },
        { i: "Descompón", q: "5372 = 5000 + 300 + ___ + 2", options: ["70", "7", "700", "7000"] },
        { i: "¿Cómo se lee?", q: "20.019", options: ["veinte mil diecinueve", "dos mil diecinueve", "veinte mil ciento nueve", "doscientos diecinueve"] }
      ]
    },
    {
      title: "Comparar y ordenar",
      questions: [
        { i: "¿Qué signo va en el hueco?", q: "458 ___ 485", options: ["<", ">", "="] },
        { i: "¿Qué signo va en el hueco?", q: "3201 ___ 3120", options: [">", "<", "="] },
        { i: "¿Qué signo va en el hueco?", q: "700 + 50 ___ 750", options: ["=", "<", ">"] },
        { q: "¿Qué número es el mayor?", options: ["6010", "6001", "5999", "6000"] },
        { q: "¿Qué número es el menor?", options: ["1089", "1098", "1189", "1809"] },
        { i: "Ordena de menor a mayor", q: "¿Qué fila está bien ordenada?", options: ["245 < 254 < 425", "254 < 245 < 425", "425 < 254 < 245", "245 < 425 < 254"] },
        { q: "¿Qué número va justo después del 999?", options: ["1000", "9910", "1999", "990"] },
        { q: "¿Qué número va justo antes del 4000?", options: ["3999", "3000", "4001", "3900"] },
        { i: "Redondea a la decena", q: "67 está más cerca de…", options: ["70", "60", "80", "100"] },
        { i: "Redondea a la centena", q: "432 está más cerca de…", options: ["400", "500", "430", "300"] }
      ]
    },
    {
      title: "Pares, impares y series",
      questions: [
        { q: "¿Qué número es par?", options: ["348", "347", "351", "129"] },
        { q: "¿Qué número es impar?", options: ["125", "130", "246", "88"] },
        { i: "Completa la serie", q: "10, 20, 30, 40, ___", options: ["50", "45", "41", "60"] },
        { i: "Completa la serie", q: "5, 10, 15, 20, ___", options: ["25", "30", "21", "22"] },
        { i: "Completa la serie", q: "100, 200, 300, ___", options: ["400", "310", "500", "350"] },
        { i: "Completa la serie", q: "90, 80, 70, ___", options: ["60", "65", "50", "69"] },
        { i: "Completa la serie", q: "2, 4, 6, 8, ___", options: ["10", "9", "12", "11"] },
        { i: "Completa la serie", q: "1000, 2000, 3000, ___", options: ["4000", "3100", "3001", "5000"] },
        { i: "Números romanos", q: "¿Qué número es XII?", options: ["12", "11", "21", "102"] },
        { i: "Números romanos", q: "¿Cómo se escribe 9 en romanos?", options: ["IX", "VIIII", "XI", "VIX"] }
      ]
    }
  ]
});
