# 01 — Auditoría del hero actual (antes del cambio)

Base auditada: `feat/booking-propio` en `ced7a7b` (PR #2, con la barra fija y el header común). Medido sobre `dist`
servido como estático, Chromium de Playwright, sin UserWay ni el motor de reservas (bloqueados en la prueba).

## Dónde vive

| Pieza | Archivo | Nota |
|---|---|---|
| Marcado del hero | `dist/index.html`, primera `<section>` de `<main>` | La portada es fuente a mano; `scripts/build-pages.mjs` solo le cambia header, pie, barra inferior, insignia de Google y `?v=` |
| Estilos | `src/site.css` → `dist/assets/site.css` (Tailwind 3) | `.hero-background-video` (object-position 63 % < 768 px), `.hero-legible` (sombra de texto) |
| Video | `dist/assets/site.js`, bloque «Hero background video» | `play()` por JS si no hay `prefers-reduced-motion`; botón pausa/play |
| Entrada animada | `dist/assets/motion.js` | anima los 6 primeros hijos de `.lg:col-span-7` del hero (el H1 siempre opaco) |
| Puertas | `npm run build`, `npm run check` (`checks/motion-check.mjs` compara `dist/index.html` con `HEAD`) | |

## Estructura (una sola, para todos los anchos)

`section.bg-ink-950` con `py-14 sm:py-20 lg:py-24 lg:min-h-[680px]` →
`video` absoluto `inset-0 -z-30` + dos capas oscuras (`ink-950/25` y degradado `from-ink-950/90`) + botón pausa
arriba a la derecha + rejilla 12 columnas: columna de texto (eyebrow en cápsula oscura, H1 blanco con
«clearer financial strategy» en serif cursiva con el degradado de marca, párrafo, 2 CTA, microcopy, insignia de Google,
3 etiquetas de prueba, tarjeta «In-Person & Remote Consultations» solo bajo 1024) y columna visual (traza SVG y la
misma tarjeta, solo desde 1024).

## Video

| Archivo | Códec | Resolución | Duración | Peso | Bitrate |
|---|---|---|---|---|---|
| `hero-background.mp4` | H.264 Main 3.1, sin audio, `moov` al principio | 1280×720 (16:9) | 25,0 s | 5,03 MB | 1,6 Mb/s |
| `hero-background.webm` | VP8 | 1280×720 | 25,0 s | 7,56 MB | 2,4 Mb/s |
| `hero-background-poster.jpg` | JPEG | 1280×720 | — | 37 KB | — |

- Material real de las oficinas (recepción, consultas, escritorios, reconocimientos), compuesto en 16:9 completo:
  las caras caen en el tercio central y superior. Se ve en `screenshots/before/` y en la hoja de contactos del 01.
- `preload="metadata"`, `muted`, `loop`, `playsinline`, sin `autoplay` (lo arranca `site.js`). El póster se precarga
  con `fetchpriority="high"` y es el LCP en móvil y escritorio.
- El MP4 va primero, así que el WebM (más pesado) prácticamente no se usa.

## Problemas en móvil (capturas `before/`)

1. **El video casi no se ve.** Bajo 1024 px queda detrás de dos capas oscuras al 75–90 % y del texto; en 390 px se
   aprecia una silueta borrosa. Las oficinas y el equipo, que son la prueba más fuerte, no se ven.
2. **Hero muy alto:** 969 px en 390×844, 1074 px en 320×568 (la sección entera, medida).
3. **El H1 empieza a 255–271 px** y el CTA principal termina a 547–652 px; en 320×568 el CTA queda bajo la barra fija.
4. **Contraste dependiente del fotograma:** texto blanco sobre video con sombra de texto (`.hero-legible`).
5. **Tarjetas pesadas** sobre fondo oscuro: insignia, 3 etiquetas en columna (grid de 1 col < 640) y tarjeta blanca.
6. **Botón de pausa arriba a la derecha**, encima del eyebrow en 320 px.
7. **Peso:** el móvil baja el mismo MP4 de 1280×720 y 5 MB que el escritorio.

## Header y barra inferior (en esta base)

- Header sticky en flujo (81 px + barra de utilidad de 48–64 px en móvil); `--ic-header-h` y `scroll-padding-top`
  ponen las anclas 12 px bajo el header.
- Barra inferior `[data-site-bar]` fija bajo 640 px (76 px de `padding-bottom` en `body`); se aparta cuando la tarjeta
  de reservas está en pantalla.
- Hay otro trabajo en curso en el header (hilo del header: barra de 28 px + header de 56 px bajo 1280, oculto al
  bajar). Se coordinó: este cambio no toca header, menú ni barra; ver `05` para la proyección con esas medidas.

## Plan

Composición media-first bajo 1024 px solo con CSS sobre el mismo DOM (un video, un H1), video móvil más ligero con
`<source media>`, lógica de reproducción con pausa fuera de pantalla y respeto de la pausa manual, y verificación sobre
`dist` en la matriz completa, con el escritorio comparado al píxel.
