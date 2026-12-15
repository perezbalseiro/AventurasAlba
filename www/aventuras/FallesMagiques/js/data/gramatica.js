/* Racó 3: gramàtica. Articles i apostrofació, contraccions, masculí i femení, singular i plural, adjectius i contraris. */
GAME.addSubject({
  id: "gramatica",
  name: "Gramàtica",
  land: "L’Ofrena de les Paraules",
  icon: "💐",
  color: "#d81b60",
  intro: "En la Ofrena, cada ramo de flores lleva su palabra. ¡El Ninot ha mezclado los artículos y los plurales! Ordena los ramos.",
  ending: "El manto de la Virgen queda precioso, con cada flor en su sitio. Les falleres somriuen: «Quina ofrena més bonica, {alba}!»",
  levels: [
    {
      title: "Articles: el, la, l’, els, les",
      questions: [
        { i: "¿Qué artículo va en el hueco?", q: "___ gos", options: ["el", "la", "l’", "les"] },
        { i: "¿Qué artículo va en el hueco?", q: "___ taula", options: ["la", "el", "l’", "els"] },
        { i: "¿Qué artículo va en el hueco?", q: "___ arbre", options: ["l’", "el", "la", "les"], tip: "Davant de vocal o h, el i la s’apostrofen: l’arbre, l’hora." },
        { i: "¿Qué artículo va en el hueco?", q: "___ escola", options: ["l’", "la", "el", "els"] },
        { i: "¿Qué artículo va en el hueco?", q: "___ home", options: ["l’", "el", "la", "els"] },
        { i: "¿Qué artículo va en el hueco?", q: "___ llibres", options: ["els", "les", "el", "l’"] },
        { i: "¿Qué artículo va en el hueco?", q: "___ flors", options: ["les", "els", "la", "l’"] },
        { i: "¿Qué artículo va en el hueco?", q: "___ aigua", options: ["l’", "la", "el", "les"] },
        { i: "Contracción", q: "Anem a + el parc =", options: ["al parc", "a el parc", "el parc", "als parc"], tip: "a + el = al; de + el = del; per + el = pel." },
        { i: "Contracción", q: "Vinc de + el col·legi =", options: ["del col·legi", "de el col·legi", "dels col·legi", "al col·legi"] }
      ]
    },
    {
      title: "Masculí i femení",
      questions: [
        { i: "¿Cuál es el femenino?", q: "el gat", options: ["la gata", "la gate", "la gatessa", "la gat"] },
        { i: "¿Cuál es el femenino?", q: "el cosí", options: ["la cosina", "la cosí", "la cosa", "la cosisa"] },
        { i: "¿Cuál es el femenino?", q: "el professor", options: ["la professora", "la professor", "la professoressa", "la professera"] },
        { i: "¿Cuál es el femenino?", q: "el nebot", options: ["la neboda", "la nebota", "la nebet", "la nebodessa"] },
        { i: "¿Cuál es el femenino?", q: "el rei", options: ["la reina", "la reia", "la regina", "la reixa"] },
        { i: "¿Cuál es el femenino?", q: "el gall", options: ["la gallina", "la galla", "la gal·la", "la gallessa"] },
        { i: "¿Cuál es el femenino?", q: "el bou", options: ["la vaca", "la boua", "la bova", "la ovella"] },
        { i: "¿Cuál es el masculino?", q: "la germana", options: ["el germà", "el germano", "el germana", "el germanet"] },
        { i: "¿Cuál es el masculino?", q: "l’alumna", options: ["l’alumne", "l’alumno", "l’alumna", "l’alumnet"] },
        { i: "¿Cuál es el masculino?", q: "la fallera", options: ["el faller", "el fallero", "el fallera", "el fallet"] }
      ]
    },
    {
      title: "Singular i plural",
      questions: [
        { i: "¿Cuál es el plural?", q: "la casa", options: ["les cases", "les casas", "els cases", "les casses"] },
        { i: "¿Cuál es el plural?", q: "el gos", options: ["els gossos", "els gosos", "els gos", "les gosses"] },
        { i: "¿Cuál es el plural?", q: "el peix", options: ["els peixos", "els peixs", "els peixes", "els peis"] },
        { i: "¿Cuál es el plural?", q: "la mà", options: ["les mans", "les mas", "les màs", "les manes"] },
        { i: "¿Cuál es el plural?", q: "la flor", options: ["les flors", "les flores", "les flor", "els flors"] },
        { i: "¿Cuál es el plural?", q: "la platja", options: ["les platges", "les platjas", "les platjes", "les plages"], tip: "La j canvia a g davant de e: platja → platges." },
        { i: "¿Cuál es el plural?", q: "la taronja", options: ["les taronges", "les taronjes", "les taronjas", "les taronxes"] },
        { i: "¿Cuál es el plural?", q: "el braç", options: ["els braços", "els braçs", "els brasos", "els braçes"] },
        { i: "¿Cuál es el plural?", q: "l’amic", options: ["els amics", "els amigs", "els amices", "les amics"] },
        { i: "¿Cuál es el singular?", q: "els llapis", options: ["el llapis", "el llapi", "el llapiç", "la llapis"], tip: "Llapis és igual en singular i en plural." }
      ]
    },
    {
      title: "Adjectius i contraris",
      questions: [
        { i: "Elige el contrario", q: "gran", options: ["xicotet", "alt", "gros", "llarg"] },
        { i: "Elige el contrario", q: "alt", options: ["baix", "gran", "prim", "llarg"] },
        { i: "Elige el contrario", q: "content", options: ["trist", "alegre", "cansat", "simpàtic"] },
        { i: "Elige el contrario", q: "nou", options: ["vell", "bonic", "car", "net"] },
        { i: "Elige el contrario", q: "calent", options: ["fred", "tebi", "roig", "sec"] },
        { i: "Elige el contrario", q: "ple", options: ["buit", "gran", "pesat", "rodó"] },
        { i: "Elige el contrario", q: "net", options: ["brut", "clar", "nou", "blanc"] },
        { i: "Elige el contrario", q: "obrir", options: ["tancar", "entrar", "eixir", "pujar"] },
        { i: "Elige el contrario", q: "dia", options: ["nit", "vesprada", "sol", "matí"] },
        { i: "Elige el adjetivo correcto", q: "Les falles són molt ___.", options: ["boniques", "bonics", "bonica", "bonic"] }
      ]
    }
  ]
});
