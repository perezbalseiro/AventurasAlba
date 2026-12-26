/* Cuidado 3: jugar con Simba. Mismo formato que comida.js. */
GAME.addSubject({
  id: "juegos",
  name: "Jugar con Simba",
  hecho: "🔔 ¡Simba ya ha jugado!",
  land: "La Alfombra de los Juegos",
  icon: "🧶",
  color: "#ab47bc",
  intro: "¡Hora de jugar! Simba quiere correr detrás del ovillo, pero Pulgón lo ha enredado todo y ha metido un cascabel entre los juguetes.",
  ending: "¡Qué divertido! Simba ha dado volteretas, ha cazado el ovillo y ha encontrado el cascabel dentro del castillo de bloques.",
  // Simba con su ovillo de lana
  premio: () => SIMBA('<circle cx="26" cy="85" r="13" fill="#ec407a"/><path d="M15 80 Q27 78 37 90 M14 87 Q24 84 32 97 M20 74 Q32 76 39 84 M25 72 Q18 82 22 97" stroke="#ad1457" stroke-width="1.6" fill="none"/><path d="M37 93 Q50 101 62 94 T88 96" stroke="#ec407a" stroke-width="2" fill="none" stroke-linecap="round"/>'),
  levels: [
    {
      title: "El ovillo de lana",
      questions: [
        { m: "mates", q: "Un ovillo tiene 100 metros de lana y Simba ha desenrollado 46. ¿Cuántos metros quedan?", options: ["54", "64", "46", "146"] },
        { m: "mates", q: "Simba da 3 saltos de 2 metros cada uno. ¿Cuántos metros avanza?", options: ["6", "5", "8", "9"] },
        { m: "lengua", q: "¿Qué es un ovillo?", options: ["una bola de hilo o lana", "un huevo pequeño", "un zapato viejo", "una caja de cartón"] },
        { m: "lengua", q: "¿Cuál es el diminutivo de «pelota»?", options: ["pelotita", "pelotón", "pelotazo", "pelotera"] },
        { m: "val", q: "¿Cómo se dice «juguete» en valenciano?", pic: "🧸", qes: true, options: ["joguet", "jaqueta", "jutge", "jardí"] },
        { m: "val", i: "Completa la frase", q: "Els gats ___ amb la pilota.", options: ["juguen", "juga", "jugar", "jugues"] },
        { m: "nat", q: "¿De qué animal sacamos la lana?", options: ["de la oveja", "de la vaca", "de la gallina", "del cerdo"] },
        { m: "nat", q: "¿Qué fuerza hace que una pelota caiga al suelo?", options: ["la gravedad", "la electricidad", "el viento", "la luz"] },
        { m: "soc", q: "¿Quién hace ropa cosiendo telas?", options: ["el sastre", "el fontanero", "el agricultor", "el bombero"] },
        { m: "eng", i: "¿Qué es?", q: "What is it?", pic: "⚽", options: ["a ball", "a book", "a bed", "a bag"] }
      ]
    },
    {
      title: "La caña de plumas",
      questions: [
        { m: "mates", q: "La caña tiene plumas de 3 colores y hay 7 de cada color. ¿Cuántas plumas tiene?", options: ["21", "10", "24", "14"] },
        { m: "mates", q: "¿Qué número es par?", options: ["48", "37", "51", "29"] },
        { m: "lengua", q: "En «Simba salta muy alto», ¿cuál es el verbo?", options: ["salta", "Simba", "muy", "alto"] },
        { m: "val", i: "Elige lo contrario", q: "El contrari de «ràpid» és…", options: ["lent", "alt", "fort", "xicotet"] },
        { m: "nat", q: "¿Qué animales tienen plumas?", pic: "🪶", options: ["las aves", "los mamíferos", "los peces", "los insectos"] },
        { m: "nat", q: "Cuando corremos y saltamos, el corazón late…", options: ["más deprisa", "más despacio", "más bajito", "al revés"] },
        { m: "soc", q: "Cuando jugamos con otros niños, lo más justo es…", options: ["respetar los turnos", "hacer trampas", "jugar siempre el primero", "cambiar las reglas"] },
        { m: "soc", q: "¿Qué juego tradicional consiste en saltar por casillas pintadas en el suelo?", options: ["la rayuela", "el ajedrez", "el parchís", "la petanca"] },
        { m: "eng", i: "¿Qué significa?", q: "jump", oes: true, options: ["saltar", "dormir", "comer", "nadar"] },
        { m: "eng", i: "¿Qué significa?", q: "Let’s play!", oes: true, options: ["¡Vamos a jugar!", "¡Vamos a dormir!", "¡Vamos a comer!", "¡Vamos a casa!"] }
      ]
    },
    {
      title: "El escondite",
      questions: [
        { m: "mates", q: "Alba cuenta de 10 en 10: 340, 350, 360… ¿Qué número sigue?", options: ["370", "361", "460", "380"] },
        { m: "mates", q: "Hay 5 cajas y en cada una hay 5 juguetes. ¿Cuántos juguetes hay?", options: ["25", "10", "20", "30"] },
        { m: "lengua", q: "¿Qué es lo contrario de «encontrar»?", options: ["perder", "buscar", "mirar", "guardar"] },
        { m: "lengua", q: "¿Qué frase expresa sorpresa?", options: ["¡Qué escondite tan bueno!", "¿Dónde está Simba?", "Simba está en la caja.", "Mira debajo de la cama."] },
        { m: "val", q: "¿Cómo se dice «debajo» en valenciano?", qes: true, options: ["davall", "damunt", "davant", "dins"] },
        { m: "val", i: "¿Qué significa?", q: "On està Simba?", oes: true, options: ["¿Dónde está Simba?", "¿Quién es Simba?", "¿Cómo está Simba?", "¿Cuándo viene Simba?"] },
        { m: "nat", q: "¿Por qué ven tan bien los gatos cuando hay poca luz?", options: ["porque sus pupilas se agrandan mucho", "porque sus ojos hacen luz", "porque cierran los ojos", "porque comen zanahorias"] },
        { m: "nat", q: "Para que se forme una sombra hace falta…", options: ["luz", "agua", "viento", "ruido"] },
        { m: "soc", q: "Un plano de la casa nos la enseña vista…", options: ["desde arriba", "desde abajo", "desde la calle", "desde el sofá"] },
        { m: "eng", q: "¿Cómo se dice «debajo de la cama» en inglés?", qes: true, options: ["under the bed", "on the bed", "in the bed", "next to the bed"] }
      ]
    },
    {
      title: "El castillo de bloques",
      questions: [
        { m: "mates", q: "¿Qué cuerpo geométrico tiene 6 caras cuadradas?", options: ["el cubo", "la esfera", "el cilindro", "el cono"] },
        { m: "mates", q: "El castillo tiene 28 bloques rojos y 35 azules. ¿Cuántos bloques tiene?", options: ["63", "53", "62", "73"] },
        { m: "lengua", q: "¿Qué palabra es compuesta?", options: ["rompecabezas", "castillo", "muñeca", "bloque"], tip: "Rompecabezas = rompe + cabezas." },
        { m: "val", q: "¿Cómo se dice «amarillo» en valenciano?", qes: true, options: ["groc", "roig", "verd", "gris"] },
        { m: "nat", q: "¿De dónde sale la madera de los bloques?", pic: "🪵", options: ["de los árboles", "de las rocas", "del mar", "de las ovejas"] },
        { m: "nat", q: "¿Cuál de estos juguetes es el más blando?", options: ["un peluche", "un bloque de madera", "una canica de cristal", "un coche de metal"] },
        { m: "soc", q: "¿Quiénes vivían en los castillos en la Edad Media?", pic: "🏰", options: ["los nobles", "los astronautas", "los dinosaurios", "los faraones"] },
        { m: "soc", q: "¿Desde dónde vigilaban los soldados de un castillo?", options: ["desde la torre", "desde el pozo", "desde la cocina", "desde el establo"] },
        { m: "eng", i: "Cuenta los gatos", q: "How many cats are there?", pic: "🐱🐱🐱🐱🐱🐱🐱🐱🐱", options: ["nine", "seven", "ten", "five"] },
        { m: "eng", i: "¿Qué significa?", q: "My favourite colour is blue.", oes: true, options: ["Mi color favorito es el azul.", "Mi color favorito es el verde.", "Mi juguete favorito es azul.", "No me gusta el azul."] }
      ]
    }
  ]
});
