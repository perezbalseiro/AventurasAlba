/* Aula 6: geometría. Rectas y ángulos, polígonos y círculo, cuerpos geométricos, perímetro y situación. */
GAME.addSubject({
  id: "formas",
  name: "Geometría",
  land: "El Laboratorio de las Formas",
  icon: "🔺",
  color: "#00897b",
  intro: "¡Borratón se ha escondido en el laboratorio de las formas! Reconoce todas las figuras para encontrarlo.",
  ending: "¡Pillado! Borratón estaba escondido detrás de un cubo. Ábaco lo devuelve al cajón de la maestra y a {alba} se le quitan las orejas de burro… ¡aunque dice que le quedaban muy bien!",
  levels: [
    {
      title: "Rectas y ángulos",
      questions: [
        { q: "Dos rectas que nunca se cortan son…", options: ["paralelas", "secantes", "curvas", "perpendiculares"] },
        { q: "Dos rectas que se cortan formando una esquina como la de un cuadrado son…", options: ["perpendiculares", "paralelas", "curvas", "iguales"] },
        { q: "Un ángulo como la esquina de un folio es un ángulo…", options: ["recto", "agudo", "obtuso", "llano"] },
        { q: "Un ángulo más pequeño que un ángulo recto es…", options: ["agudo", "obtuso", "recto", "llano"] },
        { q: "Un ángulo más grande que un ángulo recto es…", options: ["obtuso", "agudo", "recto", "pequeño"] },
        { q: "Las vías del tren son un ejemplo de rectas…", pic: "🛤️", options: ["paralelas", "perpendiculares", "curvas", "secantes"] },
        { q: "Una línea que no tiene principio ni fin es una…", options: ["recta", "semirrecta", "segmento", "curva cerrada"] },
        { q: "Un trozo de recta con principio y fin es un…", options: ["segmento", "ángulo", "círculo", "vértice"] },
        { q: "El punto donde se juntan los dos lados de un ángulo es el…", options: ["vértice", "lado", "centro", "radio"] },
        { q: "¿Qué letra tiene un ángulo recto?", options: ["L", "O", "C", "S"] }
      ]
    },
    {
      title: "Polígonos y círculos",
      questions: [
        { q: "¿Cuántos lados tiene un triángulo?", pic: "🔺", options: ["3", "4", "5", "6"] },
        { q: "¿Cuántos lados tiene un pentágono?", options: ["5", "6", "4", "8"] },
        { q: "¿Cuántos lados tiene un hexágono?", options: ["6", "5", "8", "7"] },
        { q: "Un polígono de 4 lados iguales y 4 ángulos rectos es un…", pic: "🟦", options: ["cuadrado", "rectángulo", "rombo", "triángulo"] },
        { q: "¿Cuántos vértices tiene un rectángulo?", options: ["4", "3", "2", "6"] },
        { q: "¿Qué figura no es un polígono?", options: ["el círculo", "el triángulo", "el cuadrado", "el hexágono"], tip: "Los polígonos tienen lados rectos. El círculo es redondo." },
        { q: "La línea que va del centro de una circunferencia a su borde es el…", options: ["radio", "diámetro", "lado", "vértice"] },
        { q: "El diámetro mide…", options: ["el doble que el radio", "la mitad que el radio", "lo mismo que el radio", "el triple que el radio"] },
        { q: "Una señal de STOP tiene 8 lados. Es un…", pic: "🛑", options: ["octógono", "hexágono", "pentágono", "decágono"] },
        { q: "Las celdas de un panal de abejas tienen forma de…", pic: "🐝", options: ["hexágono", "círculo", "triángulo", "cuadrado"] }
      ]
    },
    {
      title: "Cuerpos geométricos",
      questions: [
        { q: "Un dado tiene forma de…", pic: "🎲", options: ["cubo", "esfera", "cilindro", "cono"] },
        { q: "Una pelota tiene forma de…", pic: "⚽", options: ["esfera", "cubo", "cono", "pirámide"] },
        { q: "Una lata de refresco tiene forma de…", pic: "🥫", options: ["cilindro", "cubo", "esfera", "pirámide"] },
        { q: "Un cucurucho de helado tiene forma de…", pic: "🍦", options: ["cono", "cilindro", "cubo", "esfera"] },
        { q: "¿Cuántas caras tiene un cubo?", options: ["6", "4", "8", "12"] },
        { q: "Las caras de un cubo son…", options: ["cuadrados", "triángulos", "círculos", "rectángulos largos"] },
        { q: "¿Qué cuerpo geométrico rueda?", options: ["la esfera", "el cubo", "la pirámide", "el prisma"] },
        { q: "Las pirámides de Egipto tienen forma de…", options: ["pirámide", "cubo", "cilindro", "esfera"] },
        { q: "Una caja de zapatos tiene forma de…", pic: "📦", options: ["prisma", "esfera", "cono", "cilindro"] },
        { q: "Las líneas donde se juntan dos caras de un cubo se llaman…", options: ["aristas", "vértices", "radios", "lados curvos"] }
      ]
    },
    {
      title: "Perímetro y situación",
      questions: [
        { q: "El perímetro de una figura es…", options: ["la suma de sus lados", "su color", "lo que pesa", "el número de vértices"] },
        { q: "Un cuadrado tiene lados de 5 cm. ¿Cuál es su perímetro?", options: ["20 cm", "25 cm", "10 cm", "15 cm"] },
        { q: "Un triángulo tiene lados de 3, 4 y 5 cm. ¿Cuál es su perímetro?", options: ["12 cm", "60 cm", "9 cm", "15 cm"] },
        { q: "Un rectángulo mide 6 cm de largo y 2 cm de ancho. ¿Cuál es su perímetro?", options: ["16 cm", "12 cm", "8 cm", "14 cm"] },
        { q: "Si giras un cuarto de vuelta a la derecha mirando al norte, ahora miras al…", options: ["este", "oeste", "sur", "norte"] },
        { q: "Una vuelta entera son…", options: ["4 cuartos de vuelta", "2 cuartos de vuelta", "3 cuartos de vuelta", "1 cuarto de vuelta"] },
        { q: "Si la mesa está debajo de la lámpara, la lámpara está… de la mesa.", options: ["encima", "debajo", "delante", "dentro"] },
        { q: "Alba escribe con la mano derecha. El lápiz está a su…", options: ["derecha", "izquierda", "espalda", "debajo"] },
        { q: "Una figura es simétrica si al doblarla por la mitad…", options: ["las dos partes coinciden", "cambia de color", "se hace más grande", "desaparece"] },
        { q: "¿Qué letra es simétrica?", options: ["A", "F", "G", "J"] }
      ]
    }
  ]
});
