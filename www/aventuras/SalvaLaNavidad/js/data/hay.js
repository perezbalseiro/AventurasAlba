/* Tierra 2: There is / There are, Is there…? / Are there…?, How many…?, preposiciones. */
GAME.addSubject({
  id: "hay",
  name: "There is · There are",
  land: "El Taller de Santa",
  icon: "🧸",
  color: "#e53935",
  intro: "En el taller nadie sabe qué hay en cada estantería. ¡Cuéntaselo a los elfos con «there is» y «there are»!",
  ending: "Los elfos aplauden: «There are a lot of presents now! Thank you, Alba!»",
  levels: [
    {
      title: "There is / There are",
      questions: [
        { i: "Completa la frase", q: "___ a star on the tree.", pic: "⭐", options: ["There is", "There are", "Is there", "Are there"], tip: "Una sola cosa (a star): There is." },
        { i: "Completa la frase", q: "___ three presents.", pic: "🎁🎁🎁", options: ["There are", "There is", "Is there", "Are there"], tip: "Varias cosas (three presents): There are." },
        { i: "Completa la frase", q: "___ a snowman in the garden.", pic: "⛄", options: ["There is", "There are", "Are there", "There am"] },
        { i: "Completa la frase", q: "___ two reindeer in the snow.", pic: "🦌🦌", options: ["There are", "There is", "There am", "Is there"], tip: "Reindeer no cambia en plural: one reindeer, two reindeer." },
        { i: "Completa la frase", q: "There is ___ bell.", pic: "🔔", options: ["a", "two", "some", "four"] },
        { i: "Completa la frase", q: "There are four ___.", pic: "🕯️🕯️🕯️🕯️", options: ["candles", "candle", "a candle", "an candle"] },
        { i: "¿Qué significa?", q: "There is a cat.", pic: "🐱", options: ["Hay un gato.", "Hay dos gatos.", "Es un gato.", "No hay gatos."], oes: true },
        { i: "¿Qué significa?", q: "There are five stars.", pic: "⭐⭐⭐⭐⭐", options: ["Hay cinco estrellas.", "Hay una estrella.", "No hay estrellas.", "¿Hay cinco estrellas?"], oes: true },
        { i: "Elige la frase correcta", q: "Mira el dibujo", qes: true, pic: "🍪🍪", options: ["There are two cookies.", "There is two cookies.", "There are two cookie.", "There is a cookies."] },
        { i: "Elige la frase correcta", q: "Mira el dibujo", qes: true, pic: "🎅", options: ["There is a Santa Claus.", "There are a Santa Claus.", "There is two Santa Claus.", "There are Santa Claus."] }
      ]
    },
    {
      title: "Is there…? Are there…?",
      questions: [
        { i: "Mira el dibujo y responde", q: "Is there a snowman?", pic: "⛄🎄", options: ["Yes, there is.", "No, there isn’t.", "Yes, there are.", "No, there aren’t."], tip: "Is there…? → Yes, there is. / No, there isn’t." },
        { i: "Mira el dibujo y responde", q: "Is there a cat?", pic: "🐶🎁", options: ["No, there isn’t.", "Yes, there is.", "Yes, there are.", "No, there aren’t."] },
        { i: "Mira el dibujo y responde", q: "Are there any presents?", pic: "🎁🎁🎁", options: ["Yes, there are.", "No, there aren’t.", "Yes, there is.", "No, there isn’t."], tip: "Are there…? → Yes, there are. / No, there aren’t." },
        { i: "Mira el dibujo y responde", q: "Are there any reindeer?", pic: "⛄⛄", options: ["No, there aren’t.", "Yes, there are.", "Yes, there is.", "No, there isn’t."] },
        { i: "Mira el dibujo y responde", q: "Is there a star?", pic: "⭐", options: ["Yes, there is.", "No, there isn’t.", "Yes, there are.", "No, there aren’t."] },
        { i: "Mira el dibujo y responde", q: "Are there any bells?", pic: "🔔🔔", options: ["Yes, there are.", "Yes, there is.", "No, there aren’t.", "No, there isn’t."] },
        { i: "Mira el dibujo y responde", q: "Is there an elf?", pic: "🎅🦌", options: ["No, there isn’t.", "Yes, there is.", "No, there aren’t.", "Yes, there are."] },
        { i: "Elige la pregunta correcta", q: "¿Hay un árbol?", qes: true, options: ["Is there a tree?", "Are there a tree?", "There is a tree?", "Is a tree there is?"] },
        { i: "Elige la pregunta correcta", q: "¿Hay galletas?", qes: true, pic: "🍪", options: ["Are there any cookies?", "Is there any cookies?", "There are cookies?", "Are there a cookie?"] },
        { i: "Completa la pregunta", q: "___ any candles on the table?", pic: "🕯️🕯️", options: ["Are there", "Is there", "There is", "There are"] }
      ]
    },
    {
      title: "How many…?",
      questions: [
        { i: "Cuenta y responde", q: "How many presents are there?", pic: "🎁🎁🎁🎁", options: ["There are four.", "There are three.", "There are five.", "There is one."] },
        { i: "Cuenta y responde", q: "How many trees are there?", pic: "🎄🎄", options: ["There are two.", "There are three.", "There is one.", "There are four."] },
        { i: "Cuenta y responde", q: "How many stars are there?", pic: "⭐⭐⭐⭐⭐⭐", options: ["There are six.", "There are five.", "There are seven.", "There are eight."] },
        { i: "Cuenta y responde", q: "How many snowmen are there?", pic: "⛄⛄⛄", options: ["There are three.", "There are two.", "There are four.", "There is one."], tip: "Un snowman, dos snowmen (como man → men)." },
        { i: "Cuenta y responde", q: "How many bells are there?", pic: "🔔🔔🔔🔔🔔", options: ["There are five.", "There are four.", "There are six.", "There are nine."] },
        { i: "Cuenta y responde", q: "How many candles are there?", pic: "🕯️🕯️🕯️🕯️🕯️🕯️🕯️", options: ["There are seven.", "There are six.", "There are eight.", "There are eleven."] },
        { i: "Cuenta y responde", q: "How many socks are there?", pic: "🧦🧦🧦🧦🧦🧦🧦🧦", options: ["There are eight.", "There are seven.", "There are nine.", "There are three."] },
        { i: "Cuenta y responde", q: "How many cookies are there?", pic: "🍪", options: ["There is one.", "There are one.", "There are two.", "There isn’t."] },
        { i: "¿Qué significa?", q: "How many…?", options: ["¿Cuántos…?", "¿Cómo…?", "¿Dónde…?", "¿Qué…?"], oes: true },
        { i: "Cuenta y responde", q: "How many reindeer are there?", pic: "🦌🦌🦌🦌🦌🦌🦌🦌🦌", options: ["There are nine.", "There are eight.", "There are ten.", "There are nineteen."] }
      ]
    },
    {
      title: "In, on, under, next to",
      questions: [
        { i: "¿Qué significa?", q: "on", options: ["encima de", "debajo de", "dentro de", "al lado de"], oes: true },
        { i: "¿Qué significa?", q: "under", options: ["debajo de", "encima de", "dentro de", "detrás de"], oes: true },
        { i: "¿Qué significa?", q: "in", options: ["dentro de", "encima de", "al lado de", "delante de"], oes: true },
        { i: "¿Qué significa?", q: "next to", options: ["al lado de", "debajo de", "dentro de", "encima de"], oes: true },
        { i: "Completa la frase", q: "The presents are ___ the tree.", pic: "🎄🎁", options: ["under", "on", "in", "behind"], tip: "Los regalos se ponen debajo del árbol: under the tree." },
        { i: "Completa la frase", q: "The star is ___ the top of the tree.", pic: "⭐🎄", options: ["on", "under", "in", "next"] },
        { i: "Completa la frase", q: "The toys are ___ the box.", pic: "📦🧸", options: ["in", "under", "next", "at"] },
        { i: "Completa la frase", q: "The cat is ___ the dog.", pic: "🐱🐶", options: ["next to", "in", "on top", "under to"] },
        { i: "Elige la frase correcta", q: "Hay un calcetín al lado de la chimenea.", qes: true, options: ["There is a sock next to the chimney.", "There are a sock next to the chimney.", "There is a sock under the chimney.", "Is there a sock in the chimney?"] },
        { i: "Responde", q: "Where is Santa? He is ___ his sleigh.", pic: "🛷🎅", options: ["in", "under", "next", "at the"] }
      ]
    }
  ]
});
