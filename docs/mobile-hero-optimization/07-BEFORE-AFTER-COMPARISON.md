# 07 — Antes y después

Capturas en `screenshots/before/` y `screenshots/after/` (`<ancho>x<alto>-viewport.jpg` = primera pantalla;
`-hero-full.jpg` = hero completo con la barra fija oculta). Video pausado en el segundo 2 para que sean comparables.
Estados en `after/state-390-*.jpg`: póster con movimiento reducido, reproduciendo, pausado, foco en el botón y
desplazado con el header.

## Medidas (sección del hero, mismo método)

| Tamaño | Alto del hero antes → después | H1 empieza | Fin del CTA principal | Video visible sin capas |
|---|---|---|---|---|
| 320×568 | 1074 → **934** | 271 → 361 | 652 → 631 | 0 → **320×180** |
| 375×667 | 998 → **882** | 255 → 360 | 592 → 614 | 0 → **375×211** |
| 390×844 | 969 → **907** | 255 → 369 | 563 → 639 | 0 → **390×219** |
| 400×750 | 953 → **913** | 239 → 374 | 547 → 645 | 0 → **400×225** |
| 430×932 | 953 → **935** | 239 → 391 | 547 → 667 | 0 → **430×242** |
| 768×1024 | 844 → 1022 | 271 → 549 | 567 → 817 | 0 → **768×384** |
| 1440×900 | 771 → 771 | 267 → 267 | 584 → 584 | fondo, igual |
| 1920×1080 | igual | igual | igual | igual |

- **Escritorio idéntico:** las capturas de 1440×900 y 1920×1080 (primera pantalla y hero completo) son iguales al
  píxel antes y después (diferencia ≤ 16/255 en ningún píxel; solo antialiasing en una esquina de 21×22 px).
- **Móvil:** el hero es entre 18 y 140 px más corto aunque ahora incluye 180–242 px de video limpio. El H1 baja unos
  100–150 px porque el video va primero (es lo que pide el diseño); sigue entero en la primera pantalla en todos los
  móviles medidos.
- **Tablet (768):** el hero crece 178 px por el video a 2:1 (384 px). Es el precio de ver las oficinas en tablet;
  si se prefiere más corto, se puede bajar a 21:9 (329 px) cambiando una línea (`aspect-ratio` del bloque 640–1023).

## Visual

| | Antes | Después |
|---|---|---|
| Video en móvil | Silueta oscura detrás del texto | Oficinas y equipo a color natural, sin capas |
| Texto | Blanco sobre video con sombra | Tinta sobre blanco, contraste fijo |
| Jerarquía | 2 botones grandes del mismo peso | Botón de reserva + enlace discreto |
| Confianza | Insignia + 3 filas en mayúsculas + tarjeta con sombra | Insignia compacta + 3 columnas + tarjeta plana |
| Pausa | Arriba a la derecha, sobre el eyebrow | Esquina inferior derecha del video |
