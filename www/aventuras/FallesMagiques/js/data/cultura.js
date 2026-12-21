/* Racó 6: cultura valenciana. Les Falles, tradicions i llocs, parlem, expressions. */
GAME.addSubject({
  id: "cultura",
  name: "Cultura valenciana",
  land: "La Cremà",
  icon: "🔥",
  color: "#c62828",
  intro: "¡Es la última noche! Para que la Cremà salga bien, demuestra que conoces las tradiciones valencianas. El Ninot Embolicaire te espera…",
  ending: "El Ninot Embolicaire s’emociona: «Ho has desembolicat tot!». I com que és el ninot més simpàtic de l’any, l’indulten i no es crema. Visca les Falles i visca {alba}!",
  levels: [
    {
      title: "Les Falles",
      questions: [
        { i: "Elige la respuesta", q: "Les figures grans i divertides de les falles es diuen…", options: ["ninots", "gegants", "nanos", "pallassos"] },
        { i: "Elige la respuesta", q: "El ninot que se salva del foc és el ninot…", options: ["indultat", "cremat", "perdut", "gegant"] },
        { i: "Elige la respuesta", q: "El dia que es munten les falles al carrer és…", options: ["la Plantà", "la Cremà", "l’Ofrena", "la Mascletà"] },
        { i: "Elige la respuesta", q: "La nit que es cremen les falles és…", options: ["la Cremà", "la Plantà", "la Despertà", "l’Ofrena"] },
        { i: "Elige la respuesta", q: "Les falleres porten flors a la Mare de Déu en…", options: ["l’Ofrena", "la Cremà", "la Plantà", "la Mascletà"] },
        { i: "Elige la respuesta", q: "Els petards que es tiren al migdia a la plaça de l’Ajuntament són la…", options: ["mascletà", "cremà", "plantà", "ofrena"] },
        { i: "Elige la respuesta", q: "La falla menuda, pensada per als xiquets, és la falla…", options: ["infantil", "gran", "major", "de foc"] },
        { i: "Elige la respuesta", q: "El lloc on es reuneixen els fallers és el…", options: ["casal", "castell", "mercat", "camp"] },
        { i: "Elige la respuesta", q: "Les Falles s’acaben el 19 de març, dia de…", options: ["Sant Josep", "Sant Joan", "Sant Vicent", "Nadal"] },
        { i: "Elige la respuesta", q: "El que mengem en Falles amb xocolate són…", options: ["bunyols", "croquetes", "galetes", "torrons"] }
      ]
    },
    {
      title: "Tradicions i llocs",
      questions: [
        { i: "Elige la respuesta", q: "L’orxata es fa amb…", options: ["xufes", "taronges", "ametles", "arròs"] },
        { i: "Elige la respuesta", q: "La paella valenciana es fa sobretot amb…", options: ["arròs", "macarrons", "creïlles", "pa"] },
        { i: "Elige la respuesta", q: "Les Fogueres de Sant Joan es fan a…", options: ["Alacant", "Castelló", "València", "Morella"] },
        { i: "Elige la respuesta", q: "Les festes de la Magdalena són a…", options: ["Castelló", "Alacant", "Elx", "Gandia"] },
        { i: "Elige la respuesta", q: "La Comunitat Valenciana té tres províncies: València, Alacant i…", options: ["Castelló", "Múrcia", "Terol", "Conca"] },
        { i: "Elige la respuesta", q: "El riu que passava per la ciutat de València és el…", options: ["Túria", "Xúquer", "Segura", "Ebre"] },
        { i: "Elige la respuesta", q: "La fruita més famosa de la Comunitat Valenciana és…", options: ["la taronja", "el plàtan", "la pinya", "el kiwi"] },
        { i: "Elige la respuesta", q: "La festa de Moros i Cristians més coneguda és a…", options: ["Alcoi", "Benidorm", "Sagunt", "Dénia"] },
        { i: "Elige la respuesta", q: "El Misteri, una obra de teatre cantada molt antiga, és d’…", options: ["Elx", "Alzira", "Xàtiva", "Llíria"] },
        { i: "Elige la respuesta", q: "El mar que banya la costa valenciana és la mar…", options: ["Mediterrània", "Cantàbrica", "Roja", "del Nord"] }
      ]
    },
    {
      title: "Parlem!",
      questions: [
        { i: "¿Qué respondes?", q: "Com et dius?", options: ["Em dic Alba.", "Tinc huit anys.", "Visc a València.", "Molt bé, gràcies."] },
        { i: "¿Qué respondes?", q: "Quants anys tens?", options: ["Tinc huit anys.", "Em dic Alba.", "Són les huit.", "Sóc de València."] },
        { i: "¿Qué respondes?", q: "On vius?", options: ["Visc a València.", "Em dic Alba.", "Tinc un gat.", "Vaig a l’escola."] },
        { i: "¿Qué respondes?", q: "Com estàs?", options: ["Molt bé, gràcies.", "Em dic Alba.", "Tinc huit anys.", "Bona nit."] },
        { i: "¿Qué dices?", q: "Al matí, quan arribes a l’escola, dius…", options: ["Bon dia!", "Bona nit!", "Adéu!", "Bon profit!"] },
        { i: "¿Qué dices?", q: "Abans d’anar a dormir dius…", options: ["Bona nit!", "Bon dia!", "Bon profit!", "Hola!"] },
        { i: "¿Qué dices?", q: "Quan algú està menjant li dius…", options: ["Bon profit!", "Bona nit!", "Fins demà!", "Perdó!"] },
        { i: "¿Qué dices?", q: "Quan et donen un regal dius…", options: ["Gràcies!", "Perdó!", "Adéu!", "Bon dia!"] },
        { i: "¿Qué dices?", q: "Per a demanar alguna cosa amb educació dius…", options: ["per favor", "de res", "fins ara", "bon profit"] },
        { i: "¿Qué dices?", q: "Quan te’n vas de l’escola dius…", options: ["Fins demà!", "Bon dia!", "Bon profit!", "Moltes gràcies!"] }
      ]
    },
    {
      title: "Expressions",
      questions: [
        { i: "¿Qué significa?", q: "Som-hi!", oes: true, options: ["¡Vamos!", "¡Somos!", "¡Hola!", "¡Adiós!"] },
        { i: "¿Qué significa?", q: "De res.", oes: true, options: ["De nada.", "Nada más.", "Por favor.", "Muy bien."] },
        { i: "¿Qué significa?", q: "Tinc son.", oes: true, options: ["Tengo sueño.", "Tengo hambre.", "Tengo frío.", "Tengo sed."] },
        { i: "¿Qué significa?", q: "Tinc set.", oes: true, options: ["Tengo sed.", "Tengo siete.", "Tengo sueño.", "Tengo prisa."] },
        { i: "¿Qué significa?", q: "M’agrada molt.", oes: true, options: ["Me gusta mucho.", "Me agrada poco.", "No me gusta.", "Me duele mucho."] },
        { i: "¿Qué significa?", q: "Fins demà!", oes: true, options: ["¡Hasta mañana!", "¡Hasta luego!", "¡Buenos días!", "¡Hasta nunca!"] },
        { i: "¿Qué significa?", q: "xiquet", oes: true, options: ["niño", "chico grande", "chiste", "pequeño"] },
        { i: "¿Qué significa?", q: "Quina calor!", oes: true, options: ["¡Qué calor!", "¡Qué frío!", "¡Qué color!", "¡Cuánto calor tienes!"] },
        { i: "¿Cómo se dice en valenciano?", q: "¡Feliz cumpleaños!", qes: true, options: ["Per molts anys!", "Bon Nadal!", "Bon profit!", "Moltes gràcies!"] },
        { i: "¿Cómo se dice en valenciano?", q: "Lo siento.", qes: true, options: ["Ho sent.", "Ho sente molt bé.", "Lo sent.", "Ho sentir."] }
      ]
    }
  ]
});
