/* Tierra 3: números (hasta 100), plurales regulares e irregulares, a/an, this/these. */
GAME.addSubject({
  id: "numeros",
  name: "Numbers & plurals",
  land: "La Fábrica de Juguetes",
  icon: "🔢",
  color: "#1e88e5",
  intro: "Mister Muddle ha cambiado los números de los juguetes y ahora sale un oso cuando hacían falta diez. ¡Pon orden en la fábrica!",
  ending: "Las máquinas de juguetes vuelven a sonar: «One, two, three… a hundred toys! Well done, Alba!»",
  levels: [
    {
      title: "Numbers 1 to 20",
      questions: [
        { i: "¿Qué número es?", q: "eleven", options: ["11", "7", "12", "17"] },
        { i: "¿Qué número es?", q: "fifteen", options: ["15", "50", "5", "14"] },
        { i: "¿Qué número es?", q: "twelve", options: ["12", "20", "2", "11"] },
        { i: "¿Qué número es?", q: "eighteen", options: ["18", "80", "8", "13"] },
        { i: "¿Cómo se escribe?", q: "13", options: ["thirteen", "thirty", "three", "twelve"], tip: "13 = thirteen, 30 = thirty." },
        { i: "¿Cómo se escribe?", q: "20", options: ["twenty", "twelve", "two", "ten"] },
        { i: "¿Cómo se escribe?", q: "9", options: ["nine", "nineteen", "five", "ninety"] },
        { i: "¿Cómo se escribe?", q: "16", options: ["sixteen", "sixty", "seventeen", "six"] },
        { i: "¿Qué número va después?", q: "seventeen, eighteen, …", options: ["nineteen", "twenty", "sixteen", "ninety"] },
        { i: "Cuenta los juguetes", q: "How many teddy bears are there?", pic: "🧸🧸🧸🧸🧸🧸🧸🧸🧸🧸", options: ["ten", "nine", "eleven", "twelve"] }
      ]
    },
    {
      title: "Numbers to 100",
      questions: [
        { i: "¿Qué número es?", q: "thirty", options: ["30", "13", "3", "33"] },
        { i: "¿Qué número es?", q: "forty-five", options: ["45", "54", "14", "405"] },
        { i: "¿Qué número es?", q: "sixty-two", options: ["62", "26", "16", "602"] },
        { i: "¿Qué número es?", q: "a hundred", options: ["100", "10", "1000", "90"] },
        { i: "¿Cómo se escribe?", q: "50", options: ["fifty", "fifteen", "five", "fivety"], tip: "Ojo: es fifty, no «fivety»." },
        { i: "¿Cómo se escribe?", q: "24", options: ["twenty-four", "forty-two", "fourteen", "twenty-fourteen"] },
        { i: "¿Cómo se escribe?", q: "99", options: ["ninety-nine", "nineteen-nine", "nine-nine", "ninety"] },
        { i: "Calcula", q: "ten + five = …", options: ["fifteen", "fifty", "five", "sixteen"] },
        { i: "Calcula", q: "twenty + twenty = …", options: ["forty", "fourteen", "twenty-two", "thirty"] },
        { i: "Calcula", q: "twelve − two = …", options: ["ten", "eleven", "twenty", "fourteen"] }
      ]
    },
    {
      title: "One or more? (plurals)",
      questions: [
        { i: "Elige el plural", q: "one present → two …", pic: "🎁🎁", options: ["presents", "presentes", "presenties", "present"], tip: "La mayoría de palabras añaden -s: present → presents." },
        { i: "Elige el plural", q: "one box → three …", pic: "📦📦📦", options: ["boxes", "boxs", "boxies", "box"], tip: "Si acaba en x, s, sh, ch: se añade -es (box → boxes)." },
        { i: "Elige el plural", q: "one candy → many …", pic: "🍬🍬🍬", options: ["candies", "candys", "candyes", "candy"], tip: "Consonante + y → -ies: candy → candies." },
        { i: "Elige el plural", q: "one bus → two …", pic: "🚌🚌", options: ["buses", "buss", "busies", "bus"] },
        { i: "Elige el plural", q: "one tree → four …", pic: "🎄🎄🎄🎄", options: ["trees", "treees", "treeses", "tree"] },
        { i: "Elige el plural", q: "one watch → two …", pic: "⌚⌚", options: ["watches", "watchs", "watchies", "watch"] },
        { i: "Elige el plural", q: "one baby → three …", pic: "👶👶👶", options: ["babies", "babys", "babyes", "baby"] },
        { i: "¿Singular o plural?", q: "stars", pic: "⭐⭐", options: ["plural", "singular"], oes: true },
        { i: "¿Singular o plural?", q: "a dress", pic: "👗", options: ["singular", "plural"], oes: true, tip: "Dress acaba en s, pero es una sola cosa: a dress. El plural es dresses." },
        { i: "Elige el singular", q: "bells → one …", pic: "🔔", options: ["bell", "bells", "belles", "bellies"] }
      ]
    },
    {
      title: "Tricky plurals, a / an, this / these",
      questions: [
        { i: "Plurales irregulares", q: "one child → two …", pic: "🧒🧒", options: ["children", "childs", "childes", "childrens"], tip: "Child → children (no lleva -s)." },
        { i: "Plurales irregulares", q: "one mouse → three …", pic: "🐭🐭🐭", options: ["mice", "mouses", "mousies", "mices"], tip: "Mouse → mice." },
        { i: "Plurales irregulares", q: "one foot → two …", pic: "🦶🦶", options: ["feet", "foots", "footes", "feets"], tip: "Foot → feet, tooth → teeth." },
        { i: "Plurales irregulares", q: "one tooth → many …", pic: "🦷🦷", options: ["teeth", "tooths", "toothes", "teeths"] },
        { i: "Plurales irregulares", q: "one man → three …", pic: "👨👨👨", options: ["men", "mans", "manes", "mens"] },
        { i: "Plurales irregulares", q: "one sheep → five …", pic: "🐑🐑🐑🐑🐑", options: ["sheep", "sheeps", "sheepes", "shoop"], tip: "Sheep, fish y reindeer no cambian en plural." },
        { i: "¿A o an?", q: "___ elf", pic: "🧝", options: ["an", "a"], tip: "Delante de vocal (a, e, i, o, u) se usa an: an elf, an apple." },
        { i: "¿A o an?", q: "___ snowman", pic: "⛄", options: ["a", "an"] },
        { i: "¿A o an?", q: "___ orange", pic: "🍊", options: ["an", "a"] },
        { i: "¿This o these?", q: "___ are my presents.", pic: "🎁🎁", options: ["These", "This", "Is", "A"], tip: "This para una cosa; these para varias." }
      ]
    }
  ]
});
