# 03 — Informe de implementación

Rama `feat/mobile-media-first-hero`, sobre `feat/booking-propio` (`ced7a7b`, PR #2).

## Archivos

| Archivo | Cambio |
|---|---|
| `dist/index.html` | Solo la `<section>` del hero: clase `hero-mf`; video, capas y botón envueltos en `.hero-mf-media`; `width`/`height` en el video; 2 `<source media="(max-width: 1023px)">` (MP4 y WebM móviles) antes de los de escritorio; clases de enganche (`hero-mf-*`) en eyebrow, párrafo, CTA, microcopy, pruebas y tarjeta; etiqueta del botón. Mismo texto, mismos enlaces, mismo orden, un solo H1 |
| `src/site.css` | Bloque «Mobile media-first hero» antes de `@tailwind components`: variable `--ic-grad-text-light` y reglas dentro de `@media (max-width: 1023px)` (más 379 px, 640–1023 px y móvil horizontal). Ninguna regla aplica desde 1024 px |
| `dist/assets/site.js` | Bloque del video del hero reescrito (ver abajo) |
| `dist/assets/hero-background-mobile.mp4` | Nuevo: 960×540 H.264 High, CRF 28, sin audio, `faststart`, 1,55 MB |
| `dist/assets/hero-background-mobile.webm` | Nuevo: 960×540 VP9, CRF 38, 1,76 MB (para navegadores sin H.264) |
| `dist/assets/site.css` y los `?v=` | Regenerados por `npm run build` |
| `docs/mobile-hero-optimization/` | Este informe, capturas y las pruebas (`tests/`) |

Los archivos originales del video no se tocan.

## Arquitectura

- **Un DOM, dos composiciones.** En escritorio `.hero-mf-media` es un `div` estático: el video sigue `absolute
  inset-0 -z-30` respecto a la sección y las capas y el botón quedan igual. Bajo 1024 px el video pasa a flujo
  (`position: relative`, `aspect-ratio`), las capas se ocultan y el contenido se convierte en hoja blanca.
- **Especificidad:** los utilitarios de Tailwind van al final del CSS, así que las reglas empiezan por
  `#main-content > .hero-mf`. No hay `!important`.
- **Un solo video** y **un solo archivo descargado** por ancho: el navegador elige la fuente una vez al cargar. Al
  girar o redimensionar no vuelve a elegir, así que el video nunca se reinicia por eso.
- `motion.js` no cambia: sigue animando los hijos de `.lg:col-span-7` (clase conservada).

## Reproducción (`site.js`)

- Arranca con `play()` solo si no hay `prefers-reduced-motion`, ni `Save-Data`, ni conexión 2G. En esos casos queda el
  póster y el botón «Play» funciona. Se usa JS en lugar del atributo `autoplay` precisamente para poder respetar esas
  preferencias antes de que el video se mueva (`muted`, `playsinline`, `loop` y `poster` siguen en el HTML).
- `wanted` guarda la intención del visitante: pasa a `false` cuando pausa y a `true` cuando pulsa play.
- `IntersectionObserver` (umbral 0,15) pausa el video fuera de pantalla y lo reanuda al volver solo si `wanted`.
- Si el navegador bloquea el `play()`, el botón se sincroniza y muestra «Play».
- No hay `load()`, `currentTime` ni cambios de `src`: scroll, cambio de tamaño, menú y header no lo reinician.

## Header y barra inferior

- El header es sticky en flujo, así que el video empieza justo debajo (comprobado: 0 px de diferencia en todos los
  anchos móviles). El botón de pausa siempre queda bajo el header y dentro del video.
- No se tocan header, menú, `[data-site-bar]`, `scroll-padding-top` ni z-index fuera del hero. Las anclas de los dos
  CTA aterrizan 12 px bajo el header (medido).
- Con el header nuevo del otro hilo (28 + 57 px) el contenido sube 60 px; ver la proyección en `05`.

## Lo que no se cambió

Textos, enlaces (`#book-consultation`, `#goal-selector`, `#google-reviews`), SEO (title, meta, canonical, schema),
analítica, sistema de reservas, APIs, header y escritorio.
