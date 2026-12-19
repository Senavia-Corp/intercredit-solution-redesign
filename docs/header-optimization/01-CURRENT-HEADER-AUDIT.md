# 01 · Auditoría del header actual (antes)

Base auditada: rama `feat/booking-propio` (PR #2, `ced7a7b`), sitio estático con `dist/` versionado. Medido sobre
`dist` servido en local con Chromium 1243 (Playwright), sin UserWay ni el widget de citas (bloqueados en la medición).
Datos crudos: `medidas-before.json`. Capturas: `screenshots/before/`.

## Arquitectura

| Pieza | Dónde se genera | Notas |
|---|---|---|
| Barra superior (`aside.utility-bar`) | `scripts/build-pages.mjs` → `header()` | gradiente azul→verde, no sticky |
| Header (`header.sticky`) | `header()` | sticky `top:0`, `z-40`, `h-20` (80 px) / `xl:h-[84px]` |
| Insignia del logo (`.logo-badge`) | `header()` + `src/site.css` | pieza blanca de 168×148 px colgada del centro desde 1280 px |
| Menú Services (mega menú) | `megaMenu()` + `site.js` | hover, foco o clic; pestañas verticales por objetivo |
| Menú móvil (`#mobile-navigation`) | `header()` + `site.js` | cajón derecho, `role=dialog`, `inert` al fondo, Escape |
| Barra inferior móvil (`[data-site-bar]`) | `footer` + `site.js` | <640 px; se aparta cuando la tarjeta de reservas está en pantalla |
| Estado «scrolled» | `motion.js` (umbral 24 px) + `motion.css` | solo cambia fondo/borde y encoge la insignia |
| Altura para anclas | `--ic-header-h` + `scroll-padding-top` (`site.css`, `site.js` con ResizeObserver) | comprobado por `checks/booking-check.mjs` |

La portada (`dist/index.html`) es fuente: el build le reemplaza el header, el pie y la barra inferior.

## Alturas medidas (antes)

| Ancho | Barra superior | Header | Fondo de la insignia | Barra inferior |
|---|---|---|---|---|
| 320 | **64 px (3 líneas)** | 81 | — | 73 |
| 360–480 | **48 px (2 líneas)** | 81 | — | 73 |
| 600 | 32 | 81 | — | 73 |
| 768–820 | **56 px (2 líneas)** | 81 | — | — |
| 1024 | 32 | 81 | — | — |
| ≥1280 | 32 | 85 | **180 px (63 px sobre el hero)** | — |
| ≥1280, con scroll | — | 85 (no se compacta) | 116 | — |

Primera pantalla en 375×667: 32 + 81 = **113 px de cabecera arriba y 73 px abajo** (186 px, 28 % del alto).

## Problemas encontrados

1. La insignia del logo sobresale 63 px sobre el hero en escritorio y tapa contenido al hacer scroll (116 px).
2. La barra superior pasa a 2 y 3 líneas en móvil y a 2 líneas en 768–820.
3. El header no cambia de altura al hacer scroll; en móvil ocupa 81 px fijos todo el tiempo.
4. Barra inferior de 73 px con botones de 48 px y 12 px de relleno; sin `safe-area-inset-bottom`.
5. La navegación de escritorio se partía en dos `nav` («Primary» y «Secondary») alrededor de la insignia, con huecos fijos de 74 y 116 px.
6. El teléfono aparecía dos veces en 640–1279 (barra superior y header).
7. El menú móvil dejaba el botón «Book a Consultation» fuera de la pantalla en 800 px de alto.
8. Lógica del header repartida entre `motion.js` y `site.js`.

## Conflictos posibles

- PR #2: el widget propio trae su barra fija `.bws-dock`; `site.js` aparta la barra del sitio mientras la tarjeta
  `#book-consultation` está a la vista y `body.bw-dock-on` sube el botón de UserWay.
- UserWay: su botón flotante se recoloca sobre la barra inferior (`site.css`).
- Overflow horizontal: 0 px en todos los anchos medidos (con fuentes cargadas).
