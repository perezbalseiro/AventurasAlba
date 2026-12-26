/* =====================================================================
   CONFIGURACIÓN DE «LAS AVENTURAS DE ALBA»
   ---------------------------------------------------------------------
   Aquí se cambian la versión, las aventuras del catálogo y el Changelog.
   Las rutas van siempre desde la raíz de la web (la carpeta www/), sin «/» delante:
   SITE.ruta('aventuras/…') las convierte en direcciones completas desde cualquier página.
   (Este fichero también lo lee el CI con Node para numerar la APK.)
   ===================================================================== */
window.SITE = {
  title: 'Las Aventuras de Alba',
  // Versión de la web: parche (1.5.x) para correcciones, menor (1.x.0) para novedades
  version: '1.6.1',
  // Versión de la APK. Súbela (+1) SOLO cuando cambie la app de Android (apk/, capacitor.config.json):
  // las tablets con una versión menor verán el aviso «Hay una versión nueva» con el botón Actualizar.
  apkVersion: 2,
  // El formulario de contacto envía a este script PHP (el correo de destino solo está dentro de api/contacto.php)
  contactUrl: 'api/contacto',
  // APK para Android (la compila GitHub Actions y la deja en esta ruta)
  apk: 'descargas/AventurasAlba.apk',
  // Raíz de la web, calculada desde la ruta de este fichero (js/config.js)
  raiz: typeof document !== 'undefined' && document.currentScript ? new URL('../', document.currentScript.src).href : './',
  ruta(p) { return new URL(p, this.raiz).href; }
};

/* Aventuras del catálogo, en el orden en que se ven («Canta con Alba» siempre la primera,
   después las Siete Vidas de Simba y luego el Bosque de las Estrellas, la primera aventura y la que más gente juega).
   Campos de cada aventura:
     id          identificador interno
     title       título completo (web) · short: título corto (tarjeta del catálogo)
     desc        descripción para la web
     url, image  carpeta de la aventura e imagen de la tarjeta (desde la raíz de la web)
     color       brillo de la tarjeta en el catálogo
     progressKey clave del progreso en el dispositivo (para mostrar las estrellas conseguidas)
     tipo        tipo de juego: 'Quiz' (preguntas con 4 respuestas), 'Música'… (futuros: 'Imágenes')
     asignatura  'Matemáticas', 'Lengua Castellana', 'Valencià', 'Ciencias Naturales', 'Ciencias Sociales',
                 'Inglés' o 'Cultura general' (las que mezclan varias asignaturas)
     tags        temas concretos que trata
     nueva       true muestra la chapa «¡Nueva!» (solo la última aventura publicada) */
