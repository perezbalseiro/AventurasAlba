/* Racó 1: ortografia. ny i ll, l·l, ix i tx, s/ss/ç/z, b/v i g/j. */
GAME.addSubject({
  id: "ortografia",
  name: "Ortografia",
  land: "La Mascletà de les Lletres",
  icon: "🧨",
  color: "#e53935",
  intro: "¡Con el ruido de la mascletà, las letras de los carteles han saltado por los aires! Elige siempre la palabra bien escrita.",
  ending: "¡Pam, pam, pam! La mascletà acaba y todos los carteles están perfectos. La gente aplaude: «Molt bé, {alba}!»",
  levels: [
    {
      title: "ny i ll",
      questions: [
        { i: "¿Cuál está bien escrita?", q: "ny o ñ", options: ["muntanya", "muntaña", "montanya", "muntannya"], tip: "En valencià no hi ha ñ: s’escriu ny." },
        { i: "¿Cuál está bien escrita?", q: "ny o ñ", options: ["any", "añ", "anny", "ani"] },
        { i: "¿Cuál está bien escrita?", q: "ny o ñ", options: ["pinya", "piña", "pinna", "pinia"] },
        { i: "¿Cuál está bien escrita?", q: "ny", options: ["Espanya", "España", "Espania", "Espannya"] },
        { i: "¿Cuál está bien escrita?", q: "ll", options: ["llibre", "libre", "llibra", "llibbre"] },
        { i: "¿Cuál está bien escrita?", q: "ll", options: ["cavall", "caval", "cabal", "cavally"] },
        { i: "¿Cuál está bien escrita?", q: "ll", options: ["estrella", "estrela", "estreya", "estrelya"] },
        { i: "¿Cuál está bien escrita?", q: "ll", options: ["ull", "uly", "ul", "uyl"] },
        { i: "¿Cuál está bien escrita?", q: "ll", options: ["lluna", "luna", "lyuna", "llunna"] },
        { i: "¿Cuál está bien escrita?", q: "ny", options: ["canya", "caña", "kanya", "canna"] }
      ]
    },
    {
      title: "l·l, ix i tx",
      questions: [
        { i: "¿Cuál está bien escrita?", q: "l·l", options: ["col·legi", "colegi", "collegi", "col.legi"], tip: "La ela geminada s’escriu amb un punt volat al mig: l·l." },
        { i: "¿Cuál está bien escrita?", q: "l·l", options: ["pel·lícula", "pelícu·la", "pellícula", "pelicula"] },
        { i: "¿Cuál está bien escrita?", q: "l·l", options: ["il·lusió", "ilusió", "illusió", "il·lusio"] },
        { i: "¿Cuál está bien escrita?", q: "ix", options: ["peix", "pex", "petx", "peis"] },
        { i: "¿Cuál está bien escrita?", q: "ix", options: ["caixa", "caja", "catxa", "caxa"] },
        { i: "¿Cuál está bien escrita?", q: "ix", options: ["maduixa", "madutxa", "madussa", "maduxa"] },
        { i: "¿Cuál está bien escrita?", q: "tx", options: ["cotxe", "coixe", "coche", "cotse"] },
        { i: "¿Cuál está bien escrita?", q: "tx", options: ["motxilla", "mochilla", "moixilla", "motxila"] },
        { i: "¿Cuál está bien escrita?", q: "x", options: ["xocolate", "chocolate", "txocolate", "ixocolate"] },
        { i: "¿Cuál está bien escrita?", q: "ix", options: ["dibuix", "dibutx", "dibux", "dibuig"] }
      ]
    },
    {
      title: "s, ss, ç i z",
      questions: [
        { i: "¿Cuál está bien escrita?", q: "ç", options: ["plaça", "plasa", "plaza", "plaçça"] },
        { i: "¿Cuál está bien escrita?", q: "ç", options: ["cançó", "cansó", "canzó", "cançço"] },
        { i: "¿Cuál está bien escrita?", q: "ç", options: ["braç", "bras", "braz", "brass"] },
        { i: "¿Cuál está bien escrita?", q: "ss", options: ["classe", "clase", "claçe", "clace"], tip: "Entre vocals, el so fort de la s s’escriu ss." },
        { i: "¿Cuál está bien escrita?", q: "ss", options: ["passeig", "paseig", "paçeig", "pazeig"] },
        { i: "¿Cuál está bien escrita?", q: "s", options: ["cosina", "cossina", "coçina", "cozina"], tip: "Entre vocals, el so suau de la s s’escriu amb una sola s." },
        { i: "¿Cuál está bien escrita?", q: "z", options: ["zero", "sero", "cero", "çero"] },
        { i: "¿Cuál está bien escrita?", q: "z", options: ["dotze", "dotse", "doce", "dotçe"] },
        { i: "¿Cómo se escribe «rubia» en valenciano?", q: "s o ss", options: ["rossa", "rosa", "roça", "roza"], tip: "Rossa (de cabells rossos, com l’Alba) porta ss. Rosa, amb una s, és la flor." },
        { i: "¿Cuál está bien escrita?", q: "ç", options: ["dolç", "dols", "dolz", "dolss"] }
      ]
    },
    {
      title: "b, v, g i j",
      questions: [
        { i: "¿Cuál está bien escrita?", q: "b o v", options: ["vaca", "baca", "waca", "vacca"] },
        { i: "¿Cuál está bien escrita?", q: "b o v", options: ["bou", "vou", "bow", "bóu"] },
        { i: "¿Cuál está bien escrita?", q: "b o v", options: ["veí", "beí", "veý", "vehí"] },
        { i: "¿Cuál está bien escrita?", q: "b o v", options: ["llavi", "llabi", "lavi", "llavvi"] },
        { i: "¿Cuál está bien escrita?", q: "g o j", options: ["jardí", "gardí", "xardí", "jardi"] },
        { i: "¿Cuál está bien escrita?", q: "g o j", options: ["girafa", "jirafa", "xirafa", "girapha"] },
        { i: "¿Cuál está bien escrita?", q: "tj o tg", options: ["platja", "platga", "plaja", "platxa"] },
        { i: "¿Cuál está bien escrita?", q: "tj o tg", options: ["rellotge", "rellotje", "relloge", "relotge"] },
        { i: "¿Cuál está bien escrita?", q: "g o j", options: ["menjar", "mengar", "menxar", "menyar"] },
        { i: "¿Cuál está bien escrita?", q: "g o j", options: ["pluja", "pluga", "pluxa", "plutja"] }
      ]
    }
  ]
});
