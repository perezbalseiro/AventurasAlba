/* ============================================================
   CONFIGURACIÓN DEL PORTAL «Las Aventuras de Alba»
   Aquí se añaden aventuras nuevas y entradas del changelog.
   ============================================================ */
window.SITE = {
  title: 'Las Aventuras de Alba',
  version: '1.3.2',
  // Versión de la APK publicada. Súbela (+1) SOLO cuando cambie la app de Android:
  // las tablets con una versión menor verán el aviso «Hay una versión nueva» con el botón Actualizar.
  apkVersion: 2,
  // El formulario de contacto envía a este script PHP (el correo de destino está dentro de api/contacto.php)
  contactUrl: 'api/contacto',
  // APK para Android (la genera GitHub Actions y la deja en esta ruta del paquete web)
  apk: 'descargas/AventurasAlba.apk'
};

/* Aventuras publicadas. La primera de la lista es la más nueva si pones nueva: true. */
window.AVENTURAS = [
  {
    id: 'canciones',
    title: 'Canta con Alba',
    desc: 'Las canciones de Alba: cumpleaños, familia, primas, la Zampona, su gato Alberto, una nana para dormir y «La lista de Alba» para Navidad. Toca una portada y canta con la letra en modo karaoke.',
    url: 'cantar',
    image: 'img/alba-cantando.jpg',
    short: 'Canta con Alba',
    color: '#f06292',
    notes: true,                              // notas musicales flotando en la tarjeta
    tags: ['Música', '10 canciones', 'Karaoke'],
    nueva: false
  },
  {
    id: 'navidad',
    title: 'Alba Saves Christmas',
    desc: 'Mister Muddle, el Viento Revoltoso, ha enredado las palabras inglesas del Polo Norte. Practica inglés de 3º de Primaria para encender las luces y salvar la Navidad.',
    url: 'SalvaLaNavidad/',
    image: 'SalvaLaNavidad/img/alba.jpg',
    short: 'Alba Saves Christmas',
    color: '#e53935',
    progressKey: 'alba-navidad-v1',
    tags: ['English', 'Christmas', 'There is / are', 'Plurals', 'Animals'],
    nueva: true
  },
  {
    id: 'estrellas',
    title: 'Alba y el Bosque de las Estrellas',
    desc: 'La Niebla del Olvido se traga las estrellas. Responde preguntas de 3º de Primaria para devolver la luz al bosque.',
    url: 'BosqueDeLasEstrellas/',
    image: 'BosqueDeLasEstrellas/img/alba.jpg',
    short: 'El Bosque de las Estrellas',      // título corto para el catálogo
    color: '#7c4dff',                         // brillo de la tarjeta en el catálogo
    progressKey: 'alba-estrellas-v1',         // para mostrar las estrellas conseguidas
    tags: ['Mates', 'Lengua', 'Valencià', 'Naturales', 'Sociales', 'English'],
    nueva: false
  }
  // { id: 'otra', title: '...', desc: '...', url: 'OtraAventura/', image: '...', tags: [] },
];

/* Changelog: la entrada más reciente arriba. */
window.CHANGELOG = [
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
      'Alba vive en Montroi.',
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
      'Página principal que presenta a Alba, una niña de Montroi que estudia en el colegio Sant Pere Apòstol de Real, con un gran botón de JUGAR.',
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
