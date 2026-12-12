/* Rincón 1: los animales. Vertebrados e invertebrados, mamíferos y aves, peces, reptiles y anfibios, alimentación y reproducción. */
GAME.addSubject({
  id: "animales",
  name: "Los animales",
  land: "Las Rocas de los Animales",
  icon: "🦀",
  color: "#e53935",
  intro: "Entre las rocas, los animales del mar se han liado por culpa del plástico. ¡Ayúdalos a recordar qué son!",
  ending: "Los cangrejos, los peces y las gaviotas vuelven a saber quiénes son. Un pulpo te saluda con sus ocho brazos: «¡Gracias, {alba}!»",
  levels: [
    {
      title: "Vertebrados e invertebrados",
      questions: [
        { q: "Los animales que tienen esqueleto con columna vertebral son…", options: ["vertebrados", "invertebrados", "plantas", "minerales"] },
        { q: "Los animales que no tienen columna vertebral son…", options: ["invertebrados", "vertebrados", "mamíferos", "aves"] },
        { q: "¿Qué animal es invertebrado?", options: ["el pulpo", "el delfín", "la gaviota", "el gato"] },
        { q: "¿Qué animal es vertebrado?", options: ["el pez", "la medusa", "la estrella de mar", "el caracol"] },
        { q: "¿Qué animal es un insecto?", pic: "🐞", options: ["la mariquita", "la araña", "el caracol", "la lombriz"] },
        { q: "¿Cuántas patas tienen los insectos?", options: ["6", "8", "4", "10"] },
        { q: "¿Cuántas patas tienen las arañas?", pic: "🕷️", options: ["8", "6", "4", "10"] },
        { q: "El cangrejo tiene el cuerpo cubierto por…", pic: "🦀", options: ["un caparazón", "plumas", "pelo", "escamas"] },
        { q: "¿Qué invertebrado tiene concha?", options: ["el caracol", "la lombriz", "la medusa", "la mosca"] },
        { q: "La medusa es un animal…", pic: "🪼", options: ["invertebrado", "vertebrado", "mamífero", "reptil"] }
      ]
    },
    {
      title: "Mamíferos y aves",
      questions: [
        { q: "Los mamíferos tienen el cuerpo cubierto de…", options: ["pelo", "plumas", "escamas", "concha"] },
        { q: "Las crías de los mamíferos se alimentan de…", options: ["leche de su madre", "semillas", "insectos", "hierba"] },
        { q: "Las aves tienen el cuerpo cubierto de…", options: ["plumas", "pelo", "escamas", "piel desnuda"] },
        { q: "¿Qué animal es un mamífero que vive en el mar?", pic: "🐬", options: ["el delfín", "el tiburón", "el atún", "la sardina"] },
        { q: "¿Qué animal es un ave?", options: ["la gaviota", "el murciélago", "la mariposa", "el delfín"] },
        { q: "El murciélago vuela, pero es un…", pic: "🦇", options: ["mamífero", "ave", "insecto", "reptil"] },
        { q: "El pingüino no vuela, pero es un…", pic: "🐧", options: ["ave", "mamífero", "pez", "reptil"] },
        { q: "Las aves nacen de…", options: ["huevos", "la tripa de su madre", "semillas", "flores"] },
        { q: "¿Qué tienen todas las aves?", options: ["pico y alas", "dientes y pelo", "aletas y branquias", "cuatro patas"] },
        { q: "La ballena respira con…", pic: "🐋", options: ["pulmones", "branquias", "la piel", "las aletas"] }
      ]
    },
    {
      title: "Peces, reptiles y anfibios",
      questions: [
        { q: "Los peces respiran con…", options: ["branquias", "pulmones", "la nariz", "la boca"] },
        { q: "Los peces tienen el cuerpo cubierto de…", options: ["escamas", "plumas", "pelo", "caparazón"] },
        { q: "Los peces se mueven con…", options: ["aletas", "patas", "alas", "brazos"] },
        { q: "¿Qué animal es un reptil?", options: ["la tortuga", "la rana", "el tiburón", "el pingüino"] },
        { q: "Los reptiles tienen la piel cubierta de…", options: ["escamas", "plumas", "pelo", "nada"] },
        { q: "¿Qué animal es un anfibio?", pic: "🐸", options: ["la rana", "el lagarto", "la serpiente", "el cocodrilo"] },
        { q: "Los renacuajos se convierten en…", options: ["ranas", "peces", "lagartijas", "mariposas"] },
        { q: "El tiburón es un…", pic: "🦈", options: ["pez", "mamífero", "reptil", "anfibio"] },
        { q: "La serpiente se desplaza…", pic: "🐍", options: ["reptando", "volando", "nadando con aletas", "saltando"] },
        { q: "Los anfibios viven…", options: ["en el agua y en la tierra", "solo en el aire", "solo bajo tierra", "solo en el desierto"] }
      ]
    },
    {
      title: "Alimentación y reproducción",
      questions: [
        { q: "Los animales que comen plantas son…", options: ["herbívoros", "carnívoros", "omnívoros", "ovíparos"] },
        { q: "Los animales que comen otros animales son…", options: ["carnívoros", "herbívoros", "vivíparos", "invertebrados"] },
        { q: "Los animales que comen de todo son…", options: ["omnívoros", "herbívoros", "carnívoros", "ovíparos"] },
        { q: "La vaca es…", pic: "🐄", options: ["herbívora", "carnívora", "omnívora", "ovípara"] },
        { q: "El león es…", pic: "🦁", options: ["carnívoro", "herbívoro", "omnívoro", "invertebrado"] },
        { q: "Los animales que nacen de huevos son…", options: ["ovíparos", "vivíparos", "herbívoros", "mamíferos"] },
        { q: "Los animales que nacen de la tripa de su madre son…", options: ["vivíparos", "ovíparos", "omnívoros", "anfibios"] },
        { q: "¿Qué animal es ovíparo?", options: ["la gallina", "el perro", "el caballo", "el delfín"] },
        { q: "¿Qué animal es vivíparo?", options: ["el gato", "la tortuga", "la gaviota", "el cocodrilo"] },
        { q: "La oruga se convierte en…", pic: "🐛", options: ["mariposa", "abeja", "escarabajo", "araña"] }
      ]
    }
  ]
});