window.AVENTURAS = [
  {
    id: 'canciones',
    title: 'Canta con Alba',
    desc: 'Las canciones de Alba: cumpleaños, familia, primas, la Zampona, su gato Alberto, una nana para dormir y «La lista de Alba» para Navidad. Toca una portada y canta con la letra en modo karaoke.',
    url: 'canciones/cantar',
    image: 'canciones/img/alba-cantando.jpg',
    short: 'Canta con Alba',
    color: '#f06292',
    notes: true,                     // notas musicales flotando en la tarjeta
    tipo: 'Música',
    tags: ['10 canciones', 'Karaoke'],
    nueva: false
  },
  {
    id: 'simba',
    title: 'Alba y las Siete Vidas de Simba',
    desc: 'Pulgón, la Pulga Revoltosa, ha escondido los cascabeles de Simba, el gato de Alba. Dale de comer, báñalo, juega con él y llévalo a la veterinaria respondiendo preguntas de todas las asignaturas de 3º de Primaria.',
    url: 'aventuras/SieteVidasDeSimba/',
    image: 'aventuras/SieteVidasDeSimba/img/alba.jpg',
    short: 'Las Siete Vidas de Simba',
    color: '#ffb300',
    progressKey: 'alba-simba-v1',
    tipo: 'Quiz',
    asignatura: 'Cultura general',
    tags: ['Mates', 'Lengua', 'Valencià', 'Naturales', 'Sociales', 'English'],
    nueva: true
  },
  {
    id: 'estrellas',
    title: 'Alba y el Bosque de las Estrellas',
    desc: 'La Niebla del Olvido se traga las estrellas. Responde preguntas de 3º de Primaria para devolver la luz al bosque.',
    url: 'aventuras/BosqueDeLasEstrellas/',
    image: 'aventuras/BosqueDeLasEstrellas/img/alba.jpg',
    short: 'El Bosque de las Estrellas',
    color: '#7c4dff',
    progressKey: 'alba-estrellas-v1',
    tipo: 'Quiz',
    asignatura: 'Cultura general',
    tags: ['Mates', 'Lengua', 'Valencià', 'Naturales', 'Sociales', 'English'],
    nueva: false
  }
,
  {
    id: 'numeros',
    title: 'Alba y la Escuela de los Números',
    desc: 'Borratón, el Borrador Travieso, ha borrado los números de la escuela y le pone orejas de burro a quien se lía. Sumas, restas, tablas, repartos, medidas y geometría de 3º de Primaria.',
    url: 'aventuras/EscuelaDeLosNumeros/',
    image: 'aventuras/EscuelaDeLosNumeros/img/alba.jpg',
    short: 'La Escuela de los Números',
    color: '#43a047',
    progressKey: 'alba-numeros-v1',
    tipo: 'Quiz',
    asignatura: 'Matemáticas',
    tags: ['Números', 'Sumas y restas', 'Tablas', 'Medidas', 'Geometría'],
    nueva: false
  },
  {
    id: 'palabras',
    title: 'Alba y las Olimpiadas de las Palabras',
    desc: 'El Duende Tachón ha llenado de faltas las Olimpiadas del parque. Ortografía, tildes, gramática, verbos, vocabulario y oraciones de 3º de Primaria.',
    url: 'aventuras/OlimpiadasDeLasPalabras/',
    image: 'aventuras/OlimpiadasDeLasPalabras/img/alba.jpg',
    short: 'Las Olimpiadas de las Palabras',
    color: '#1e88e5',
    progressKey: 'alba-palabras-v1',
    tipo: 'Quiz',
    asignatura: 'Lengua Castellana',
    tags: ['Ortografía', 'Tildes', 'Gramática', 'Verbos', 'Vocabulario'],
    nueva: false
  },
  {
    id: 'falles',
    title: 'Alba i les Falles Màgiques',
    desc: 'El Ninot Embolicaire ha cobrado vida y ha embolicado las palabras de las Fallas. Ortografia, vocabulari, gramàtica, verbs i cultura valenciana de 3r de Primària.',
    url: 'aventuras/FallesMagiques/',
    image: 'aventuras/FallesMagiques/img/alba.jpg',
    short: 'Les Falles Màgiques',
    color: '#ff7043',
    progressKey: 'alba-falles-v1',
    tipo: 'Quiz',
    asignatura: 'Valencià',
    tags: ['Ortografia', 'Vocabulari', 'Verbs', 'Falles'],
    nueva: false
  },
  {
    id: 'mar',
    title: 'Alba y el Tesoro del Mar',
    desc: 'El Pirata Plasticón está llenando la playa de plástico. Animales, plantas, cuerpo humano, materia, energía y ecosistemas de 3º de Primaria.',
    url: 'aventuras/TesoroDelMar/',
    image: 'aventuras/TesoroDelMar/img/alba.jpg',
    short: 'El Tesoro del Mar',
    color: '#00acc1',
    progressKey: 'alba-mar-v1',
    tipo: 'Quiz',
    asignatura: 'Ciencias Naturales',
    tags: ['Animales', 'Plantas', 'Cuerpo humano', 'Materia', 'Ecosistemas'],
    nueva: false
  },
  {
    id: 'mapa',
    title: 'Alba y el Mapa Perdido',
    desc: 'Tiquitaca, la urraca, ha roto el Mapa de los Exploradores. Orientación, paisajes, el universo, la Comunitat Valenciana, la localidad y la historia de 3º de Primaria.',
    url: 'aventuras/MapaPerdido/',
    image: 'aventuras/MapaPerdido/img/alba.jpg',
    short: 'El Mapa Perdido',
    color: '#fb8c00',
    progressKey: 'alba-mapa-v1',
    tipo: 'Quiz',
    asignatura: 'Ciencias Sociales',
    tags: ['Mapas', 'Paisaje', 'Universo', 'Comunitat Valenciana', 'Historia'],
    nueva: false
  },
  {
    id: 'navidad',
    title: 'Alba Saves Christmas',
    desc: 'Mister Muddle, el Viento Revoltoso, ha enredado las palabras inglesas del Polo Norte. Practica inglés de 3º de Primaria para encender las luces y salvar la Navidad.',
    url: 'aventuras/SalvaLaNavidad/',
    image: 'aventuras/SalvaLaNavidad/img/alba.jpg',
    short: 'Alba Saves Christmas',
    color: '#e53935',
    progressKey: 'alba-navidad-v1',
    tipo: 'Quiz',
    asignatura: 'Inglés',
    tags: ['English', 'Christmas', 'There is / are', 'Plurals', 'Animals'],
    nueva: false
  }
];

