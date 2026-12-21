# Auditoría inicial y baseline (Fase 1, 21-dic-2026)

El reporte completo está en el Claude Doc de la Fase 1. Este archivo guarda lo necesario para comparar.

## Stack

HTML estático (`scripts/build-pages.mjs` genera las internas; `dist/index.html` es fuente), Tailwind 3.4 y JavaScript plano, sin librerías de animación. No hay React, TypeScript, lint, CMS ni i18n activo.

## Tres sistemas de movimiento

1. `motion.js` + `motion.css`: revelados globales (todas las páginas salvo las legales).
2. `artwork.js` + `artwork.css`: ilustraciones de los heros de servicios y How it works.
3. `service-template.js` + `service-template.css`: escenas, etapas y microvideos de la plantilla de servicios.

## Baseline de laboratorio

Lighthouse 13 con `dist` servido en local, 1 corrida, terceros bloqueados (YouTube, UserWay, OnceHub, GTM): las cifras son optimistas.

| Página | Móvil P/A/BP/SEO | LCP / CLS / TBT móvil | Escritorio P | LCP escritorio |
|---|---|---|---|---|
| `/` | 92/100/96/100 | 2,9 s / 0 / 10 ms | 100 | 0,6 s |
| `/services/credit-repair/` | 95/96/96/100 | 2,4 s / 0,001 / 0 ms | 100 | 0,6 s |
| `/how-it-works/` | 92/96/96/100 | 2,7 s / 0,018 / 0 ms | 100 | 0,6 s |
| `/about-us/` | 98/100/96/100 | 2,0 s / 0,035 / 0 ms | 99 | 0,9 s |

- LCP de la portada: el póster del video del hero.
- Objetos animados por `motion.js`: portada 71, About 43, Services 21, Reviews 16, Contact 15. En Credit Repair hay 92 entre los tres sistemas.
- JS gzip: motion.js 2,6 KB → 4,0 KB tras la Fase 2 (≈3,0 KB sin comentarios); motion.css 1,1 → 1,9 KB.
- Datos reales (CrUX o Search Console): no disponibles desde el contenedor.

## Hallazgos fuera de alcance

1. La portada mide 400 px a 390 px de ancho (`.ax-light` y `.ax-mark` de `#authority-proof`).
2. ~~Las ilustraciones de los heros de servicios y How it works son invisibles sin JS.~~ Revisado en la Fase 4: sin JS la secuencia CSS se reproduce una vez y queda la composición final (comprobado a 1440 px en Credit Repair, Fraud Alert y How it works).
3. `/booking/manage/` carga `motion.js` sin usarlo.
