# Las Aventuras de Alba

Portal de juegos educativos protagonizados por Alba, una pequeña aprendiz de bruja.
Se juega en la web (`perezbalseiro.com/proyectos/game`) y en Android con la APK.

```
www/                        ← todo lo que se sube al servidor
├── index.html              ← portal: aventuras, descargar app, novedades, contacto
├── js/config.js            ← AQUÍ se añaden aventuras, entradas del changelog y el correo de contacto
├── descargas/              ← la APK (la pone GitHub Actions)
└── aventuras/
    └── estrellas/          ← 1ª aventura: «Alba y el Bosque de las Estrellas»
```

## Web y app

- **Web**: muestra el portal completo (aventuras, descarga de la APK, novedades, contacto).
- **APK**: abre el mismo portal en «modo app» y solo se ve el marco con las aventuras.
  El modo app se activa solo dentro de la APK (o con `?app` en la URL, para probarlo en el navegador).

Todas las rutas son relativas: funcionará igual cuando se apunte un dominio propio.
No se indexa en buscadores (`robots.txt`, `noindex` y `X-Robots-Tag`).

## Añadir una aventura nueva

1. Crea la carpeta `www/aventuras/<nombre>/` con su `index.html` (puedes copiar `estrellas/` como base).
2. Añádela a `AVENTURAS` en `www/js/config.js`.
3. Añade una entrada en `CHANGELOG` y sube `SITE.version`.
4. Añade sus ficheros a la lista de `www/sw.js` y sube su `VERSION`.

## Añadir niveles a «El Bosque de las Estrellas»

Las preguntas están en `www/aventuras/estrellas/js/data/` (un fichero por asignatura).
Copia un bloque `{ title: ..., questions: [...] }` al final de `levels`:

```js
{ title: 'Las fracciones', questions: [
  { q: '¿Cuánto es la mitad de 10?', options: ['5', '2', '10', '20'], tip: '10 : 2 = 5' },
] }
```

La **primera opción es siempre la correcta** (el juego las baraja). `tip` es opcional.

## Publicar

Cada subida a GitHub ejecuta la acción **Construir APK y web**, que genera (pestaña *Actions* → *Artifacts*):

- `web-proyectos-game`: el contenido de `www/` **con la APK ya dentro de `descargas/`**. Se copia tal cual en `proyectos/game/`.
- `AventurasAlba-apk`: la APK sola.

Probar en local: `npm run serve` → http://localhost:8080 (y http://localhost:8080/?app para ver el modo app).

Compilar la APK en el ordenador (con Android Studio): `npm install && npm run android:init && npm run android:sync && npm run android:open`.
