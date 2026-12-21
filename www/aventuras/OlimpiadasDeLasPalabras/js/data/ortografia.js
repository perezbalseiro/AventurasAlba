/* Prueba 1: ortografía. Mayúsculas, b/v, g/j, r/rr, c/qu/z/k. */
GAME.addSubject({
  id: "ortografia",
  name: "Ortografía",
  land: "La Pista de la Ortografía",
  icon: "✏️",
  color: "#1e88e5",
  intro: "El Duende Tachón ha cambiado las letras de los carteles de la pista. ¡Elige siempre la palabra bien escrita!",
  ending: "Los carteles de la pista vuelven a estar perfectos. El juez levanta la bandera: «¡Ni una falta! Primera medalla para {alba}.»",
  levels: [
    {
      title: "Mayúsculas",
      questions: [
        { i: "¿Qué frase está bien escrita?", q: "Fíjate en las mayúsculas.", options: ["Alba vive en Valencia.", "alba vive en Valencia.", "Alba vive en valencia.", "alba vive en valencia."] },
        { i: "¿Qué palabra se escribe con mayúscula?", q: "Elige el nombre propio.", options: ["Valencia", "ciudad", "río", "playa"] },
        { i: "¿Qué palabra se escribe con mayúscula?", q: "Elige el nombre propio.", options: ["Alberto", "gato", "perro", "mascota"] },
        { q: "Después de un punto, la palabra siguiente empieza con…", options: ["mayúscula", "minúscula", "número", "tilde"] },
        { i: "¿Qué frase está bien escrita?", q: "Fíjate en las mayúsculas.", options: ["Mañana es lunes.", "Mañana es Lunes.", "mañana es lunes.", "mañana es Lunes."], tip: "Los días de la semana y los meses se escriben en minúscula." },
        { i: "¿Qué frase está bien escrita?", q: "Fíjate en las mayúsculas.", options: ["Nací en septiembre.", "Nací en Septiembre.", "nací en septiembre.", "nací en Septiembre."] },
        { i: "¿Qué palabra se escribe con mayúscula?", q: "Elige el nombre propio.", options: ["Mediterráneo", "mar", "ola", "arena"] },
        { i: "¿Qué frase está bien escrita?", q: "Fíjate en las mayúsculas.", options: ["¿Vienes al parque?", "¿vienes al parque?", "¿Vienes al Parque?", "¿vienes al Parque?"] },
        { i: "¿Qué palabra se escribe con mayúscula?", q: "Elige el nombre propio.", options: ["España", "país", "mapa", "frontera"] },
        { i: "¿Qué frase está bien escrita?", q: "Fíjate en las mayúsculas.", options: ["Mi prima Lucía tiene un perro.", "mi prima Lucía tiene un perro.", "Mi prima lucía tiene un perro.", "Mi Prima Lucía Tiene Un Perro."] }
      ]
    },
    {
      title: "b y v",
      questions: [
        { i: "¿Cuál está bien escrita?", q: "b o v", options: ["bicicleta", "vicicleta", "bisicleta", "vizicleta"] },
        { i: "¿Cuál está bien escrita?", q: "b o v", options: ["vaca", "baca", "vacca", "waca"] },
        { i: "¿Cuál está bien escrita?", q: "b o v", options: ["cantaba", "cantava", "kantaba", "cantabba"], tip: "Los verbos terminados en -aba (cantaba, jugaba) se escriben con b." },
        { i: "¿Cuál está bien escrita?", q: "b o v", options: ["blanco", "vlanco", "blanko", "vlanko"], tip: "Delante de l y r se escribe b: blanco, brazo." },
        { i: "¿Cuál está bien escrita?", q: "b o v", options: ["nuevo", "nuebo", "nuevvo", "nuego"] },
        { i: "¿Cuál está bien escrita?", q: "b o v", options: ["brazo", "vrazo", "brazzo", "braso"] },
        { i: "¿Cuál está bien escrita?", q: "b o v", options: ["volar", "bolar", "volarr", "wolar"] },
        { i: "¿Cuál está bien escrita?", q: "b o v", options: ["jugaba", "jugava", "hugaba", "jujaba"] },
        { i: "¿Cuál está bien escrita?", q: "b o v", options: ["invierno", "imvierno", "inbierno", "imbierno"], tip: "Después de n se escribe v: invierno, enviar." },
        { i: "¿Cuál está bien escrita?", q: "b o v", options: ["hambre", "hanbre", "ambre", "hamvre"], tip: "Antes de b se escribe m: hambre, también." }
      ]
    },
    {
      title: "g, j, r y rr",
      questions: [
        { i: "¿Cuál está bien escrita?", q: "g o j", options: ["jirafa", "girafa", "jiraffa", "jirapha"] },
        { i: "¿Cuál está bien escrita?", q: "g o j", options: ["gigante", "jigante", "gijante", "jijante"] },
        { i: "¿Cuál está bien escrita?", q: "gue o ge", options: ["guerra", "gerra", "jerra", "güerra"] },
        { i: "¿Cuál está bien escrita?", q: "g o j", options: ["ojo", "ogo", "oho", "oxo"] },
        { i: "¿Cuál está bien escrita?", q: "gui o gi", options: ["guitarra", "gitarra", "jitarra", "guitara"] },
        { i: "¿Cuál está bien escrita?", q: "güe o gue", options: ["pingüino", "pinguino", "pinjüino", "pingino"], tip: "La diéresis (ü) hace que suene la u: pingüino, cigüeña." },
        { i: "¿Cuál está bien escrita?", q: "r o rr", options: ["perro", "pero", "perrro", "pperro"], tip: "Entre vocales, el sonido fuerte se escribe con rr." },
        { i: "¿Cuál está bien escrita?", q: "r o rr", options: ["ratón", "rratón", "raton", "rrratón"], tip: "Al principio de palabra se escribe una sola r, aunque suene fuerte." },
        { i: "¿Cuál está bien escrita?", q: "r o rr", options: ["honra", "honrra", "onra", "honnra"], tip: "Después de n, l y s se escribe una sola r: honra, alrededor, Israel." },
        { i: "¿Cuál está bien escrita?", q: "r o rr", options: ["carretera", "caretera", "carretterra", "carrettera"] }
      ]
    },
    {
      title: "c, qu, z y k",
      questions: [
        { i: "¿Cuál está bien escrita?", q: "c o qu", options: ["queso", "ceso", "keso", "cueso"] },
        { i: "¿Cuál está bien escrita?", q: "c o qu", options: ["casa", "quasa", "kasa", "zasa"] },
        { i: "¿Cuál está bien escrita?", q: "c o z", options: ["zapato", "capato", "sapato", "zzapato"] },
        { i: "¿Cuál está bien escrita?", q: "c o z", options: ["cielo", "zielo", "sielo", "quielo"] },
        { i: "¿Cuál está bien escrita?", q: "c o z", options: ["lápices", "lápizes", "lápises", "lápicez"], tip: "La z cambia a c delante de e: lápiz → lápices." },
        { i: "¿Cuál está bien escrita?", q: "c o z", options: ["peces", "pezes", "peses", "pecez"] },
        { i: "¿Cuál está bien escrita?", q: "c o qu", options: ["mosquito", "moscito", "moskito", "mozquito"] },
        { i: "¿Cuál está bien escrita?", q: "c o qu", options: ["cuchara", "quchara", "kuchara", "cuxara"] },
        { i: "¿Cuál está bien escrita?", q: "c o qu", options: ["paquete", "pacete", "pakete", "pacuete"] },
        { i: "¿Cuál está bien escrita?", q: "c o z", options: ["cereza", "zereza", "cerecca", "sereza"] }
      ]
    }
  ]
});
