# Las Aventuras de Alba

Portal de juegos educativos protagonizados por Alba, una niña de Valencia. En cada aventura lleva un disfraz distinto.
Se juega en la web (https://aventurasalba.es, carpeta FTP `/proyectos/aventurasalba`) y en Android con la APK.

```
www/                        ← se sube por FTP a /proyectos/aventurasalba
├── index.html              ← landing (solo web): info del juego, botón JUGAR, descargar app
├── changelog.html          ← changelog (se rellena desde js/config.js)
├── contacto.html           ← formulario de contacto
├── aventuras.html             ← catálogo de aventuras (lo que abre la APK), para tablet en horizontal
├── contacto.php            ← envía el formulario de contacto por correo
├── js/config.js            ← AQUÍ se añaden aventuras y entradas del changelog
├── descargas/              ← la APK (la pone GitHub Actions)
├── css/quiz.css + js/quiz/motor.js ← motor común de las aventuras de tipo Quiz
├── BosqueDeLasEstrellas/   ← 1ª aventura, Cultura general (cada aventura, su carpeta)
├── SalvaLaNavidad/         ← «Alba Saves Christmas», Inglés (preguntas en js/data/)
├── EscuelaDeLosNumeros/    ← Matemáticas      ┐
├── OlimpiadasDeLasPalabras/← Lengua Castellana │ usan el motor común:
├── FallesMagiques/         ← Valencià          │ js/aventura.js (textos), css/tema.css (colores)
├── TesoroDelMar/           ← Ciencias Naturales│ y js/data/ (6 tierras × 4 bloques × 10 preguntas)
└── MapaPerdido/            ← Ciencias Sociales ┘
```

## Web y app

- **Web**: `index.html` es la landing; el botón JUGAR lleva a `aventuras.html`, el catálogo.
- **APK**: abre directamente el catálogo online (`https://aventurasalba.es/aventuras.html?app`), y las aventuras nuevas aparecen sin reinstalar la app. Sin internet muestra `offline.html`,
  que permite jugar con la copia que va dentro de la APK. La URL está en `capacitor.config.json`.
  El modo app se activa solo dentro de la APK (o con `?app` en la URL, para probarlo en el navegador).

Todas las rutas son relativas: funcionará igual cuando se apunte un dominio propio.
Abierta a Google (`robots.txt` y `sitemap.xml`); solo `/aventuras` lleva `noindex` a propósito.

**Criterios del proyecto:** ver [CRITERIOS.md](CRITERIOS.md).

## Añadir una aventura nueva

1. Crea la carpeta `www/<NombreDeLaAventura>/`. Para un Quiz, copia una de las aventuras con motor común (p. ej. `MapaPerdido/`):
   cambia `js/aventura.js` (títulos, historia, guía, ranking), `css/tema.css` (colores), `img/` y las preguntas de `js/data/`.
2. Añádela a `AVENTURAS` en `www/js/config.js`, con `tipo` y `asignatura`, y su id de ranking en `www/api/ranking.php`.
3. Añade una entrada en `CHANGELOG` y sube `SITE.version`.
4. Añade sus ficheros a la lista de `www/sw.js` y sube su `VERSION`.

## Añadir niveles a «El Bosque de las Estrellas»

Las preguntas están en `www/BosqueDeLasEstrellas/js/data/` (un fichero por asignatura).
Copia un bloque `{ title: ..., questions: [...] }` al final de `levels`:

```js
{ title: 'Las fracciones', questions: [
  { q: '¿Cuánto es la mitad de 10?', options: ['5', '2', '10', '20'], tip: '10 : 2 = 5' },
] }
```

La **primera opción es siempre la correcta** (el juego las baraja). `tip` es opcional.

## Publicar

Cada subida a GitHub ejecuta la acción **Construir APK y publicar**: compila la APK, la mete en `www/descargas/`
y **sube `www/` por FTP a `/proyectos/aventurasalba`** (con los secretos FTP del repositorio). También deja en *Artifacts*:

- `web-AventurasAlba`: el contenido de `www/` **con la APK ya dentro de `descargas/`**. Copia de seguridad de lo publicado.
- `AventurasAlba-apk`: la APK sola.

Probar en local: `npm run serve` → http://localhost:8080 (y http://localhost:8080/?app para ver el modo app).

Compilar la APK en el ordenador (con Android Studio): `npm install && npm run android:init && npm run android:sync && npm run android:open`.
