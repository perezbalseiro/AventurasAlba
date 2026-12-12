/* Aula 2: sumas y restas con llevadas, cálculo mental y problemas. */
GAME.addSubject({
  id: "sumas",
  name: "Sumar y restar",
  land: "El Patio de las Sumas",
  icon: "➕",
  color: "#43a047",
  intro: "En el patio, Borratón ha borrado los resultados de la rayuela. ¡Suma y resta para que se pueda volver a jugar!",
  ending: "Las casillas de la rayuela brillan con sus números. Los niños del patio saltan de alegría: «¡Gracias, {alba}!»",
  levels: [
    {
      title: "Sumas con llevadas",
      questions: [
        { q: "345 + 278 =", options: ["623", "613", "523", "633"] },
        { q: "156 + 237 =", options: ["393", "383", "493", "394"] },
        { q: "409 + 192 =", options: ["601", "591", "611", "501"] },
        { q: "268 + 145 =", options: ["413", "403", "313", "423"] },
        { q: "1250 + 375 =", options: ["1625", "1525", "1615", "1635"] },
        { q: "2468 + 1357 =", options: ["3825", "3815", "3725", "4825"] },
        { q: "999 + 1 =", options: ["1000", "9910", "990", "1001"] },
        { q: "75 + 48 =", options: ["123", "113", "133", "122"] },
        { q: "506 + 394 =", options: ["900", "890", "800", "910"] },
        { q: "3600 + 2700 =", options: ["6300", "5300", "6200", "6400"] }
      ]
    },
    {
      title: "Restas con llevadas",
      questions: [
        { q: "523 − 178 =", options: ["345", "355", "445", "335"] },
        { q: "400 − 125 =", options: ["275", "285", "325", "375"] },
        { q: "732 − 459 =", options: ["273", "283", "373", "263"] },
        { q: "91 − 37 =", options: ["54", "64", "44", "56"] },
        { q: "600 − 250 =", options: ["350", "450", "250", "340"] },
        { q: "1000 − 1 =", options: ["999", "990", "900", "1001"] },
        { q: "2500 − 1200 =", options: ["1300", "1200", "1400", "3700"] },
        { q: "815 − 296 =", options: ["519", "529", "619", "509"] },
        { q: "4302 − 1201 =", options: ["3101", "3001", "3201", "3110"] },
        { i: "La prueba de la resta", q: "Si 85 − 30 = 55, entonces 55 + 30 =", options: ["85", "25", "55", "115"], tip: "Para comprobar una resta, suma el resultado y lo que has quitado: te sale el número del principio." }
      ]
    },
    {
      title: "Cálculo mental",
      questions: [
        { q: "40 + 30 =", options: ["70", "60", "80", "43"] },
        { q: "250 + 250 =", options: ["500", "450", "550", "400"] },
        { q: "90 − 45 =", options: ["45", "55", "35", "50"] },
        { q: "300 + 400 + 200 =", options: ["900", "800", "1000", "700"] },
        { q: "58 + 10 =", options: ["68", "59", "78", "158"] },
        { q: "73 − 9 =", options: ["64", "66", "63", "74"], tip: "Truco: quita 10 y suma 1. 73 − 10 = 63 y 63 + 1 = 64." },
        { q: "99 + 99 =", options: ["198", "188", "199", "189"], tip: "Truco: 100 + 100 = 200 y le quitas 2." },
        { q: "1000 − 300 =", options: ["700", "600", "800", "970"] },
        { i: "Completa", q: "35 + ___ = 100", options: ["65", "75", "55", "60"] },
        { i: "Completa", q: "___ − 20 = 80", options: ["100", "60", "90", "120"] }
      ]
    },
    {
      title: "Problemas de sumar y restar",
      questions: [
        { q: "Alba tiene 125 cromos y su prima le regala 48. ¿Cuántos tiene ahora?", options: ["173", "163", "77", "183"] },
        { q: "En el colegio hay 342 alumnos. Hoy han faltado 27. ¿Cuántos han venido?", options: ["315", "325", "369", "305"] },
        { q: "Un libro tiene 200 páginas. Alba ha leído 85. ¿Cuántas le quedan?", options: ["115", "125", "285", "105"] },
        { q: "En la excursión van 56 niños y 6 maestros. ¿Cuántas personas van en total?", options: ["62", "52", "50", "66"] },
        { q: "Un tren lleva 430 personas. En la estación bajan 150. ¿Cuántas quedan?", options: ["280", "320", "580", "270"] },
        { q: "Alba ahorra 15 € en enero y 20 € en febrero. ¿Cuánto ha ahorrado?", options: ["35 €", "25 €", "5 €", "45 €"] },
        { q: "La abuela tiene 72 años y Alba tiene 8. ¿Cuántos años más tiene la abuela?", options: ["64", "80", "66", "74"] },
        { q: "En una granja hay 134 gallinas y 89 patos. ¿Cuántas aves hay?", options: ["223", "213", "45", "233"] },
        { q: "El gato Alberto pesaba 3200 g y ha engordado 300 g. ¿Cuánto pesa ahora?", options: ["3500 g", "2900 g", "3300 g", "6200 g"] },
        { q: "Una carrera tiene 1000 m. Alba lleva 650 m. ¿Cuántos metros le faltan?", options: ["350 m", "450 m", "1650 m", "250 m"] }
      ]
    }
  ]
});
