# Las Aventuras de Alba

Juegos educativos de 3º de Primaria protagonizados por Alba, una niña valenciana de 8 años que lleva un disfraz distinto en cada aventura.
Se juega en la web (https://aventurasalba.es) y en la tablet Android con la APK.

**Antes de tocar nada, lee [CRITERIOS.md](CRITERIOS.md)**: es el estándar del proyecto (diseño, textos, SEO, versiones…).

## Carpetas

```
www/                            ← la web completa; el CI la sube por FTP a /proyectos/aventurasalba
├── index.html                  ← portada de la web (solo web): presentación de Alba y botón JUGAR
├── descargar.html · changelog.html · contacto.html · 404.html · offline.html (sin internet, en la APK)
├── .htaccess                   ← HTTPS, URLs limpias y redirecciones 301 de las direcciones antiguas
├── robots.txt · sitemap.xml · manifest.webmanifest · sw.js (caché sin conexión) · favicon.ico
├── css/                        ← portal.css (web) y catalogo.css (pantallas de la app)
├── js/                         ← config.js (versión, aventuras y Changelog), portal.js (web), catalogo.js,
│                                  app.js (cielo y flechas), jugador.js (nombre del jugador), fullscreen.js
├── img/                        ← fotos de Alba de la web, barrio y logos (los genera tools/logo.py)
├── aventuras/
│   ├── index.html              ← CATÁLOGO de aventuras (lo que abre la APK)
│   ├── quiz/                   ← motor común de las aventuras de preguntas: motor.js + quiz.css
│   └── <NombreAventura>/       ← una carpeta por aventura:
│       ├── index.html             metadatos SEO y orden de los ficheros
│       ├── js/aventura.js         textos, historia, guía, voz, ranking y dibujo del fondo
│       ├── js/data/*.js           las 6 tierras (4 bloques × 10 preguntas cada una)
│       ├── css/tema.css           paleta de colores y adornos del fondo
│       └── img/                   Alba disfrazada (alba.jpg) y su cara (alba-cara.jpg)
├── canciones/
│   ├── index.html              ← página de canciones de la web (reproductor + letra)
│   ├── cantar.html             ← «Canta con Alba» en la app (karaoke)
│   ├── js/                     ← canciones.js (lista), letras.js (karaoke), reproductor.js, cantar.js
│   ├── css/ · img/
│   └── audio/                  ← los MP3 (no van dentro de la APK)
├── api/                        ← PHP: ranking.php (MySQL) y contacto.php
└── descargas/                  ← aquí deja el CI la APK (no está en el repo)

apk/                            ← lo propio de la app Android (el proyecto android/ lo genera el CI)
├── MainActivity.java           ← pantalla completa, botón Salir, versión instalada y abrir la descarga
├── debug.keystore              ← firma fija, para actualizar sin desinstalar
└── iconos/                     ← icono y pantalla de carga (los genera tools/logo.py)
tools/logo.py                   ← genera todos los logos a partir de www/img/alba-calle.jpg
capacitor.config.json           ← la APK abre https://aventurasalba.es/aventuras/?app
.github/workflows/build.yml     ← CI: compila la APK, publica por FTP y comprueba las direcciones
```

Todas las rutas son relativas: la web funciona igual con otro dominio o en otra carpeta.

## Web y app

- **Web**: la portada (`/`) lleva al catálogo (`/aventuras/`).
- **APK**: abre el catálogo online (`https://aventurasalba.es/aventuras/?app`), así las novedades llegan sin reinstalar.
  Sin internet muestra `offline.html`. Con `?app` en la dirección se prueba el modo app en el navegador.

## Añadir una aventura de preguntas (Quiz)

1. Copia una carpeta de `www/aventuras/` (p. ej. `MapaPerdido/`) con el nombre nuevo en PascalCase.
2. Cambia `js/aventura.js` (títulos, historia, guía, `saveKey` y `ranking`), `css/tema.css` (colores), `img/` y las preguntas de `js/data/`
   (y su lista en `index.html`, con los metadatos SEO).
3. Añádela a `AVENTURAS` en `www/js/config.js` y su id de ranking a `www/api/ranking.php`.
4. Añádela a `www/sw.js` y a `www/sitemap.xml`; entrada en el Changelog y versión nueva en `config.js`.

Formato de una pregunta (la **primera opción es la correcta**; el juego las baraja):

```js
{ i: 'instrucción (opcional)', q: '¿Cuánto es la mitad de 10?', options: ['5', '2', '10', '20'], tip: '10 : 2 = 5' }
```

## Publicar

Cada subida a GitHub ejecuta **Construir APK y publicar**: compila la APK y, desde la rama por defecto,
sube `www/` por FTP a `/proyectos/aventurasalba` y comprueba las direcciones. En *Artifacts* deja la APK y una copia de la web.

Probar en local: `npm run serve` → http://localhost:8080 (y http://localhost:8080/aventuras/?app para el modo app).
Las URLs limpias (sin `.html`) solo funcionan en el servidor (Apache); en local abre los `.html` directamente.
