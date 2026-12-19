# 09 — Rendimiento y accesibilidad

## Medición (laboratorio)

Chromium headless sobre `dist` servido en local; CPU ×4 más lenta; red limitada (≈9,6 Mbps, 60 ms);
3 pasadas, mediana; 9 s por página para cubrir toda la secuencia. Before = `dist` de HEAD (`ced7a7b`).
Servidor local **sin compresión**. Hosts externos (UserWay, YouTube, booking) bloqueados en ambos casos.
**No es dato de campo** (CrUX) ni un móvil real.

| Medida | Before | After |
|---|---|---|
| LCP 390 px | 512 ms (foto de fondo) | 612 ms (párrafo del hero) |
| LCP 1440 px | 532 ms (foto de fondo) | 640 ms (título del hero) |
| CLS 390 px | 0,0001 | 0,0019 |
| CLS 1440 px | 0,0021 | 0,0031 |
| Tareas largas por encima de 50 ms (≈TBT) 390 px | 119 ms | 229 ms |
| Tareas largas por encima de 50 ms (≈TBT) 1440 px | 124 ms | 222 ms |
| Bytes de la página (sin gzip) | 417 KB | 414 KB |

Peso propio: `artwork.css` 19,0 KB (5,0 KB gzip), `artwork.js` 2,3 KB (1,0 KB gzip), persona 17,1 KB
(400w) o 31,8 KB (640w en pantallas 2×). Se deja de cargar la foto de fondo (55,4 KB). HTML +2,6 KB gzip.
Ninguna dependencia nueva.

### Lectura

- **LCP:** +100 ms en laboratorio, porque el elemento LCP pasa a ser texto, que espera a la fuente
  Manrope; todo dentro de «bueno» (< 2,5 s) con margen.
- **CLS:** un primer intento dio **0,058** en escritorio: los iconos de la nueva línea «First step» venían
  de la fuente de iconos, que pinta el nombre de la ligadura como texto hasta cargar; la línea cambiaba de
  alto y el texto centrado se movía. Se cambiaron por SVG en línea: 0,003. Las dimensiones de la
  ilustración están reservadas (`aspect-ratio`) y nada anima propiedades de layout.
- **Tareas largas:** +100 ms con CPU ×4, del estilo y la pintura de la secuencia. Para bajarlo, si hiciera
  falta: quitar las dos luces ambientales (degradados radiales grandes).

### Decisiones

- `preload` de la WebP con `imagesrcset` solo en esta página; `loading="eager"` y `decoding="async"`.
- Animaciones solo con `transform`/`opacity`; ninguna con `filter` ni `box-shadow`.
- Todo se para fuera de pantalla; el ambiente son 3 elementos.
- El CSS solo se carga en páginas con ilustración.

## Accesibilidad

| Requisito | Cómo |
|---|---|
| `prefers-reduced-motion` | Sin animación; composición final; botón oculto (`evidence/reduced-motion/`) |
| Composición estática alternativa | Es el estado base del CSS (sin JS, en pausa o con reduced motion) |
| No depender de la animación | Toda la información útil está en el HTML de la columna izquierda |
| Sin destellos ni movimientos agresivos | Sin parpadeos; desplazamientos de 0,8–2,6 u; ningún giro continuo |
| Pausa (WCAG 2.2.2) | Botón «Pause animation» / «Play animation», `aria-pressed`, foco visible, 44 × 44 px |
| Lectores de pantalla | `<figure role="img" aria-label="Illustration: a sample credit profile review…">`; el contenido interno queda fuera del árbol de accesibilidad; la foto con `alt=""` |
| Información de «At a glance» | «First step: a 15, 30 or 60-minute consultation» e «In person & remote» como texto en el hero; «Solution area» ya está en la etiqueta del capítulo y «Journey stage» en la sección del recorrido |

**No verificado:** lector de pantalla real (VoiceOver / NVDA), dispositivos físicos y producción.
