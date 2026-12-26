# Criterios estándar de «Las Aventuras de Alba»

Este es el estándar del proyecto: todo lo que Jorge ha ido pidiendo y que se aplica **siempre**, sin que haga falta repetirlo.
Cualquier trabajo nuevo (una aventura, una canción, un cambio de la web) debe cumplirlo. Si un pedido concreto contradice algo de aquí,
manda el pedido, y se actualiza este documento.

Índice: [1. Diseño general](#1-diseño-general) · [2. Web y portal](#2-web-y-portal) · [3. SEO y URLs](#3-seo-y-urls) ·
[4. Aventuras: estructura común](#4-aventuras-estructura-común) · [5. Tipos de juego](#5-tipos-de-juego) ·
[6. Contenido y textos](#6-contenido-y-textos) · [7. Jugador, progreso y ranking](#7-jugador-progreso-y-ranking) ·
[8. Canta con Alba](#8-canta-con-alba) · [9. APK Android](#9-apk-android) · [10. Imágenes y personaje](#10-imágenes-y-personaje) ·
[11. Versiones y publicación](#11-versiones-y-publicación) · [12. Checklist de una aventura nueva](#12-checklist-de-una-aventura-nueva) ·
[13. Código y carpetas](#13-código-y-carpetas)

---

## 1. Diseño general

- **Tablet en horizontal, sin scroll.** Las aventuras y el catálogo se ven siempre en horizontal (web y APK) y todo cabe en la pantalla sin desplazarse,
  aunque eso reduzca el tamaño en la web. En vertical se muestra el aviso «Gira la tablet».
- **Diseño en rejilla (grid) definida en %/vh**, no a base de probar tamaños. Cada pantalla se maqueta con filas y columnas en proporciones fijas y
  **una única separación** entre bloques (variable `--g`). Ejemplo de referencia: la pantalla de preguntas del Bosque
  (`#app.screen-quiz`: 2 % arriba, enunciado 18 %, hueco fijo de respuesta 14 %, margen inferior 10,2 %, `--g: 2.4vh`).
- **Huecos fijos**: lo que aparece después (el mensaje de acierto/fallo) tiene su hueco reservado para que nada salte ni se mueva.
- **Márgenes proporcionados**: el margen de abajo parecido al de arriba; el contenido solo pisa un poco (≈15 %) la franja decorativa del fondo.
- **Ocupar todo el ancho del navegador** (sin `max-width`), como «Canta con Alba». No dejar pantallas vacías: preguntas y respuestas llenan el espacio.
- **Portada e historia de cada aventura en dos columnas** (clase `.split`): el personaje de Alba en el tercio izquierdo; título, botones y viñeta
  centrados en los dos tercios derechos. Resto de pantallas, una columna.
- **Cabeceras unificadas** en todas las aventuras: botón dorado con flecha ← (no la casita), la cara de Alba en un círculo con borde, iconos pequeños
  (≈4vh, unos 2/3 del tamaño original) y el **título completo de la aventura en UNA línea**.
- **Botones de la portada de una aventura**: «Empezar la aventura» y «Ver la historia» en la misma línea y con la misma altura; debajo «🏆 Ranking»
  (y a su lado la canción, si la aventura tiene);
  debajo «Salir» (vuelve al catálogo).
- **Botones de texto**, sin logos de marcas (se rechazó el logo de Android). Los iconos son emojis o dibujos propios.
- **Títulos en una sola línea** aunque haya que reducir la letra (tamaño con `cqi`/`vh`).
- Cada aventura tiene su propia paleta y ambientación, pero los mismos componentes (cabecera, botones, rejilla, iconos) que las demás.

## 2. Web y portal

- `index.html` es la **landing solo web**: presentación de Alba (foto cotidiana, ambiente cálido de barrio), botón **JUGAR** muy visible.
  `aventuras/index.html` (`/aventuras/`) es el **catálogo** visual para tablet en horizontal, y es lo que abre la APK.
- Páginas aparte (no dentro de la landing): Changelog, Contacto, Canciones (`/canciones/`), Descargar APK (`descargar`, guía de instalación con Family Link).
- **Menú**: «Descargar APK Android» en negrita terracota. En móvil (≤1000px) todo en una fila: logo y título a la izquierda, «Jugar» y ☰ a la derecha.
- **Título de la portada** «Las Aventuras de Alba» en una línea. Texto de presentación **justificado** (alineado a la izquierda), JUGAR centrado debajo.
- **Pie**: «Hecho con cariño para mi hija Alba - perezbalseiro.com», con enlace a https://perezbalseiro.com.
- **Catálogo**: caben 4 tarjetas; con más, se desliza en horizontal **sin barra de scroll y con flechas discretas** a los lados.
  «Canta con Alba» va la primera, después **las Siete Vidas de Simba** y a continuación **el Bosque de las Estrellas** (la primera aventura, la más jugada y la que abarca todas las asignaturas). Arriba, el saludo «👋 ¡Hola, …!» con el nombre del jugador.
- **Pantalla completa** al tocar en el catálogo y en los juegos (web en tablet), con la orientación bloqueada en horizontal.
- **Rutas relativas** siempre (el sitio debe funcionar igual con otro dominio o carpeta).
- **HTTPS obligatorio** (`.htaccess` redirige http → https y www → raíz).
- **Sin cookies ni Google Analytics.** Si se mide algo, analítica sin cookies.
- **Privacidad de Alba** (desde la 1.5.2, el juego es público): Alba es solo «una niña valenciana de 8 años que disfruta yendo al cole».
  Nunca aparecen su pueblo, su colegio, su apellido, su fecha de nacimiento ni nada que la ubique: ni en textos, ni en preguntas, ni en títulos
  de canciones, ni en el Changelog, ni en metadatos o imágenes (el colegio dibujado de `img/barrio.svg` pone solo «COL·LEGI»).
  La edad es fija (`HERO.edad` en `quiz/motor.js` y el texto de la portada); no hay felicitación de cumpleaños. En las preguntas se usan
  lugares genéricos (Valencia, Xàtiva, la Comunitat). Las fotos se publican sin metadatos EXIF/GPS.
  Excepción decidida por Jorge (2026-12-21): el audio de las canciones ya publicadas (p. ej. «La lista de Alba») se deja como está.
  El correo de contacto **no** aparece en la web, solo dentro de `api/contacto.php`.

## 3. SEO y URLs

- **URLs limpias** (enmascaramiento): `/aventuras/`, `/canciones/`, `/contacto`… sin `.html` ni `.php`. Las antiguas redirigen con 301. Nunca listados de carpetas.
  Una sección con varias páginas es una carpeta con su `index.html` (así no choca una carpeta con una página del mismo nombre).
  Desde la 1.5.0 las aventuras están en `/aventuras/<Aventura>/` y «Canta con Alba» en `/canciones/cantar`; las direcciones de antes redirigen con 301.
- **La web está abierta a Google**: `robots.txt` permite rastrear y hay `sitemap.xml`.
- **Cada página pública** lleva `<title>` y `meta description` propios, `canonical`, Open Graph (`og:title`, `og:description`, `og:image`, `og:url`, `es_ES`)
  y se añade al `sitemap.xml`. Títulos orientados a búsquedas reales: «Juego de … para 3º de Primaria».
- **Cada aventura nueva**: su `index.html` con estos metadatos y su línea en el sitemap.
- **`/aventuras/` lleva `noindex` a propósito** (es el catálogo de la app, casi sin texto). No quitarlo.
- Search Console ya está verificado; tras publicar páginas nuevas, pedir indexación.
- **Nada de redirecciones con JavaScript o `meta refresh`**: una página que cambia de dirección se redirige con 301 en `.htaccess`.
  Las direcciones que no existen muestran `404.html` (con `noindex` y `<base href="/">`, la única excepción a las rutas relativas).

## 4. Aventuras: estructura común

- **Una carpeta por aventura** en `www/aventuras/` con nombre en PascalCase (p. ej. `BosqueDeLasEstrellas/`, `SalvaLaNavidad/`, `MapaPerdido/`).
- **Todas las aventuras de tipo Quiz usan el motor común** (`www/aventuras/quiz/motor.js` + `quiz.css`), también el Bosque y la Navidad desde la 1.5.0.
  Cada aventura solo aporta `js/aventura.js` (títulos, historia, guía, textos de ánimo, id de ranking, idioma de la voz y adornos del cielo;
  con `cielo.pintar` puede dibujar un fondo propio), `css/tema.css` (paleta y adornos), `img/` y `js/data/`.
  Una aventura Quiz nueva se hace copiando cualquiera de ellas. Nada de copiar el motor dentro de una aventura.
- **Una aventura por asignatura** (desde 1.4.0), además de las de Cultura general (Bosque y Siete Vidas de Simba) y la de Inglés (Navidad).
- **Aventuras que mezclan asignaturas dentro de cada bloque** (Siete Vidas de Simba): cada pregunta lleva su asignatura (`m`), que se ve encima
  y pone el idioma de la voz; el motor las alterna para que no salgan dos seguidas de la misma. En cada tierra puede haber un dibujo de `premio` al completarla.
- **Simba** es el gato de Alba y su mejor amigo (en su canción también le llama Alberto). Su canción, «Alberto», se abre desde la portada de su
  aventura (`cancion` en `aventura.js`); la flecha ← del karaoke vuelve a la aventura.
- **Historia y lore**: cada aventura tiene una historia de introducción con ambientación, un **villano** que causa el problema (la Niebla del Olvido,
  Mister Muddle) y un **guía** que acompaña a Alba (Lumi la luciérnaga, Pip el petirrojo). La historia se cuenta en viñetas con «Seguir» y
  un botón **«Saltar la historia»**.
- **Alba lleva un disfraz distinto en cada aventura** (bruja, ayudante de Santa…), con la imagen que da Jorge, **sin modificarla**.
- **Estructura de juego**: un mapa con **6 tierras iguales (rejilla 3×2)**, cada tierra con **4 bloques de 10 preguntas** (240 preguntas por aventura).
  Cada tierra tiene su intro y su final de historia.
- **Nivel**: 3º de Primaria (curso 2026-27), currículo de la Comunitat Valenciana / España. Asignaturas posibles: Mates, Lengua, Valencià,
  Naturales, Sociales, English.
- **Voz**: las preguntas se pueden escuchar (síntesis de voz del navegador, en el idioma de la pregunta).
- Registrar la aventura en `www/js/config.js` (`AVENTURAS`), con `progressKey`, `tipo`, `asignatura`, `tags` y `nueva: true`.
  **Solo la última aventura publicada lleva «¡Nueva!»**: al añadir una, las demás pasan a `nueva: false`.

## 5. Tipos de juego

### Etiquetas de cada aventura
- Cada aventura lleva **dos etiquetas fijas** en `config.js`, que se ven en el catálogo (chapas sobre el título) y en la web:
  - `tipo`: el tipo de juego. **«Quiz»** para las de preguntas con 4 respuestas (se eligió «Quiz» y no «Trivia» porque es un juego para aprender
    de una asignatura, no de curiosidades). Otros tipos futuros tendrán su nombre (p. ej. «Imágenes»); «Canta con Alba» es «Música».
  - `asignatura`: «Matemáticas», «Lengua Castellana», «Valencià», «Ciencias Naturales», «Ciencias Sociales», «Inglés»,
    o **«Cultura general»** para las que mezclan varias asignaturas (el Bosque, Simba).
- `tags` queda para los temas concretos (Tablas, Ortografía, Falles…).

### Quiz (el actual)
- Pregunta + **4 opciones**; en los datos **la primera opción es la correcta** (el juego las baraja). `tip` opcional para explicar el fallo.
- Formatos ya usados: pregunta directa, completar el hueco (`___`), contar (emojis), elegir la frase bien ordenada (frases desordenadas, solo una bien),
  singular/plural, vocabulario con imagen (emoji).
- Aventuras de idiomas: enunciado en castellano (`i`) y pregunta en el idioma (`q`), con dibujo (`pic`) si ayuda.
  Así está hecha también la de Valencià: instrucción en castellano, pregunta y respuestas en valenciano (voz `ca-ES`);
  `qes: true` / `oes: true` cuando la pregunta o las respuestas van en castellano (p. ej. «¿Cómo se dice en valenciano?»).

### Juegos de imágenes (próximo tipo)
- Mismas reglas de diseño (rejilla, horizontal, sin scroll, cabecera común, ranking, nombre del jugador).
- Propuesta de formatos: elegir la imagen correcta entre 4, emparejar palabra e imagen, encontrar la diferencia, ordenar imágenes de una secuencia.
- Imágenes ligeras (WebP/JPG optimizado o SVG/emoji) para que cargue rápido en la tablet.

### Música / karaoke
- «Canta con Alba» (ver el apartado 8).

## 6. Contenido y textos

- **Idioma**: castellano en toda la web; las aventuras de idiomas usan el idioma que practican, con ayudas en castellano.
- **Mayúsculas y puntuación, el mismo criterio en todo**:
  - Respuestas que son **palabras o expresiones sueltas → en minúscula** (salvo nombres propios y, en inglés, días, meses e «I»).
  - **Frases completas → mayúscula inicial y terminan en `.`, `?` o `!`** (con `¿`/`¡` de apertura en castellano).
  - Huecos al inicio de frase mantienen la mayúscula de la palabra que va ahí.
  - Apóstrofo tipográfico `’` (It’s, don’t).
  - Comillas latinas «…» en los textos en castellano.
- Las opciones incorrectas deben ser **plausibles** y del mismo tipo/forma que la correcta.
- Textos cortos, cercanos y dirigidos al jugador **por su nombre**.
- Contenido adecuado para 8 años; nada de miedo de verdad: los villanos son traviesos, no malvados.

## 7. Jugador, progreso y ranking

- El **nombre del jugador se pide una sola vez, en el catálogo** (`js/jugador.js`) y lo usan todas las aventuras para hablarle y para el ranking.
  Se cambia tocando «¡Hola, X!». Máximo 12 letras y filtro de palabrotas (lo valida el servidor).
- **Progreso por dispositivo** (localStorage, una clave por aventura: `alba-<aventura>-v1`). La app tiene su propio progreso, aparte de la web.
- **Ranking global por aventura**: Top 5 en una pantalla aparte desde la portada de la aventura. API `api/ranking.php` (PHP 8.5 + MySQL),
  columna `aventura` con un id propio (`bosque-estrellas`, `salva-navidad`, `escuela-numeros`, `olimpiadas-palabras`, `falles-magiques`,
  `tesoro-mar`, `mapa-perdido`, `siete-vidas-simba`). **Cada id nuevo hay que añadirlo a la lista `AVENTURAS` de `api/ranking.php`**, o el ranking lo rechaza. Se guarda el mejor récord del dispositivo;
  **borrar el progreso crea un id nuevo** y el récord viejo se queda.
- Sin conexión, el juego funciona y el ranking muestra un aviso.

## 8. Canta con Alba

- Todo lo de las canciones está en `www/canciones/`: MP3 en `audio/`, la lista en `js/canciones.js` y las letras para el karaoke en `js/letras.js` (`[segundo, línea]`).
  `index.html` es la página de la web y `cantar.html` el karaoke de la app.
- **La canción más reciente siempre la primera** de la lista (la rejilla se llena por columnas).
- Cada canción nueva lleva su **karaoke** sincronizado (ajustable con `canciones/?ajustar`).
- Portada de cada canción: dibujo (emoji) sobre un degradado o, si Jorge da una imagen, un recorte cuadrado de ella con los protagonistas en primer plano
  (campo `img` de `canciones.js`, fichero en `canciones/img/` y en la lista de `sw.js`).
- Portadas en 2 filas que se deslizan con flechas, sin barra de scroll.
- Los MP3 no van dentro de la APK ni en la caché del service worker.

## 9. APK Android

- La APK abre el catálogo online (`https://aventurasalba.es/aventuras/?app`), así las novedades llegan **sin reinstalar**. Sin internet, `offline.html`.
- **Las direcciones que abren las APK ya instaladas nunca se redirigen**: `/aventuras?app` y `/aventuras.html?app` sirven el catálogo
  directamente (200, en `.htaccess`), porque el service worker guardado en la tablet puede no saber seguir un 301 y la app no abriría.
  Si cambia la dirección de inicio, la anterior tiene que seguir respondiendo igual, y se prueba con la app ya usada antes, no solo recién instalada.
- **Siempre en horizontal** (sensorLandscape) y **pantalla completa inmersiva**: sin barra de estado ni de navegación.
- Botón **«Salir»** en el catálogo (solo dentro de la APK).
- Lo propio de la app está en `apk/`: `MainActivity.java` (pantalla completa, Salir, versión), iconos en `apk/iconos/` y la
  **firma fija** (`apk/debug.keystore`) para actualizar sin desinstalar.
- **Aviso de versión**: si cambia algo de la app nativa, subir `SITE.apkVersion` (+1) en `config.js`; las tablets con versión menor verán «Actualizar».
  Avisar siempre a Jorge cuando haya que instalar una APK nueva.
- **Icono**: la cara de Alba llenando el icono (cuadrado con esquinas redondeadas), fondo cálido `#ffd8a8`. Nada de círculo pequeño con fondo negro.

## 10. Imágenes y personaje

- **Las imágenes que da Jorge se usan sin modificar**, solo adaptándolas al juego (recortes, tamaños).
- **Logo**: la cara de Alba rubia (de `img/alba-calle.jpg`), circular y con **fondo transparente**. El mismo en cabecera, favicon, iconos PWA y APK
  (lo genera `tools/logo.py`).
- En la landing, la foto cotidiana; los disfraces solo dentro de cada aventura.

## 11. Versiones y publicación

- **Versionado semántico** en `SITE.version` (`config.js`): parche (1.3.x) para correcciones, menor (1.x.0) para novedades (aventura nueva, canción, funcionalidad).
  Si Jorge dice «mantener la versión», se cambia sin subir el número.
- Cada versión con su **entrada en el Changelog** (`CHANGELOG` en `config.js`), la más reciente arriba, contando lo nuevo para el jugador.
- **Subir `VERSION` del service worker** (`www/sw.js`) en cada publicación para que no se quede la versión antigua, y añadir ahí los ficheros nuevos.
- **Flujo de trabajo**: rama → Pull Request → Jorge lo fusiona (o pide que se fusione) → el CI compila la APK y publica por FTP en `/proyectos/aventurasalba`
  (dominio aventurasalba.es) y comprueba las URLs y la API.
- **Antes de tocar algo del servidor** (BD, credenciales nuevas): probar el acceso con una prueba temporal, borrarla y confirmárselo a Jorge.
- Comprobar siempre con capturas de tablet en horizontal (sin scroll) antes de dar algo por terminado.

## 12. Checklist de una aventura nueva

1. Carpeta `www/aventuras/<NombreAventura>/` copiando otra aventura; imagen de Alba disfrazada que da Jorge, sin modificar (y su recorte de la cara).
2. Historia con lore, villano, guía, viñetas y «Saltar la historia».
3. Portada en dos columnas, cabecera común con título en una línea, botones estándar (Empezar + Ver historia, Ranking, Salir).
4. Mapa 3×2 con 6 tierras × 4 bloques × 10 preguntas, nivel 3º de Primaria, criterio de mayúsculas y puntuación.
5. Rejilla en %/vh, horizontal, sin scroll, ancho completo.
6. Nombre del jugador común, progreso `alba-<id>-v1`, ranking con su id de aventura (también en `api/ranking.php`).
7. Metadatos SEO + sitemap; añadirla a `AVENTURAS` con `tipo`, `asignatura` y `nueva: true`; Changelog, `SITE.version`, la lista
   `AVENTURAS` de `sw.js` y la comprobación de URLs del CI (`.github/workflows/build.yml`).
8. Capturas en tablet horizontal y PR para Jorge.

## 13. Código y carpetas

- **Todo el código comentado en castellano** (HTML, CSS, JS, PHP, Java, CI y scripts), pensado para que Jorge pueda tocar algo a mano:
  cada fichero empieza explicando para qué sirve y cada bloque lleva una línea que dice qué hace.
- **Ordenado por carpetas**: `www/aventuras/` (catálogo, motor Quiz y una carpeta por aventura), `www/canciones/` (páginas, código, imágenes y MP3),
  `www/css`, `www/js` e `www/img` solo para lo común, `www/api/` (PHP), `apk/` (lo propio de Android) y `tools/`. El mapa completo está en el README.
- **Sin código duplicado**: lo que comparten varias pantallas va en un solo fichero (motor Quiz, `js/app.js`, `js/jugador.js`, `canciones/js/reproductor.js`).
  Las rutas entre carpetas se calculan con `SITE.ruta()` (`js/config.js`) o desde la ruta del propio script, nunca a mano.
- **Nada que no se use**: ficheros, imágenes o reglas CSS sin uso se borran. Las imágenes se guardan ya optimizadas (JPG de calidad ≈88, sin cambiar el dibujo).
- Al mover o renombrar algo público: redirección 301 en `.htaccess`, `sitemap.xml`, `sw.js`, comprobación de URLs del CI y limpieza en el servidor (paso de FTP del CI).

