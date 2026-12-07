/* ============================================================
   CONFIGURACIÓN DEL PORTAL «Las Aventuras de Alba»
   Aquí se añaden aventuras nuevas y entradas del changelog.
   ============================================================ */
window.SITE = {
  title: 'Las Aventuras de Alba',
  version: '1.7.0',
  // El formulario de contacto envía a este script PHP (el correo de destino está dentro de contacto.php)
  contactUrl: 'contacto.php',
  // APK para Android (la genera GitHub Actions y la deja en esta ruta del paquete web)
  apk: 'descargas/AventurasAlba.apk'
};

/* Aventuras publicadas. La primera de la lista es la más nueva si pones nueva: true. */
window.AVENTURAS = [
  {
    id: 'estrellas',
    title: 'Alba y el Bosque de las Estrellas',
    desc: 'La Niebla del Olvido se traga las estrellas. Responde preguntas de 3º de Primaria para devolver la luz al bosque.',
    url: 'BosqueDeLasEstrellas/index.html',
    image: 'BosqueDeLasEstrellas/img/alba.jpg',
    short: 'El Bosque de las Estrellas',      // título corto para el catálogo
    color: '#7c4dff',                         // brillo de la tarjeta en el catálogo
    progressKey: 'alba-estrellas-v1',         // para mostrar las estrellas conseguidas
    tags: ['Mates', 'Lengua', 'Valencià', 'Naturales', 'Sociales', 'English'],
    nueva: false
  },
  {
    id: 'canciones',
    title: 'Canta con Alba',
    desc: 'Las canciones de Alba: cumpleaños, familia, primas, la Zampona, su gato Alberto y una nana para dormir. Toca una portada y canta con la letra en modo karaoke.',
    url: 'cantar.html',
    image: 'img/alba-calle.jpg',
    short: 'Canta con Alba',
    color: '#f06292',
    notes: true,                              // notas musicales flotando en la tarjeta
    tags: ['Música', '9 canciones', 'Karaoke'],
    nueva: true
  }
  // { id: 'otra', title: '...', desc: '...', url: 'OtraAventura/index.html', image: '...', tags: [] },
];

/* Changelog: la entrada más reciente arriba. */
window.CHANGELOG = [
  {
    version: '1.7.0', date: '2026-12-07',
    changes: [
      '¡Dominio propio! Las Aventuras de Alba ahora están en aventurasalba.es.',
      'Nueva APK que abre aventurasalba.es (hay que desinstalar la anterior e instalar esta).'
    ]
  },
  {
    version: '1.6.0', date: '2026-12-07',
    changes: [
      'Karaoke: al elegir una canción sale su letra y se va iluminando la línea que suena, en la web y en «Canta con Alba».',
      'Nueva canción: «Alberto», la del gato de Alba.'
    ]
  },
  {
    version: '1.5.0', date: '2026-12-07',
    changes: [
      'Nueva sección Canciones en la web, con las canciones de Alba y un reproductor (anterior, pausa y siguiente).',
      'Nueva aventura «Canta con Alba» en el catálogo de la tablet para escuchar y cantar sus canciones.'
    ]
  },
  {
    version: '1.4.0', date: '2026-12-07',
    changes: [
      'Nuevo logo de Alba en la pestaña del navegador y en el icono de la app de Android.',
      'El Bosque de las Estrellas se ve entero en la tablet en horizontal, sin tener que desplazar la pantalla.',
      'La descarga de la app de Android tiene su propia página, en el menú.',
      'Menú compacto en el móvil (☰) y portada más ordenada.',
      'El Bosque de las Estrellas recupera su diseño original, con tamaños ajustados para verse sin desplazar la pantalla.',
      'En la tablet, las aventuras se abren a pantalla completa al tocar la pantalla.'
    ]
  },
  {
    version: '1.3.0', date: '2026-12-07',
    changes: [
      'Nueva página principal con un ambiente más cálido: ¡Alba paseando por su barrio!',
      'Presentamos a Alba: una niña de Valencia que estudia en el colegio Sant Pere Apòstol de Real.',
      'Cada aventura tiene su propio disfraz de Alba.',
      'El catálogo de juegos ahora se llama «Aventuras».',
      'Nueva guía para instalar la app, también en tablets con Family Link.'
    ]
  },
  {
    version: '1.2.0', date: '2026-12-07',
    changes: [
      '¡Nueva dirección! Las Aventuras de Alba ahora están en aventurasalba.perezbalseiro.com.',
      'La app de Android carga las aventuras desde internet: las nuevas aparecerán sin reinstalarla.',
      'Sin conexión, la app permite seguir jugando a las aventuras que lleva dentro.',
      'Nuevo catálogo de juegos pensado para la tablet en horizontal, con un gran botón de jugar.',
      'Changelog y Contacto pasan a tener su propia página.'
    ]
  },
  {
    version: '1.1.0', date: '2026-12-07',
    changes: [
      'Nuevo portal «Las Aventuras de Alba» con todas las aventuras en un solo sitio.',
      'Alba tiene nueva imagen: ¡ahora es una pequeña aprendiz de bruja!',
      'Sección de novedades, contacto y descarga de la app para Android.'
    ]
  },
  {
    version: '1.0.0', date: '2026-12-07',
    changes: [
      'Primera aventura: «Alba y el Bosque de las Estrellas».',
      '6 tierras mágicas, 13 niveles y 104 preguntas de 3º de Primaria.',
      'Preguntas leídas en voz alta y progreso guardado en el dispositivo.'
    ]
  }
];
