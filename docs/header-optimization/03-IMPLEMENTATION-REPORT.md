# 03 · Informe de implementación

Rama `claude/project-thread-zp3ccd`, encima de `feat/booking-propio` (PR #2, `ced7a7b`), porque el PR #2 ya cambia
la barra inferior (`callBar: 'phone-only'`, la barra se aparta con el widget). Sin librerías nuevas.

## Archivos

| Archivo | Cambio |
|---|---|
| `scripts/build-pages.mjs` | `header()` nuevo (una sola `nav` «Primary», logo integrado, teléfono, CTA, botón de menú); barra superior con 3 versiones de texto; cajón móvil con cabecera y acciones fijas; barra inferior con clases propias |
| `src/site.css` | bloque «Utility bar, header and mobile bars»; `--ic-header-h` 57/61 px; fuera `.logo-badge`; UserWay a 68 px + safe area |
| `dist/assets/site.js` | controlador de scroll del header (rAF, listener pasivo, histéresis) y de la barra inferior (motivos: reservas, menú, teclado); cierre del menú al volver con «Atrás» |
| `dist/assets/motion.js`, `motion.css` | se quita su lógica del header (ahora en `site.js`) |
| `checks/header-nav.e2e.mjs` | 17 pruebas Playwright sobre `dist` (`npm run e2e:header`) |
| `dist/**/*.html` | regenerados por `npm run build` |

## Alturas

| | Antes | Después |
|---|---|---|
| Barra superior móvil | 48–64 px (2–3 líneas) | **28 px, 1 línea** |
| Barra superior tablet (768–820) | 56 px (2 líneas) | 28 px |
| Barra superior escritorio | 32 px | 30 px |
| Header móvil/tablet | 81 px fijos | **57 px**, oculto al bajar |
| Header escritorio arriba | 85 px + insignia hasta 180 px (63 px sobre el hero) | **73 px** + insignia hasta 154 px (52 px sobre el hero) |
| Header escritorio con scroll | 85 px + insignia hasta 116 px | **61 px visibles** + insignia al 70 % hasta 87 px |
| Barra inferior móvil | 73 px, botones 48 px | **57 px + safe area**, botones 44 px |
| Cabecera + barra en 375×667, arriba | 186 px | **113 px** (−73 px) |
| Cabecera + barra en 375×667, leyendo | 154 px | **57 px** |

## Decisiones

- El header de escritorio conserva su caja de 72 px y sube 12 px con `transform`: nada de debajo se mueve.
- El header móvil se oculta con `transform: translateY(-100%)`; sigue en el orden de tabulación y vuelve al recibir foco.
- `offsetTop` de un sticky pegado se mueve con él: la zona «arriba» se calcula con la altura de la barra superior.
- La barra inferior reserva su alto con `body:has([data-site-bar]) { padding-bottom }` solo <640 px.
- `env(safe-area-inset-bottom)` sin `viewport-fit=cover`: en iOS vale 0 salvo que se active `cover`, que no se
  activa porque metería el texto bajo la muesca en horizontal. Ver riesgos en 08.

> 19-dic: por decisión de Sebastian el escritorio vuelve a la insignia centrada (ver 02, «Revisión»).
