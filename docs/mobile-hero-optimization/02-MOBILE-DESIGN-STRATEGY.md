# 02 — Estrategia de diseño móvil (media-first)

## Principio

Bajo 1024 px el hero se lee en dos tiempos dentro de la misma sección: **primero las oficinas reales** (video a ancho
completo justo bajo el header) y **después la propuesta** sobre una hoja blanca que se monta 20 px sobre el video con
esquinas superiores de 20 px. La hoja hace de transición: el video no «termina» en una línea, la página lo recoge.

Desde 1024 px no cambia nada: video de fondo, capas, texto encima, columna visual.

## Por qué 1024 px

- Es el `lg` del proyecto: ahí empieza la rejilla de 12 columnas y la columna visual del hero.
- Entre 768 y 1023 el texto blanco sobre video seguía en una sola columna con el mismo problema de legibilidad.
- 1024×768 (iPad horizontal) conserva la composición de escritorio, que ya funcionaba.

## Proporción del video

| Ancho | Proporción | Alto en el ancho típico | Recorte |
|---|---|---|---|
| < 640 px | **16:9** (la del clip) | 180 px a 320, 219 a 390, 225 a 400, 242 a 430 | ninguno |
| 640–1023 px | **2:1** | 384 px a 768, 410 a 820 | 11 % vertical, `object-position: 50% 30%` (se recorta más abajo que arriba: cabezas a salvo) |
| Móvil horizontal (≤ 540 px de alto) | 16:9 en columna izquierda (46 %) | 218 px a 844×390 | ninguno |

Se probaron 16:9 y 3:2 en 390 px: 3:2 daría 260 px pero recortaría un 16 % del ancho (salen de cuadro personas en las
tomas de mesa redonda). 16:9 cae dentro del rango pedido (200–260 px), no recorta nada y no deja barras negras.

## Contenido sobre blanco

| Elemento | Antes (móvil) | Después (móvil) |
|---|---|---|
| Eyebrow | Cápsula oscura con punto verde | Línea editorial, 12 px, 700, tracking .12em, teal `#1D766E` (5,4:1) |
| H1 | 36 px blanco con sombra | `clamp(30px, 6.4vw + 9.5px, 40px)`, `#0B1720`, interlineado 1,1, tracking −.022em; 40–48 px en tablet. Siempre 2 líneas de 320 a 1023 px |
| «clearer financial strategy.» | Degradado de marca (2,3–2,4:1 sobre blanco) | Mismo serif cursiva, degradado **en los mismos dos tonos oscurecidos**: `#0B7DA6 → #647A1A` (4,7:1 y 4,8:1). Variable `--ic-grad-text-light` |
| Párrafo | 18 px blanco 85 % | 16 px (15 px bajo 380), interlineado 1,6, `#4B5B62` (7,1:1). Texto sin cambios |
| CTA principal | 56 px | Ancho completo, 52 px, degradado de marca con texto tinta (7,5:1), sombra corta |
| CTA secundario | Botón blanco de 56 px | Enlace editorial teal subrayado con flecha, 44 px de alto (área táctil), no compite con la reserva |
| Microcopy | 12 px blanco 75 % | 13 px `#5F6E75` (5,3:1) |
| Insignia de Google | 56 px con sombra | 48 px sin sombra, borde fino |
| 3 etiquetas de prueba | 1 columna en mayúsculas | 3 columnas, icono sobre etiqueta, 12 px en tipo frase |
| Tarjeta de consultas | Blanca con sombra fuerte | Plana, borde fino, fondo porcelana `#FBF9F4` |

Paddings: 16 px laterales bajo 640, 32 px en tablet (contenido a 640 px de ancho máximo); 24 px arriba (32 en tablet),
32–40 px abajo.

## Control de reproducción

Disco de 34 px, `rgba(11,23,32,.62)` con borde blanco al 35 %, en la esquina inferior derecha del video, por encima de
la hoja blanca, dentro de un botón de 44×44 px. Etiqueta accesible «Pause the office video» / «Play the office video».
Foco: anillo blanco con halo tinta. En escritorio se queda donde estaba (arriba a la derecha, 44 px).

## Decisiones que conviene validar

- **Degradado oscurecido para texto sobre blanco.** El degradado de marca original solo da 2,4:1 sobre blanco y no
  cumple WCAG (3:1 para texto grande). Se mantiene en botones y en el escritorio.
- **Etiqueta del botón**: pasa de «background video» a «the office video» en todos los anchos (en móvil ya no es fondo).
- No se cambió ningún texto comercial, legal ni de servicios.

`frontend-design` (que manda 02-CLAUDE-diseno-web-Sites.md) no está instalado en esta sesión; el criterio de diseño
se aplicó a mano y está aquí.
