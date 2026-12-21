# 18 · Arquitectura técnica

Agent 08 (Senior Frontend Architect). Stack actual: HTML estático generado por `scripts/build-pages.mjs` (Node, sin
framework), Tailwind 3 compilado a `dist/assets/site.css`, JS propio sin dependencias (`site.js`, `motion.js`,
`artwork.js`, `analytics.js`), `dist/` versionado y desplegado en Vercel (Hobby, equipo de la clienta). **No se añade
ninguna dependencia.**

## Archivos

| Archivo | Cambio |
|---|---|
| `scripts/build-pages.mjs` | `howItWorksPage()` nueva; registrar `'how-it-works/index.html'` en `pages` (sitemap y canonical automáticos); `navLinks` → `/how-it-works/`; footer «Company» + How It Works; `bookHref()` incluye `/how-it-works/`; barra móvil local; `faqs[]` con `scope`; `approach[]` texto revisado; `pageTypeOf()` → `how_it_works`; JSON-LD de la página. |
| `dist/index.html` (fuente) | Enlace del header y móvil; «See the full process» en `#personalized-strategy`. |
| `scripts/how-it-works.mjs` (nuevo) | Secciones de la página como funciones puras: `startingPoint()`, `processSection()`, `processPanel(state?)`, `advisorSection()`, `consultationSection()`, `evidenceStrip()`, `closingBand()`. Mantiene `build-pages.mjs` legible. |
| `scripts/service-artwork.mjs` | Config `artworks['how-it-works']` (vía `compose()` con `visual: cutout('how-it-works')`), sin tocar las 9 de servicios. |
| `dist/assets/artwork/how-it-works-person-{400,640}.webp` | Recorte de Jessica (+ máster en `docs/how-it-works/source/`). |
| `dist/assets/how-it-works.css` (nuevo, fuente) | Estilos `hiw-*` y `pp-*` (~8 KB sin comprimir; ~2 KB gzip). Alternativa: dentro de `src/site.css` con `@layer components`. **Recomendado: dentro de `site.css`** (una petición menos, caché compartida). |
| `dist/assets/process.js` (nuevo, fuente) | ProcessStatePanel: ~50 líneas, `defer`, solo en esta página. |
| `src/site.css` | Si se elige la opción recomendada. |
| `checks/booking-check.mjs`, `checks/header-nav.e2e.mjs`, `checks/analytics.e2e.mjs` | Casos nuevos (20). |
| `checks/how-it-works.e2e.mjs` (nuevo) | Ver 20. |

## Componentes reutilizables (nuevos)

| Componente | Props | Reutilizable en |
|---|---|---|
| `processPanel(state?)` | sin estado = 3 estados con pestañas; con estado = estático | Portada (`#personalized-strategy`) en una fase posterior |
| `goalList({ collapsible })` | objetivos desde `chapters` + `services` | Página /services/ |
| `consultationTicket()` | datos de `EVENT` (duraciones, formato, horario, 24 h) en una constante única | Contact, servicios |
| `evidenceStrip()` | datos de `reviews.json`, `segments` | Servicios |
| `routeLine()` | SVG decorativo | — |

Constante nueva `CONSULTATION = { lengths: [15, 30, 60], format: 'Google Meet', hours: 'Monday–Friday, 9 AM–5 PM ET', reschedule: 24 }`
para no repetir estos hechos en 6 sitios (hoy están sueltos en `heroMeta`, top bar, FAQ…).

## ProcessStatePanel (comportamiento)

- HTML completo de los 3 estados en el servidor; CSS muestra uno según `[data-active]`. **Sin JS = estado Guidance** y la
  columna de texto completa.
- `IntersectionObserver` con `rootMargin: -45% 0 -54% 0` sobre cada paso (solo ≥ 1024 px). Pestañas ARIA (`tablist`,
  `tab`, `tabpanel`, flechas, `tabindex` itinerante).
- `prefers-reduced-motion`: sin transiciones.
- Emite `process_step_view` (si se aprueba) una vez por paso.

## Starting point en móvil

`<details>` por objetivo solo por debajo de 1024 px. En escritorio, la lista va sin `<details>` (un `<details>` cerrado
no se puede forzar a mostrarse con CSS en todos los navegadores). Implementación: dos marcas desde la misma función, o
`<details open>` + quitar `open` por JS en móvil. **Recomendado:** markup plano en escritorio + `<details>` en móvil
generados por la misma función (el contenido se duplica en HTML, ~1 KB).

## Rendimiento (presupuesto)

| Métrica | Objetivo | Cómo |
|---|---|---|
| LCP (móvil 4G) | ≤ 2,5 s | H1 de texto como LCP; recorte a los 4 s con `loading=eager` + `fetchpriority=low`; precarga como en servicios |
| CLS | ≤ 0,05 | Dimensiones en todas las imágenes; iconos SVG en línea en el hero (no la fuente); ilustración con `aspect-ratio` reservado |
| INP | ≤ 200 ms | JS mínimo; sin listeners de scroll |
| JS nuevo | ≤ 3 KB gzip | `process.js` |
| CSS nuevo | ≤ 3 KB gzip | |
| Imágenes nuevas | ≤ 110 KB en escritorio | recorte 70 KB |
| Vídeos | 0 KB hasta el clic | fachadas (existentes) |
| Widget | sin cambios | carga diferida existente |

## Accesibilidad

Landmarks y un H1; orden de encabezados lineal; ilustración `role="img"` con `aria-label` descriptivo; botón de pausa;
pestañas ARIA; foco visible; contraste AA (degradado de texto claro solo sobre ink; `--ic-grad-text-light` sobre claro);
tap targets ≥ 44; `lang="en"` y contenido en español marcado `lang="es"` donde aplique (título del vídeo); subtítulos del
vídeo (D5).

## Compatibilidad

Header (PR #3, y el menú nuevo cuando llegue), hero móvil de la portada (PR #5), autoridad (PR #4), gráficos (PR #6) y
analítica (PR #7): la página depende de todos. **Rama de implementación sobre `feat/booking-propio` después de fusionar
#3, #4, #5 y #7**, o sobre la rama de integración si el orden cambia.

## Prototipo

`docs/how-it-works/prototype/` (`build-prototype.mjs` + `prototype.css` + `prototype.js` → `index.html` autocontenido,
noindex, fuera de `dist/`). Reutiliza header, footer, CSS y el sistema de ilustraciones reales; no carga analítica,
UserWay ni el widget (la reserva es una maqueta estática deshabilitada). El código del prototipo es base para la
implementación, no se copia tal cual (falta pasarlo a funciones del build).
