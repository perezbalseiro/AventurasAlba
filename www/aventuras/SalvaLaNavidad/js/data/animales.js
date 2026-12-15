/* Tierra 4: animales (granja, mascotas, salvajes, polares), partes del cuerpo, has got, can / can’t. */
GAME.addSubject({
  id: "animales",
  name: "Animals",
  land: "Los Establos de los Renos",
  icon: "🦌",
  color: "#8d5a2b",
  intro: "Los renos y sus amigos del Polo Norte han olvidado sus nombres en inglés. ¡Sin ellos no pueden despegar!",
  ending: "Los renos dan un salto y flotan en el aire: «We can fly again! Thank you, Alba!»",
  levels: [
    {
      title: "Farm animals & pets",
      questions: [
        { i: "¿Qué animal es?", q: "What animal is it?", pic: "🐄", options: ["a cow", "a horse", "a pig", "a goat"] },
        { i: "¿Qué animal es?", q: "What animal is it?", pic: "🐷", options: ["a pig", "a dog", "a sheep", "a duck"] },
        { i: "¿Qué animal es?", q: "What animal is it?", pic: "🐴", options: ["a horse", "a cow", "a donkey", "a cat"] },
        { i: "¿Qué animal es?", q: "What animal is it?", pic: "🐔", options: ["a hen", "a duck", "a bird", "a goose"] },
        { i: "¿Qué animal es?", q: "What animal is it?", pic: "🦆", options: ["a duck", "a hen", "a frog", "a fish"] },
        { i: "¿Qué animal es?", q: "What animal is it?", pic: "🐰", options: ["a rabbit", "a mouse", "a cat", "a hamster"] },
        { i: "¿Qué animal es?", q: "What animal is it?", pic: "🐢", options: ["a turtle", "a frog", "a snake", "a fish"] },
        { i: "¿Qué significa?", q: "goat", pic: "🐐", options: ["cabra", "oveja", "vaca", "burro"], oes: true },
        { i: "¿Qué significa?", q: "goldfish", pic: "🐟", options: ["pez de colores", "pájaro", "rana", "tortuga"], oes: true },
        { i: "¿Qué animal es una mascota?", q: "Which animal is a pet?", options: ["a cat", "a lion", "a shark", "a crocodile"] }
      ]
    },
    {
      title: "Wild & polar animals",
      questions: [
        { i: "¿Qué animal es?", q: "What animal is it?", pic: "🐧", options: ["a penguin", "a parrot", "a duck", "an owl"] },
        { i: "¿Qué animal es?", q: "What animal is it?", pic: "🐻‍❄️", options: ["a polar bear", "a brown bear", "a panda", "a dog"] },
        { i: "¿Qué animal es?", q: "What animal is it?", pic: "🦉", options: ["an owl", "a penguin", "a bat", "a hen"] },
        { i: "¿Qué animal es?", q: "What animal is it?", pic: "🦊", options: ["a fox", "a dog", "a cat", "a tiger"] },
        { i: "¿Qué animal es?", q: "What animal is it?", pic: "🐘", options: ["an elephant", "a hippo", "a rhino", "a whale"] },
        { i: "¿Qué animal es?", q: "What animal is it?", pic: "🦒", options: ["a giraffe", "a zebra", "a camel", "a horse"] },
        { i: "¿Qué animal es?", q: "What animal is it?", pic: "🐒", options: ["a monkey", "a bear", "a lion", "a mouse"] },
        { i: "¿Qué animal es?", q: "What animal is it?", pic: "🦭", options: ["a seal", "a whale", "a fish", "a shark"] },
        { i: "¿Dónde vive?", q: "Polar bears live in the…", pic: "🐻‍❄️", options: ["Arctic", "desert", "jungle", "farm"], tip: "El Ártico (the Arctic) está en el Polo Norte, ¡como Santa!" },
        { i: "¿Qué significa?", q: "squirrel", pic: "🐿️", options: ["ardilla", "ratón", "conejo", "zorro"], oes: true }
      ]
    },
    {
      title: "It has got…",
      questions: [
        { i: "¿Qué parte del cuerpo es?", q: "tail", options: ["cola", "pata", "ala", "oreja"], oes: true },
        { i: "¿Qué parte del cuerpo es?", q: "wings", options: ["alas", "patas", "plumas", "cuernos"], oes: true },
        { i: "¿Qué parte del cuerpo es?", q: "antlers", pic: "🦌", options: ["cuernos (de reno)", "orejas", "colas", "dientes"], oes: true, tip: "Los cuernos de los renos se llaman antlers." },
        { i: "Elige la palabra", q: "An elephant has got a long ___.", pic: "🐘", options: ["trunk", "tail", "neck", "wing"], tip: "Trunk = trompa." },
        { i: "Elige la palabra", q: "A giraffe has got a long ___.", pic: "🦒", options: ["neck", "nose", "ear", "wing"] },
        { i: "Elige la palabra", q: "A bird has got two ___.", pic: "🐦", options: ["wings", "arms", "tails", "trunks"] },
        { i: "Completa", q: "A reindeer ___ got four legs.", pic: "🦌", options: ["has", "have", "is", "are"], tip: "He, she, it → has got. I, you, we, they → have got." },
        { i: "Completa", q: "Penguins ___ got two legs.", pic: "🐧🐧", options: ["have", "has", "is", "am"] },
        { i: "Adivina el animal", q: "It’s big and white. It has got four legs. It lives in the Arctic.", options: ["a polar bear", "a penguin", "a cat", "a reindeer"] },
        { i: "Adivina el animal", q: "It’s small and grey. It has got a long tail. It likes cheese.", options: ["a mouse", "an elephant", "a rabbit", "a bird"] }
      ]
    },
    {
      title: "Can it fly?",
      questions: [
        { i: "Responde", q: "Can a penguin fly?", pic: "🐧", options: ["No, it can’t.", "Yes, it can.", "Yes, it is.", "No, it isn’t."], tip: "Can…? → Yes, it can. / No, it can’t." },
        { i: "Responde", q: "Can a fish swim?", pic: "🐟", options: ["Yes, it can.", "No, it can’t.", "Yes, it has.", "No, it isn’t."] },
        { i: "Responde", q: "Can a horse run?", pic: "🐴", options: ["Yes, it can.", "No, it can’t.", "Yes, there is.", "No, there aren’t."] },
        { i: "Responde", q: "Can a snake jump?", pic: "🐍", options: ["No, it can’t.", "Yes, it can.", "No, there isn’t.", "Yes, it is."] },
        { i: "Responde", q: "Can Santa’s reindeer fly?", pic: "🦌✨", options: ["Yes, they can!", "No, they can’t.", "Yes, it is.", "No, there aren’t."] },
        { i: "Elige el verbo", q: "A frog can ___.", pic: "🐸", options: ["jump", "fly", "read", "sing"] },
        { i: "Elige el verbo", q: "A bird can ___.", pic: "🐦", options: ["fly", "swim", "drive", "write"] },
        { i: "Elige el verbo", q: "A monkey can ___ trees.", pic: "🐒", options: ["climb", "swim", "cook", "fly"], tip: "Climb = trepar." },
        { i: "¿Qué significa?", q: "I can’t swim.", options: ["No sé nadar.", "Sé nadar.", "Me gusta nadar.", "Estoy nadando."], oes: true },
        { i: "Elige la frase correcta", qes: true, q: "«El pingüino puede nadar.»", pic: "🐧", options: ["The penguin can swim.", "The penguin cans swim.", "The penguin can swims.", "The penguin can to swim."] }
      ]
    }
  ]
});