/* Changelog (página Novedades): la entrada más reciente arriba, contada para el jugador. */
window.CHANGELOG = [
  {
    version: '1.6.1', date: '2026-12-26',
    changes: [
      'La canción «Primas» estrena portada: dos primas jugando juntas.'
    ]
  },
  {
    version: '1.6.0', date: '2026-12-26',
    changes: [
      '¡Aventura nueva! «Alba y las Siete Vidas de Simba»: cuida de Simba, el gato de Alba y su mejor amigo.',
      'Pulgón, la Pulga Revoltosa, ha escondido los cascabeles de Simba. Recupéralos con seis cuidados: darle de comer, bañarlo, jugar, llevarlo a la veterinaria, pasear por el jardín y dormir la siesta.',
      '240 preguntas nuevas de 3º de Primaria que alternan Matemáticas, Lengua, Valencià, Naturales, Sociales e Inglés, y un dibujo de Simba al completar cada cuidado.',
      'Desde la portada de la aventura se puede cantar la canción de Simba con su letra, y tiene su propio ranking.'
    ]
  },
  {
    version: '1.5.4', date: '2026-12-26',
    changes: [
      'La canción «Alberto» estrena portada: Alba abrazada a su gato.'
    ]
  },
  {
    version: '1.5.3', date: '2026-12-23',
    changes: [
      'Arreglada la app de Android: en algunas tablets salía «Página web no disponible» al abrirla. No hace falta reinstalarla.'
    ]
  },
  {
    version: '1.5.2', date: '2026-12-21',
    changes: [
      'Alba se presenta de forma más sencilla: es una niña valenciana de 8 años que disfruta yendo al cole.',
      'Las preguntas que hablaban del pueblo de Alba ahora hablan de Valencia y de otros lugares de la Comunitat.'
    ]
  },
  {
    version: '1.5.1', date: '2026-12-21',
    changes: [
      'El Bosque de las Estrellas, la primera aventura y la más jugada, sale ahora justo después de «Canta con Alba» en el catálogo y en la web.'
    ]
  },
  {
    version: '1.5.0', date: '2026-12-15',
    changes: [
      'Todo el código revisado, ordenado y comentado: la web y la app cargan más rápido (las imágenes de Alba pesan unos 3 MB menos).',
      'Las aventuras están ahora en aventurasalba.es/aventuras/… y las canciones en aventurasalba.es/canciones/. Las direcciones antiguas siguen funcionando y llevan a la nueva.',
      'El Bosque de las Estrellas y Alba Saves Christmas usan el mismo motor que las demás aventuras: el título cabe en una línea, el Bosque estrena subtítulo y el botón «Borrar progreso» se lee mejor.'
    ]
  },
  {
    version: '1.4.1', date: '2026-12-14',
    changes: [
      'Mejoras para Google: las direcciones antiguas (/juegos e /instalar) redirigen directamente a /aventuras y /descargar.',
      'Nueva página «No encontrada» con enlaces al inicio y a las aventuras, para cuando una dirección no existe.'
    ]
  },
  {
    version: '1.4.0', date: '2026-12-12',
    changes: [
      '¡Cinco aventuras nuevas, una por asignatura, con 240 preguntas de 3º de Primaria cada una!',
      'Matemáticas: «Alba y la Escuela de los Números». Borratón, el Borrador Travieso, ha borrado los números de la escuela. Te ayuda Ábaco, un búho con gafas.',
      'Lengua Castellana: «Alba y las Olimpiadas de las Palabras». El Duende Tachón ha llenado de faltas las pruebas del parque. Te ayuda Ardi, la ardilla entrenadora.',
      'Valencià: «Alba i les Falles Màgiques», con Alba vestida de fallera. El Ninot Embolicaire ha embolicado las palabras de las Fallas. Te ayuda Taronjeta.',
      'Ciencias Naturales: «Alba y el Tesoro del Mar». El Pirata Plasticón está llenando la playa de plástico. Te ayuda Estela, la estrella de mar.',
      'Ciencias Sociales: «Alba y el Mapa Perdido». Tiquitaca, la urraca, ha roto el Mapa de los Exploradores. Te ayuda Rumbo, la brújula.',
      'Cada aventura tiene su historia, su mapa con 6 lugares de 4 bloques de 10 preguntas, voz para escuchar las preguntas y su propio ranking.',
      'Las aventuras llevan etiquetas: el tipo de juego (Quiz) y la asignatura. El Bosque de las Estrellas es de Cultura general y Alba Saves Christmas, de Inglés.'
    ]
  },
  {
    version: '1.3.2', date: '2026-12-09',
    changes: [
      'Textos revisados en las dos aventuras con un mismo criterio: las respuestas que son palabras sueltas van en minúscula (salvo nombres propios), y las frases completas empiezan con mayúscula y terminan con punto, interrogación o exclamación.',
      'Pequeñas correcciones de ortografía y puntuación en preguntas y pistas.'
    ]
  },
  {
    version: '1.3.1', date: '2026-12-09',
    changes: [
      'Las canciones salen de la más nueva a la más antigua: primero «La lista de Alba (Villancico 2026)» y después la del cumpleaños.'
    ]
  },
  {
    version: '1.3.0', date: '2026-12-09',
    changes: [
      'Nueva canción de Navidad en «Canta con Alba»: «La lista de Alba», con su letra en modo karaoke.'
    ]
  },
  {
    version: '1.2.1', date: '2026-12-09',
    changes: [
      'La web ya se puede encontrar en Google: se quita el bloqueo a los buscadores y se añaden robots.txt y sitemap.xml.',
      'Cada página tiene su título y su descripción para los buscadores, y una imagen para cuando se comparte por WhatsApp o redes.'
    ]
  },
  {
    version: '1.2.0', date: '2026-12-08',
    changes: [
      'Nueva aventura en inglés: «Alba Saves Christmas», con Alba vestida de ayudante de Santa Claus.',
      'Historia nueva: Mister Muddle, el Viento Revoltoso, ha enredado las palabras inglesas del Polo Norte. Pip, un petirrojo con gorro, acompaña a Alba.',
      '6 lugares del Polo Norte con 4 bloques de 10 preguntas cada uno (240 preguntas de inglés de 3º de Primaria): vocabulario de Navidad, There is / There are, números y plurales, animales, frases desordenadas, y ropa, comida, tiempo y familia.',
      'Cada respuesta correcta enciende una bombilla de las guirnaldas del cielo, y la nieve cae mientras juegas.',
      'Las preguntas pueden llevar dibujos para contar o mirar, y el botón 🗣️ lee la instrucción en castellano y el inglés con voz inglesa.',
      'Ranking propio para la aventura de Navidad.'
    ]
  },
  {
    version: '1.1.0', date: '2026-12-08',
    changes: [
      'El nombre del jugador se pide una vez en el catálogo de aventuras y lo usan todas las aventuras para hablarle y para los rankings (se puede cambiar tocando «¡Hola, …!»).',
      'Bosque de las Estrellas: ranking global con los 5 mejores (botón 🏆 Ranking en la portada). Cada aventura tendrá su propio ranking.',
      'Si mejoras tus estrellas, tu récord se actualiza; si borras el progreso, el récord antiguo se queda en el ranking y empiezas uno nuevo.',
      'Sin conexión se sigue jugando: el récord se sube al volver internet.',
      'El botón de la portada del Bosque ahora pone «Salir».',
      'Direcciones más limpias, sin .html (las antiguas siguen funcionando).',
      'Nuevo icono de la app: la cara de Alba llena todo el icono, con las esquinas redondeadas (nueva APK).',
      'La app avisa cuando hay una versión nueva y tiene un botón para actualizarla (nueva APK; esta última vez hay que desinstalar la anterior).'
    ]
  },
  {
    version: '1.0.1', date: '2026-12-08',
    changes: [
      'Nueva foto de Alba en la portada.',
      '«Canta con Alba» pasa a ser la primera aventura y estrena imagen: ¡Alba cantando en un karaoke!',
      'Catálogo de aventuras: caben 4 tarjetas a la vez y, si hay más, se deslizan con flechas a los lados.',
      'Botón de inicio más visible en el catálogo y foto de Alba un poco más pequeña.',
      'Nuevo logo con la cara de Alba rubia: en la web, en la pestaña del navegador y en el icono de la app.',
      'Las aventuras se juegan siempre en horizontal, aunque se ponga la tablet o el móvil en vertical (nueva APK).',
      'La app ocupa toda la pantalla: ya no aparecen la hora ni los iconos del sistema encima de los botones (nueva APK).',
      'Botón «Salir» en el catálogo de aventuras para cerrar la app (nueva APK).',
      'Bosque de las Estrellas: cabecera al estilo de «Canta con Alba» (botón dorado con la flecha ←, cara de la bruja con borde dorado y el título completo de la aventura); en las dos aventuras, iconos más pequeños y el mismo botón con la flecha ←.',
      'Bosque de las Estrellas: en la web ocupa todo el ancho del navegador, igual que en la app y que «Canta con Alba», con letras y botones más grandes.',
      'Bosque de las Estrellas: la viñeta de la historia es más grande y con letra mayor, para llenar mejor la pantalla.',
      'Bosque de las Estrellas: la pregunta y las respuestas son más grandes, con un hueco fijo para el mensaje de la respuesta (la pantalla no se mueve al contestar).',
      'Bosque de las Estrellas: nueva imagen de Alba bruja, más detallada, también en la carita de las preguntas.',
      'Bosque de las Estrellas: nueva portada e historia con Alba a la izquierda, y botón para saltar la historia.',
      'Bosque de las Estrellas: las 6 tierras se ven del mismo tamaño y cada una tiene 4 bloques de 10 preguntas (240 en total).'
    ]
  },
  {
    version: '1.0.0', date: '2026-12-07',
    changes: [
      'Web propia en aventurasalba.es, con conexión segura (HTTPS).',
      'Página principal que presenta a Alba, una niña valenciana de 8 años que disfruta yendo al cole, con un gran botón de JUGAR.',
      'Catálogo «Aventuras» pensado para la tablet en horizontal, muy visual y sin desplazar la pantalla.',
      'Primera aventura: «Alba y el Bosque de las Estrellas», con Alba disfrazada de pequeña bruja.',
      '6 tierras mágicas (Mates, Lengua, Valencià, Naturales, Sociales y English), 4 bloques de 10 preguntas en cada tierra: 240 preguntas de 3º de Primaria.',
      'Preguntas leídas en voz alta, estrellas por nivel y progreso guardado en el dispositivo.',
      'Segunda aventura: «Canta con Alba», con 9 canciones hechas para Alba y su letra en modo karaoke.',
      'Página de Canciones en la web, con reproductor (anterior, pausa y siguiente) y letra sincronizada.',
      'App para Android que abre el catálogo de aventuras; las aventuras nuevas aparecen sin reinstalarla.',
      'Página para descargar la app, con guía de instalación (también en tablets con Family Link).',
      'En la tablet, las aventuras se abren a pantalla completa al tocar la pantalla.',
      'Logo de Alba en la pestaña del navegador y en el icono de la app.',
      'Menú adaptado al móvil, Changelog y formulario de Contacto.'
    ]
  }
];
