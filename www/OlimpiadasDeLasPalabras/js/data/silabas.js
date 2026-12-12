/* Prueba 2: sílabas, sílaba tónica, agudas, llanas y esdrújulas, y la tilde. */
GAME.addSubject({
  id: "silabas",
  name: "Sílabas y tildes",
  land: "El Salto de las Sílabas",
  icon: "🤸",
  color: "#fb8c00",
  intro: "En la prueba de salto, cada sílaba es una valla. ¡Pero el Duende Tachón se ha llevado las tildes! Cuenta bien y salta.",
  ending: "Las tildes vuelven volando a su sitio. Ardi toca el silbato: «¡Salto perfecto, {alba}! Ni una valla tirada.»",
  levels: [
    {
      title: "Contar sílabas",
      questions: [
        { i: "¿Cuántas sílabas tiene?", q: "pelota", options: ["3", "2", "4", "6"] },
        { i: "¿Cuántas sílabas tiene?", q: "sol", options: ["1", "2", "3", "0"] },
        { i: "¿Cuántas sílabas tiene?", q: "mariposa", options: ["4", "3", "5", "8"] },
        { i: "¿Cuántas sílabas tiene?", q: "casa", options: ["2", "1", "3", "4"] },
        { i: "¿Cuántas sílabas tiene?", q: "hipopótamo", options: ["5", "4", "6", "3"] },
        { i: "¿Cómo se separa en sílabas?", q: "zapato", options: ["za-pa-to", "zap-a-to", "z-apa-to", "zapa-to"] },
        { i: "¿Cómo se separa en sílabas?", q: "escuela", options: ["es-cue-la", "e-scue-la", "esc-ue-la", "es-cu-e-la"] },
        { i: "¿Cómo se separa en sílabas?", q: "árbol", options: ["ár-bol", "á-rbol", "árb-ol", "ár-b-ol"] },
        { q: "Una palabra de dos sílabas se llama…", options: ["bisílaba", "monosílaba", "trisílaba", "polisílaba"] },
        { q: "¿Qué palabra es monosílaba?", options: ["pan", "pato", "mesa", "lápiz"] }
      ]
    },
    {
      title: "La sílaba tónica",
      questions: [
        { q: "La sílaba que suena más fuerte se llama…", options: ["sílaba tónica", "sílaba átona", "sílaba final", "sílaba rara"] },
        { i: "¿Cuál es la sílaba tónica?", q: "camión", options: ["mión", "ca", "las dos", "ninguna"] },
        { i: "¿Cuál es la sílaba tónica?", q: "mesa", options: ["me", "sa", "las dos", "ninguna"] },
        { i: "¿Cuál es la sílaba tónica?", q: "pájaro", options: ["pá", "ja", "ro", "ninguna"] },
        { i: "¿Cuál es la sílaba tónica?", q: "reloj", options: ["loj", "re", "las dos", "ninguna"] },
        { i: "¿Cuál es la sílaba tónica?", q: "ventana", options: ["ta", "ven", "na", "ninguna"] },
        { i: "¿Cuál es la sílaba tónica?", q: "música", options: ["mú", "si", "ca", "ninguna"] },
        { i: "¿Cuál es la sílaba tónica?", q: "papel", options: ["pel", "pa", "las dos", "ninguna"] },
        { i: "¿Cuál es la sílaba tónica?", q: "árbol", options: ["ár", "bol", "las dos", "ninguna"] },
        { i: "¿Cuál es la sílaba tónica?", q: "chocolate", options: ["la", "cho", "co", "te"] }
      ]
    },
    {
      title: "Agudas, llanas y esdrújulas",
      questions: [
        { q: "Si la sílaba tónica es la última, la palabra es…", options: ["aguda", "llana", "esdrújula", "monosílaba"] },
        { q: "Si la sílaba tónica es la penúltima, la palabra es…", options: ["llana", "aguda", "esdrújula", "bisílaba"] },
        { q: "Si la sílaba tónica es la antepenúltima, la palabra es…", options: ["esdrújula", "aguda", "llana", "trisílaba"] },
        { i: "¿Qué tipo de palabra es?", q: "ratón", options: ["aguda", "llana", "esdrújula"] },
        { i: "¿Qué tipo de palabra es?", q: "lápiz", options: ["llana", "aguda", "esdrújula"] },
        { i: "¿Qué tipo de palabra es?", q: "murciélago", options: ["esdrújula", "aguda", "llana"] },
        { i: "¿Qué tipo de palabra es?", q: "flor", options: ["aguda", "llana", "esdrújula"], tip: "Las palabras de una sola sílaba se cuentan como agudas." },
        { i: "¿Qué tipo de palabra es?", q: "libro", options: ["llana", "aguda", "esdrújula"] },
        { i: "¿Qué tipo de palabra es?", q: "teléfono", options: ["esdrújula", "llana", "aguda"] },
        { i: "¿Qué tipo de palabra es?", q: "jugar", options: ["aguda", "llana", "esdrújula"] }
      ]
    },
    {
      title: "¿Lleva tilde?",
      questions: [
        { i: "¿Cuál está bien escrita?", q: "Fíjate en la tilde.", options: ["sofá", "sofa", "sófa", "sofà"], tip: "Las agudas llevan tilde si acaban en vocal, n o s." },
        { i: "¿Cuál está bien escrita?", q: "Fíjate en la tilde.", options: ["canción", "cancion", "cáncion", "canciòn"] },
        { i: "¿Cuál está bien escrita?", q: "Fíjate en la tilde.", options: ["mesa", "mésa", "mesá", "mèsa"] },
        { i: "¿Cuál está bien escrita?", q: "Fíjate en la tilde.", options: ["médico", "medico", "medicó", "medíco"], tip: "Las esdrújulas llevan tilde siempre." },
        { i: "¿Cuál está bien escrita?", q: "Fíjate en la tilde.", options: ["reloj", "relój", "réloj", "relòj"], tip: "Las agudas que no acaban en vocal, n o s no llevan tilde." },
        { i: "¿Cuál está bien escrita?", q: "Fíjate en la tilde.", options: ["fácil", "facil", "facíl", "fàcil"], tip: "Las llanas llevan tilde si no acaban en vocal, n o s." },
        { i: "¿Cuál está bien escrita?", q: "Fíjate en la tilde.", options: ["sábado", "sabado", "sabádo", "sabadó"] },
        { i: "¿Cuál está bien escrita?", q: "Fíjate en la tilde.", options: ["examen", "exámen", "examén", "éxamen"] },
        { i: "¿Cuál está bien escrita?", q: "Fíjate en la tilde.", options: ["autobús", "autobus", "autóbus", "áutobus"] },
        { q: "¿Qué palabras llevan tilde siempre?", options: ["las esdrújulas", "las agudas", "las llanas", "las monosílabas"] }
      ]
    }
  ]
});
