/* Racó 4: els verbs. Present, ser i estar, passat i futur, ordenar frases. */
GAME.addSubject({
  id: "verbs",
  name: "Els verbs",
  land: "La Plantà dels Verbs",
  icon: "🎭",
  color: "#8e24aa",
  intro: "Es la noche de la Plantà y hay que montar la falla. ¡Pero el Ninot ha cambiado los verbos de las instrucciones! Arréglalos.",
  ending: "La falla queda plantada, alta i preciosa. L’artista faller et dona la mà: «Gràcies per la teua ajuda, {alba}!»",
  levels: [
    {
      title: "El present",
      questions: [
        { i: "Completa (cantar)", q: "Jo ___ una cançó.", options: ["cante", "cantes", "canta", "cantem"] },
        { i: "Completa (cantar)", q: "Tu ___ molt bé.", options: ["cantes", "cante", "canten", "canteu"] },
        { i: "Completa (ballar)", q: "Ella ___ a la plaça.", options: ["balla", "balle", "ballen", "balles"] },
        { i: "Completa (jugar)", q: "Nosaltres ___ al pati.", options: ["juguem", "jugueu", "juguen", "juga"] },
        { i: "Completa (parlar)", q: "Vosaltres ___ valencià.", options: ["parleu", "parlem", "parlen", "parla"] },
        { i: "Completa (menjar)", q: "Ells ___ paella.", options: ["mengen", "mengem", "menja", "menges"] },
        { i: "Completa (dormir)", q: "Nosaltres ___ molt.", options: ["dormim", "dormiu", "dormen", "dorm"] },
        { i: "Completa (llegir)", q: "L’Alba ___ un conte.", options: ["llig", "lligen", "llegim", "llegiu"] },
        { i: "Completa (escriure)", q: "Jo ___ una carta.", options: ["escric", "escrius", "escriu", "escriuen"] },
        { i: "Completa (beure)", q: "Tu ___ aigua.", options: ["beus", "bec", "beuen", "bevem"] }
      ]
    },
    {
      title: "Ser i estar",
      questions: [
        { i: "Completa", q: "Jo ___ l’Alba.", options: ["sóc", "és", "som", "són"] },
        { i: "Completa", q: "Ella ___ fallera.", options: ["és", "sóc", "som", "sou"] },
        { i: "Completa", q: "Nosaltres ___ amics.", options: ["som", "són", "sou", "és"] },
        { i: "Completa", q: "Vosaltres ___ germans.", options: ["sou", "som", "són", "és"] },
        { i: "Completa", q: "Les falles ___ molt grans.", options: ["són", "som", "sou", "és"] },
        { i: "Completa", q: "Jo ___ cansada.", options: ["estic", "estàs", "està", "estan"] },
        { i: "Completa", q: "Tu ___ content.", options: ["estàs", "estic", "estem", "estan"] },
        { i: "Completa", q: "Els fallers ___ a la plaça.", options: ["estan", "estem", "esteu", "està"] },
        { i: "Completa", q: "Nosaltres ___ al casal.", options: ["estem", "esteu", "estan", "estic"] },
        { i: "¿Qué significa?", q: "Tinc gana.", oes: true, options: ["Tengo hambre.", "Tengo ganas.", "Tengo sueño.", "Tengo frío."] }
      ]
    },
    {
      title: "Passat i futur",
      questions: [
        { i: "Completa en pasado", q: "Ahir jo ___ al parc.", options: ["vaig anar", "aniré", "vaig", "anem"] },
        { i: "Completa en pasado", q: "Ahir nosaltres ___ paella.", options: ["vam menjar", "menjarem", "mengem", "menge"] },
        { i: "Completa en pasado", q: "Ahir ella ___ un dibuix.", options: ["va fer", "farà", "fa", "fem"] },
        { i: "Completa en futuro", q: "Demà jo ___ a la platja.", options: ["aniré", "vaig anar", "vaig", "anava"] },
        { i: "Completa en futuro", q: "Demà nosaltres ___ al pati.", options: ["jugarem", "vam jugar", "juguem", "jugàvem"] },
        { i: "Completa en futuro", q: "Demà ella ___ un llibre.", options: ["llegirà", "va llegir", "llig", "llegia"] },
        { i: "¿Cuándo pasa?", q: "Ahir vaig veure la mascletà.", options: ["passat", "present", "futur"] },
        { i: "¿Cuándo pasa?", q: "Ara menge bunyols.", options: ["present", "passat", "futur"] },
        { i: "¿Cuándo pasa?", q: "Demà cremarem la falla.", options: ["futur", "passat", "present"] },
        { i: "¿Qué significa?", q: "ahir", oes: true, options: ["ayer", "mañana", "hoy", "ahora"] }
      ]
    },
    {
      title: "Ordena la frase",
      questions: [
        { i: "Elige la frase bien ordenada", q: "fallera / és / L’Alba", options: ["L’Alba és fallera.", "És fallera l’Alba és.", "Fallera l’Alba és.", "L’Alba fallera és."] },
        { i: "Elige la frase bien ordenada", q: "agrada / M’ / la paella", options: ["M’agrada la paella.", "Paella la m’agrada.", "Agrada m’ la paella.", "M’ la paella agrada."] },
        { i: "Elige la frase bien ordenada", q: "un gat / Tinc / negre", options: ["Tinc un gat negre.", "Tinc negre un gat.", "Un gat negre tinc.", "Negre tinc un gat."] },
        { i: "Elige la frase bien ordenada", q: "a València / Visc", options: ["Visc a València.", "A visc València.", "València a visc.", "Visc València a."] },
        { i: "Elige la frase bien ordenada", q: "dius / Com / et", options: ["Com et dius?", "Et com dius?", "Dius com et?", "Com dius et?"] },
        { i: "Elige la frase bien ordenada", q: "anys / huit / Tinc", options: ["Tinc huit anys.", "Huit tinc anys.", "Anys tinc huit.", "Tinc anys huit."] },
        { i: "Elige la frase bien ordenada", q: "la falla / Cremen / a la nit", options: ["Cremen la falla a la nit.", "La nit cremen a falla.", "A la falla cremen nit.", "Cremen nit a la falla."] },
        { i: "Elige la frase bien ordenada", q: "és / El cel / blau", options: ["El cel és blau.", "Blau el cel és.", "És el blau cel.", "El blau és cel."] },
        { i: "Elige la frase bien ordenada", q: "a l’escola / Anem / caminant", options: ["Anem a l’escola caminant.", "Caminant a anem l’escola.", "L’escola anem a caminant.", "Anem caminant l’escola a."] },
        { i: "Elige la frase bien ordenada", q: "molt / La música / m’agrada", options: ["M’agrada molt la música.", "Molt la música m’agrada molt.", "La m’agrada música molt.", "Música molt la m’agrada."] }
      ]
    }
  ]
});
