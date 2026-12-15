/* Racó 2: vocabulari. La casa i l'escola, la família i el cos, els animals, el menjar. */
GAME.addSubject({
  id: "vocabulari",
  name: "Vocabulari",
  land: "El Casal del Vocabulari",
  icon: "🏠",
  color: "#1e88e5",
  intro: "¡En el casal faller, el Ninot Embolicaire ha borrado los nombres de todo! Ayuda a los falleros a decirlo en valencià.",
  ending: "Al casal ja tot té el seu nom. Els fallers et conviden a esmorzar: «Gràcies, {alba}! Bon profit!»",
  levels: [
    {
      title: "La casa i l’escola",
      questions: [
        { i: "¿Cómo se dice en valenciano?", q: "ventana", qes: true, options: ["finestra", "porta", "paret", "sostre"] },
        { i: "¿Cómo se dice en valenciano?", q: "mesa", qes: true, options: ["taula", "cadira", "llit", "armari"] },
        { i: "¿Cómo se dice en valenciano?", q: "silla", qes: true, options: ["cadira", "taula", "finestra", "cuina"] },
        { i: "¿Cómo se dice en valenciano?", q: "cocina", qes: true, options: ["cuina", "cuïna", "cocina", "bany"] },
        { i: "¿Cómo se dice en valenciano?", q: "lápiz", qes: true, options: ["llapis", "goma", "regle", "estoig"] },
        { i: "¿Cómo se dice en valenciano?", q: "estuche", qes: true, options: ["estoig", "motxilla", "llibre", "quadern"] },
        { i: "¿Cómo se dice en valenciano?", q: "pizarra", qes: true, options: ["pissarra", "pizarra", "pissara", "pisarra"] },
        { i: "¿Cómo se dice en valenciano?", q: "tijeras", qes: true, options: ["tisores", "tixeres", "tijeres", "tissores"] },
        { i: "¿Cómo se dice en valenciano?", q: "cama", qes: true, options: ["llit", "cama", "coixí", "manta"] },
        { i: "¿Cómo se dice en valenciano?", q: "maestra", qes: true, options: ["mestra", "maestra", "alumna", "directora"] }
      ]
    },
    {
      title: "La família i el cos",
      questions: [
        { i: "¿Cómo se dice en valenciano?", q: "hermana", qes: true, options: ["germana", "cosina", "tia", "neboda"] },
        { i: "¿Cómo se dice en valenciano?", q: "abuelo", qes: true, options: ["iaio", "oncle", "pare", "germà"] },
        { i: "¿Cómo se dice en valenciano?", q: "tío", qes: true, options: ["oncle", "tio", "cosí", "avi"] },
        { i: "¿Cómo se dice en valenciano?", q: "primo", qes: true, options: ["cosí", "primo", "nebot", "germà"] },
        { i: "¿Cómo se dice en valenciano?", q: "mano", qes: true, options: ["mà", "peu", "braç", "dit"] },
        { i: "¿Cómo se dice en valenciano?", q: "pie", qes: true, options: ["peu", "mà", "cama", "genoll"] },
        { i: "¿Cómo se dice en valenciano?", q: "cabeza", qes: true, options: ["cap", "cara", "coll", "cabell"] },
        { i: "¿Cómo se dice en valenciano?", q: "rodilla", qes: true, options: ["genoll", "colze", "turmell", "esquena"] },
        { i: "¿Cómo se dice en valenciano?", q: "oreja", qes: true, options: ["orella", "oreja", "ull", "nas"] },
        { i: "¿Cómo se dice en valenciano?", q: "pelo", qes: true, options: ["cabell", "cap", "pell", "cella"] }
      ]
    },
    {
      title: "Els animals",
      questions: [
        { i: "¿Qué animal es?", q: "Quin animal és?", pic: "🐕", options: ["gos", "gat", "porc", "conill"] },
        { i: "¿Qué animal es?", q: "Quin animal és?", pic: "🐰", options: ["conill", "ratolí", "gat", "esquirol"] },
        { i: "¿Qué animal es?", q: "Quin animal és?", pic: "🐭", options: ["ratolí", "conill", "rata penada", "gos"] },
        { i: "¿Qué animal es?", q: "Quin animal és?", pic: "🐦", options: ["ocell", "gallina", "ànec", "papallona"] },
        { i: "¿Qué animal es?", q: "Quin animal és?", pic: "🦋", options: ["papallona", "abella", "mosca", "ocell"] },
        { i: "¿Qué animal es?", q: "Quin animal és?", pic: "🐌", options: ["caragol", "tortuga", "cuc", "granota"] },
        { i: "¿Qué animal es?", q: "Quin animal és?", pic: "🦇", options: ["rata penada", "ratolí", "ocell", "mussol"] },
        { i: "¿Qué animal es?", q: "Quin animal és?", pic: "🐑", options: ["ovella", "cabra", "vaca", "porc"] },
        { i: "¿Qué animal es?", q: "Quin animal és?", pic: "🐷", options: ["porc", "gos", "bou", "ovella"] },
        { i: "¿Qué animal es?", q: "Quin animal és?", pic: "🐸", options: ["granota", "sargantana", "caragol", "peix"] }
      ]
    },
    {
      title: "El menjar",
      questions: [
        { i: "¿Qué es?", q: "Què és?", pic: "🍊", options: ["taronja", "poma", "llima", "pera"] },
        { i: "¿Qué es?", q: "Què és?", pic: "🍎", options: ["poma", "taronja", "maduixa", "cirera"] },
        { i: "¿Qué es?", q: "Què és?", pic: "🍓", options: ["maduixa", "cirera", "poma", "raïm"] },
        { i: "¿Qué es?", q: "Què és?", pic: "🥕", options: ["safanòria", "ceba", "creïlla", "tomaca"] },
        { i: "¿Qué es?", q: "Què és?", pic: "🥚", options: ["ou", "pa", "llet", "formatge"] },
        { i: "¿Qué es?", q: "Què és?", pic: "🧀", options: ["formatge", "pa", "mantega", "ou"] },
        { i: "¿Qué es?", q: "Què és?", pic: "🥛", options: ["llet", "aigua", "suc", "orxata"] },
        { i: "¿Qué es?", q: "Què és?", pic: "🧅", options: ["ceba", "all", "creïlla", "safanòria"] },
        { i: "¿Cómo se dice en valenciano?", q: "desayuno", qes: true, options: ["esmorzar", "dinar", "sopar", "berenar"] },
        { i: "¿Cómo se dice en valenciano?", q: "cena", qes: true, options: ["sopar", "dinar", "esmorzar", "berenar"] }
      ]
    }
  ]
});
