# Alba y el Bosque de las Estrellas

Juego de preguntas para 3º de Primaria (Comunitat Valenciana) protagonizado por Alba.
La Niebla del Olvido se ha tragado las Estrellas del Saber y Alba, con la ayuda de Lumi la luciérnaga,
las recupera respondiendo preguntas en seis tierras mágicas:

| Tierra | Asignatura |
|---|---|
| La Montaña de los Números | Matemáticas |
| El Río de las Palabras | Lengua castellana |
| El Jardí de les Paraules | Valencià |
| El Bosque Encantado | Ciencias Naturales |
| El Mapa Mágico | Ciencias Sociales |
| La Isla del Inglés | English |

Cada nivel da de 0 a 3 estrellas (50 %, 70 % y 90 % de aciertos). Con al menos una estrella se
desbloquea el siguiente nivel. El progreso se guarda en el propio dispositivo.
Cada pregunta se puede escuchar en voz alta con el botón 🗣️.

## Añadir niveles

Las preguntas están en `www/js/data/` (un fichero por asignatura). Para añadir un nivel,
copia un bloque `{ title: ..., questions: [...] }` al final de la lista `levels`:

```js
{
  title: 'Las fracciones',
  questions: [
    { q: '¿Cuánto es la mitad de 10?', options: ['5', '2', '10', '20'], tip: '10 : 2 = 5' },
    // ...
  ]
}
```

- **La primera opción es siempre la correcta**; el juego las desordena al mostrarlas.
- `tip` es opcional: se muestra después de responder.
- Para una asignatura nueva, crea otro fichero en `www/js/data/` y añádelo en `www/index.html`
  (y en la lista de `www/sw.js`).
- Tras publicar cambios, sube el número de `VERSION` en `www/sw.js`.

## Publicar en la web

Copia **el contenido de la carpeta `www/`** (incluido `.htaccess`) en `proyectos/game/` del servidor.
Todas las rutas son relativas, así que funcionará igual cuando se apunte un dominio propio.
Probar en local: `npm run serve` y abrir http://localhost:8080.

El juego no se indexa en buscadores (`robots.txt`, etiqueta `noindex` y cabecera `X-Robots-Tag`).

## APK para Android

Cada vez que se sube código a GitHub, la acción **Construir APK y web** genera:

- `alba-apk`: el `app-debug.apk` para instalar en la tablet (activar «instalar apps de origen desconocido»).
- `web-proyectos-game`: la carpeta `www/` lista para subir al servidor.

Se descargan desde la pestaña **Actions** del repositorio → última ejecución → *Artifacts*.

Para compilarla en tu ordenador (con Android Studio instalado):

```bash
npm install
npm run android:init   # solo la primera vez
npm run android:sync
npm run android:open   # abre Android Studio → Build → Build APK
```

También se puede instalar como app sin APK: abriendo la web en Chrome de la tablet → menú → *Añadir a pantalla de inicio*.
