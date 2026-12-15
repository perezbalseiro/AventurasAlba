/* Tierra 6: ropa de invierno, comida y gustos, el tiempo, días y meses, la familia y el cuerpo. */
GAME.addSubject({
  id: "pueblo",
  name: "My world",
  land: "El Pueblo Nevado",
  icon: "⛄",
  color: "#00897b",
  intro: "En el pueblo de Snowberry la gente se ha quedado sin palabras para vestirse, comer y saludar. ¡Ayúdales a prepararse para la fiesta!",
  ending: "Todo el pueblo canta en la plaza: «We wish you a Merry Christmas, Alba!»",
  levels: [
    {
      title: "Winter clothes",
      questions: [
        { i: "¿Qué es?", q: "What is it?", pic: "🧣", options: ["a scarf", "a hat", "a coat", "a sock"] },
        { i: "¿Qué son?", q: "What are they?", pic: "🧤", options: ["gloves", "boots", "socks", "shoes"] },
        { i: "¿Qué es?", q: "What is it?", pic: "🧥", options: ["a coat", "a dress", "a skirt", "a T-shirt"] },
        { i: "¿Qué son?", q: "What are they?", pic: "👢", options: ["boots", "gloves", "trousers", "hats"] },
        { i: "¿Qué es?", q: "What is it?", pic: "👗", options: ["a dress", "a jumper", "a coat", "a scarf"] },
        { i: "¿Qué significa?", q: "jumper", options: ["jersey", "chaqueta", "falda", "pijama"], oes: true },
        { i: "¿Qué significa?", q: "trousers", pic: "👖", options: ["pantalones", "calcetines", "zapatos", "camisa"], oes: true },
        { i: "Completa la frase", q: "It’s cold! Put on your ___.", pic: "🥶", options: ["coat", "swimsuit", "sunglasses", "shorts"] },
        { i: "¿Qué lleva Alba?", q: "Alba is wearing a red ___.", pic: "👗", options: ["dress", "trousers", "boots", "gloves"], tip: "Is wearing = lleva puesto." },
        { i: "Completa la frase", q: "Santa’s hat is red ___ white.", pic: "🎅", options: ["and", "but", "or", "is"] }
      ]
    },
    {
      title: "Christmas food",
      questions: [
        { i: "¿Qué es?", q: "What is it?", pic: "🍪", options: ["a cookie", "a cake", "a sweet", "an apple"] },
        { i: "¿Qué es?", q: "What is it?", pic: "🥛", options: ["milk", "water", "juice", "tea"] },
        { i: "¿Qué es?", q: "What is it?", pic: "🍰", options: ["cake", "bread", "cheese", "soup"] },
        { i: "¿Qué es?", q: "What is it?", pic: "🍫", options: ["chocolate", "cheese", "carrot", "chicken"] },
        { i: "¿Qué es?", q: "What is it?", pic: "🥕", options: ["a carrot", "an orange", "a banana", "a tomato"], tip: "¡A los renos les encantan las carrots!" },
        { i: "¿Qué dejamos a Santa?", q: "We leave ___ and cookies for Santa.", pic: "🥛🍪", options: ["milk", "pizza", "fish", "eggs"] },
        { i: "¿Qué significa?", q: "I like turkey.", pic: "🦃", options: ["Me gusta el pavo.", "No me gusta el pavo.", "Me gusta el pollo.", "Tengo un pavo."], oes: true },
        { i: "Responde", q: "Do you like chocolate?", pic: "🍫😋", options: ["Yes, I do.", "No, I don’t.", "Yes, I am.", "Yes, I like."], tip: "Do you like…? → Yes, I do. / No, I don’t." },
        { i: "Responde", q: "Do you like onions?", pic: "🧅🤢", options: ["No, I don’t.", "Yes, I do.", "No, I’m not.", "No, I like."] },
        { i: "Completa la frase", q: "She ___ grapes.", pic: "🍇", options: ["likes", "like", "liking", "is like"], tip: "Con he / she / it el verbo lleva -s: she likes." }
      ]
    },
    {
      title: "Weather, days & months",
      questions: [
        { i: "¿Qué tiempo hace?", q: "What’s the weather like?", pic: "🌨️", options: ["It’s snowing.", "It’s sunny.", "It’s hot.", "It’s windy."] },
        { i: "¿Qué tiempo hace?", q: "What’s the weather like?", pic: "☀️", options: ["It’s sunny.", "It’s raining.", "It’s snowing.", "It’s cloudy."] },
        { i: "¿Qué tiempo hace?", q: "What’s the weather like?", pic: "🌧️", options: ["It’s raining.", "It’s sunny.", "It’s snowing.", "It’s hot."] },
        { i: "¿Qué tiempo hace?", q: "What’s the weather like?", pic: "💨", options: ["It’s windy.", "It’s sunny.", "It’s raining.", "It’s snowing."] },
        { i: "¿En qué estación estamos?", q: "Christmas is in…", pic: "❄️", options: ["winter", "summer", "spring", "autumn"] },
        { i: "¿Qué mes va después?", q: "October, November, …", options: ["December", "January", "September", "March"] },
        { i: "¿Qué mes es?", q: "The first month of the year is…", options: ["January", "December", "June", "May"] },
        { i: "¿Qué día va después?", q: "Monday, Tuesday, …", options: ["Wednesday", "Thursday", "Sunday", "Friday"] },
        { i: "¿Qué significa?", q: "Saturday", options: ["sábado", "domingo", "viernes", "jueves"], oes: true },
        { i: "¿Cuándo es el cumpleaños de Alba?", q: "Alba’s birthday is in…", pic: "🎂", options: ["September", "December", "April", "July"], tip: "¡Alba cumple años el 22 de septiembre!" }
      ]
    },
    {
      title: "Family & me",
      questions: [
        { i: "¿Qué significa?", q: "grandmother", pic: "👵", options: ["abuela", "madre", "hermana", "tía"], oes: true },
        { i: "¿Qué significa?", q: "brother", options: ["hermano", "padre", "primo", "abuelo"], oes: true },
        { i: "¿Qué significa?", q: "cousin", options: ["primo / prima", "tío / tía", "hermano", "sobrino"], oes: true },
        { i: "Completa", q: "My father’s father is my ___.", pic: "👴", options: ["grandfather", "brother", "uncle", "cousin"] },
        { i: "¿Qué parte del cuerpo es?", q: "What is it?", pic: "👃", options: ["nose", "mouth", "ear", "eye"] },
        { i: "¿Qué parte del cuerpo es?", q: "What is it?", pic: "👂", options: ["ear", "eye", "hand", "nose"] },
        { i: "¿Qué parte del cuerpo es?", q: "What is it?", pic: "✋", options: ["hand", "foot", "head", "arm"] },
        { i: "¿Cómo se siente?", q: "How does she feel?", pic: "😀", options: ["happy", "sad", "angry", "tired"] },
        { i: "¿Cómo se siente?", q: "How does he feel?", pic: "😢", options: ["sad", "happy", "hungry", "funny"] },
        { i: "Responde", q: "How are you?", pic: "🙂", options: ["I’m fine, thank you.", "I’m eight.", "I’m Alba.", "It’s sunny."] }
      ]
    }
  ]
});
