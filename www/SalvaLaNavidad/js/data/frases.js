/* Tierra 5: frases desordenadas. El enunciado muestra las palabras mezcladas y solo UNA opción está bien ordenada. */
GAME.addSubject({
  id: "frases",
  name: "Sentences",
  land: "La Oficina de Cartas",
  icon: "✉️",
  color: "#8e44ad",
  intro: "¡Mister Muddle ha desordenado las cartas que los niños escriben a Santa! Encuentra la frase bien ordenada.",
  ending: "El cartero elfo sella la última carta: «All the letters are perfect! Good job, Alba!»",
  levels: [
    {
      title: "Short sentences",
      questions: [
        { i: "Elige la frase bien ordenada", q: "is / This / tree / my", options: ["This is my tree.", "My is this tree.", "Tree this is my.", "Is my this tree."] },
        { i: "Elige la frase bien ordenada", q: "Alba / name / My / is", options: ["My name is Alba.", "Name my is Alba.", "Alba is name my.", "Is my Alba name."] },
        { i: "Elige la frase bien ordenada", q: "eight / I / years old / am", options: ["I am eight years old.", "Am I eight years old.", "I eight am years old.", "Years old I am eight."] },
        { i: "Elige la frase bien ordenada", q: "red / The / is / hat", options: ["The hat is red.", "The red is hat.", "Hat the is red.", "Is the red hat."] },
        { i: "Elige la frase bien ordenada", q: "cold / It / is", options: ["It is cold.", "Is it cold it.", "Cold is it.", "It cold is."] },
        { i: "Elige la frase bien ordenada", q: "a / snowman / big / It's", options: ["It's a big snowman.", "It's a snowman big.", "A big It's snowman.", "Big it's a snowman."], tip: "En inglés el color o el tamaño va antes de la cosa: a big snowman." },
        { i: "Elige la frase bien ordenada", q: "white / The / is / snow", options: ["The snow is white.", "The white is snow.", "Snow the white is.", "Is white the snow."] },
        { i: "Elige la frase bien ordenada", q: "presents / like / I", options: ["I like presents.", "Presents I like.", "Like I presents.", "I presents like."] },
        { i: "Elige la frase bien ordenada", q: "Christmas / Merry / !", options: ["Merry Christmas!", "Christmas Merry!", "! Merry Christmas", "Merry ! Christmas"] },
        { i: "Elige la frase bien ordenada", q: "star / a / It's / yellow", options: ["It's a yellow star.", "It's a star yellow.", "A yellow star it's.", "Yellow it's a star."] }
      ]
    },
    {
      title: "I have got…",
      questions: [
        { i: "Elige la frase bien ordenada", q: "got / I / a / have / cat", options: ["I have got a cat.", "I got have a cat.", "Have I got a cat.", "A cat I have got."] },
        { i: "Elige la frase bien ordenada", q: "has / Santa / got / a / beard", options: ["Santa has got a beard.", "Santa got has a beard.", "Has Santa a got beard.", "A beard Santa got has."], tip: "Beard = barba." },
        { i: "Elige la frase bien ordenada", q: "got / She / blue / has / eyes", options: ["She has got blue eyes.", "She has got eyes blue.", "She got has blue eyes.", "Blue eyes she got has."] },
        { i: "Elige la frase bien ordenada", q: "haven't / I / a / got / dog", options: ["I haven't got a dog.", "I got haven't a dog.", "Haven't I a got dog.", "A dog haven't I got."] },
        { i: "Elige la frase bien ordenada", q: "two / I've / sisters / got", options: ["I've got two sisters.", "I've two got sisters.", "Two sisters got I've.", "Got I've two sisters."] },
        { i: "Elige la frase bien ordenada", q: "reindeer / got / The / has / antlers", options: ["The reindeer has got antlers.", "The reindeer got has antlers.", "The antlers has got reindeer.", "Has the reindeer antlers got."] },
        { i: "Elige la frase bien ordenada", q: "curly / got / Alba / hair / has", options: ["Alba has got curly hair.", "Alba has got hair curly.", "Alba got curly has hair.", "Curly hair Alba got has."], tip: "Curly hair = pelo rizado, ¡como Alba!" },
        { i: "Elige la frase bien ordenada", q: "you / Have / got / a / pet / ?", options: ["Have you got a pet?", "You have got a pet?", "Got you have a pet?", "Have got you a pet?"], tip: "En las preguntas, have va delante: Have you got…?" },
        { i: "Elige la frase bien ordenada", q: "got / The / tree / has / lights", options: ["The tree has got lights.", "The lights has got tree.", "The tree got has lights.", "Has got the tree lights."] },
        { i: "Elige la frase bien ordenada", q: "got / We / haven't / snow", options: ["We haven't got snow.", "We got haven't snow.", "Haven't we got snow.", "Snow we haven't got."] }
      ]
    },
    {
      title: "Questions",
      questions: [
        { i: "Elige la pregunta bien ordenada", q: "your / What's / name / ?", options: ["What's your name?", "Your name what's?", "What's name your?", "Name what's your?"] },
        { i: "Elige la pregunta bien ordenada", q: "old / How / you / are / ?", options: ["How old are you?", "How are you old?", "Old how are you?", "Are you how old?"] },
        { i: "Elige la pregunta bien ordenada", q: "there / a / Is / star / ?", options: ["Is there a star?", "There is a star?", "Is a there star?", "A star is there?"] },
        { i: "Elige la pregunta bien ordenada", q: "there / Are / presents / any / ?", options: ["Are there any presents?", "There are any presents?", "Any presents are there?", "Are any there presents?"] },
        { i: "Elige la pregunta bien ordenada", q: "you / Can / skate / ?", options: ["Can you skate?", "You can skate?", "Skate can you?", "Can skate you?"] },
        { i: "Elige la pregunta bien ordenada", q: "is / Where / Santa / ?", options: ["Where is Santa?", "Santa is where?", "Is where Santa?", "Where Santa is?"] },
        { i: "Elige la pregunta bien ordenada", q: "you / Do / like / cookies / ?", options: ["Do you like cookies?", "You do like cookies?", "Like you do cookies?", "Do like you cookies?"] },
        { i: "Elige la pregunta bien ordenada", q: "many / How / bells / there / are / ?", options: ["How many bells are there?", "How many there are bells?", "How bells many are there?", "Are there how many bells?"] },
        { i: "Elige la pregunta bien ordenada", q: "colour / What / is / it / ?", options: ["What colour is it?", "What is colour it?", "It is what colour?", "Colour what is it?"] },
        { i: "Elige la pregunta bien ordenada", q: "the weather / What's / like / ?", options: ["What's the weather like?", "What's like the weather?", "The weather what's like?", "Like what's the weather?"] }
      ]
    },
    {
      title: "Dear Santa…",
      questions: [
        { i: "Elige la frase bien ordenada", q: "Santa / Dear / ,", options: ["Dear Santa,", "Santa Dear,", ", Dear Santa", "Dear , Santa"], tip: "Las cartas empiezan con Dear… (Querido…)." },
        { i: "Elige la frase bien ordenada", q: "good / am / I / girl / a", options: ["I am a good girl.", "I am a girl good.", "Am I a good girl.", "A good girl am I."] },
        { i: "Elige la frase bien ordenada", q: "like / I'd / a / doll", options: ["I'd like a doll.", "I'd a doll like.", "Like I'd a doll.", "A doll like I'd."], tip: "I'd like… = Me gustaría…" },
        { i: "Elige la frase bien ordenada", q: "you / Thank / much / very", options: ["Thank you very much.", "Thank very much you.", "You thank very much.", "Very much you thank."] },
        { i: "Elige la frase bien ordenada", q: "is / Santa / sleeping / not", options: ["Santa is not sleeping.", "Santa not is sleeping.", "Sleeping is not Santa.", "Not Santa is sleeping."] },
        { i: "Elige la frase bien ordenada", q: "are / The elves / presents / wrapping", options: ["The elves are wrapping presents.", "The elves wrapping are presents.", "Presents are the elves wrapping.", "The elves are presents wrapping."], tip: "Wrap = envolver. Are wrapping = están envolviendo." },
        { i: "Elige la frase bien ordenada", q: "snowing / It's", options: ["It's snowing.", "Snowing it's.", "It snowing is.", "Is snowing it."] },
        { i: "Elige la frase bien ordenada", q: "am / I / a / letter / writing", options: ["I am writing a letter.", "I writing am a letter.", "I am a letter writing.", "Am I writing letter a."] },
        { i: "Elige la frase bien ordenada", q: "Christmas / love / I", options: ["I love Christmas.", "Christmas I love.", "Love I Christmas.", "I Christmas love."] },
        { i: "Elige la frase bien ordenada", q: "Alba / from / Love", options: ["Love from Alba", "From love Alba", "Alba from love", "Love Alba from"], tip: "Las cartas acaban con Love from… (Con cariño, …)." }
      ]
    }
  ]
});
