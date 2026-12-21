/* Aula 5: la medida. Longitud, masa y capacidad, el reloj y el calendario, el dinero. */
GAME.addSubject({
  id: "medidas",
  name: "Medidas, tiempo y dinero",
  land: "El Gimnasio de las Medidas",
  icon: "📏",
  color: "#e53935",
  intro: "En el gimnasio, Borratón ha borrado las marcas de la cinta métrica, el reloj y la báscula. ¡Hay que volver a medirlo todo!",
  ending: "La cinta métrica, el reloj y la báscula vuelven a marcar bien. El profe de gimnasia toca el silbato: «¡Medalla de oro en medidas para {alba}!»",
  levels: [
    {
      title: "Longitud",
      questions: [
        { q: "¿Cuántos centímetros tiene un metro?", options: ["100", "10", "1000", "50"] },
        { q: "¿Cuántos metros tiene un kilómetro?", options: ["1000", "100", "10", "10.000"] },
        { q: "¿Con qué unidad medirías el largo de un lápiz?", pic: "✏️", options: ["centímetros", "kilómetros", "litros", "kilos"] },
        { q: "¿Con qué unidad medirías la distancia de Valencia a Alicante?", options: ["kilómetros", "centímetros", "milímetros", "gramos"] },
        { q: "¿Qué instrumento sirve para medir longitudes?", options: ["la regla", "la báscula", "el reloj", "el termómetro"] },
        { q: "2 metros son…", options: ["200 cm", "20 cm", "2000 cm", "102 cm"] },
        { q: "¿Qué es más largo?", options: ["1 metro", "90 centímetros", "50 centímetros", "99 centímetros"] },
        { q: "Medio metro son…", options: ["50 cm", "5 cm", "500 cm", "25 cm"] },
        { q: "Alba mide 1 m y 30 cm. ¿Cuántos centímetros mide?", options: ["130 cm", "103 cm", "31 cm", "1030 cm"] },
        { q: "¿Qué mide más o menos 1 metro?", options: ["una guitarra", "una hormiga", "un campo de fútbol", "una goma de borrar"] }
      ]
    },
    {
      title: "Peso y capacidad",
      questions: [
        { q: "¿Cuántos gramos tiene un kilo?", options: ["1000", "100", "10", "500"] },
        { q: "Medio kilo son…", options: ["500 g", "50 g", "250 g", "100 g"] },
        { q: "¿Con qué unidad pesarías una sandía?", pic: "🍉", options: ["kilos", "litros", "metros", "minutos"] },
        { q: "¿Qué instrumento sirve para pesar?", options: ["la báscula", "la regla", "el reloj", "la jarra"] },
        { q: "¿Qué pesa más?", options: ["1 kilo de patatas", "500 gramos de patatas", "100 gramos de patatas", "medio kilo de patatas"] },
        { q: "¿Con qué unidad medirías el agua de una botella?", options: ["litros", "kilómetros", "kilos", "centímetros"] },
        { q: "Medio litro y medio litro hacen…", options: ["1 litro", "2 litros", "medio litro", "100 litros"] },
        { q: "¿Cuántos cuartos de litro hay en un litro?", options: ["4", "2", "3", "10"] },
        { q: "¿Qué cabe en un vaso de agua, más o menos?", pic: "🥛", options: ["un cuarto de litro", "10 litros", "100 litros", "1 kilo"] },
        { q: "Una garrafa de 5 litros se reparte en botellas de 1 litro. ¿Cuántas botellas se llenan?", options: ["5", "1", "10", "4"] }
      ]
    },
    {
      title: "El reloj y el calendario",
      questions: [
        { q: "¿Cuántos minutos tiene una hora?", options: ["60", "100", "30", "24"] },
        { q: "¿Cuántas horas tiene un día?", options: ["24", "12", "60", "7"] },
        { q: "¿Qué hora marca el reloj?", pic: "🕒", options: ["las tres en punto", "las doce y cuarto", "las tres y media", "las nueve en punto"] },
        { q: "¿Qué hora marca el reloj?", pic: "🕡", options: ["las seis y media", "las seis en punto", "las doce y media", "las siete y media"] },
        { q: "Las diez y cuarto también se puede escribir…", options: ["10:15", "10:45", "10:25", "4:10"] },
        { q: "Si son las 8:30 y la clase dura media hora, ¿a qué hora acaba?", options: ["a las 9:00", "a las 8:45", "a las 9:30", "a las 8:00"] },
        { q: "¿Cuántos días tiene una semana?", options: ["7", "5", "10", "30"] },
        { q: "¿Cuántos meses tiene un año?", options: ["12", "10", "52", "365"] },
        { q: "Alba nació el 22 de septiembre. ¿Qué mes viene después de septiembre?", options: ["octubre", "agosto", "noviembre", "diciembre"] },
        { q: "¿Qué mes tiene 28 o 29 días?", options: ["febrero", "enero", "abril", "junio"] }
      ]
    },
    {
      title: "El dinero",
      questions: [
        { q: "¿Cuántos céntimos tiene un euro?", options: ["100", "10", "50", "1000"] },
        { q: "Dos monedas de 50 céntimos hacen…", options: ["1 euro", "2 euros", "50 céntimos", "10 euros"] },
        { q: "¿Cuántos billetes de 5 € necesitas para pagar 20 €?", pic: "💶", options: ["4", "5", "2", "15"] },
        { q: "Un helado cuesta 2 € y pago con 5 €. ¿Cuánto me devuelven?", pic: "🍦", options: ["3 €", "2 €", "7 €", "5 €"] },
        { q: "Un cuaderno cuesta 3 € y un lápiz 1 €. ¿Cuánto cuestan juntos?", options: ["4 €", "3 €", "2 €", "31 €"] },
        { q: "¿Qué billete vale más?", options: ["50 €", "20 €", "10 €", "5 €"] },
        { q: "Tengo un billete de 10 € y dos monedas de 2 €. ¿Cuánto dinero tengo?", options: ["14 €", "12 €", "10 €", "22 €"] },
        { q: "Un libro cuesta 12 € y Alba tiene 9 €. ¿Cuánto le falta?", options: ["3 €", "21 €", "2 €", "4 €"] },
        { q: "Medio euro son…", options: ["50 céntimos", "5 céntimos", "20 céntimos", "500 céntimos"] },
        { q: "Compro 3 pegatinas de 20 céntimos. ¿Cuánto pago?", options: ["60 céntimos", "23 céntimos", "50 céntimos", "80 céntimos"] }
      ]
    }
  ]
});
