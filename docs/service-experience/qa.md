# Reporte de pruebas — piloto /services/credit-repair/ (sobre dist)

Fecha: 20-dic-2026. Servidor estático local sobre `dist/`, Chromium (Playwright).

| Área | Prueba | Resultado |
|---|---|---|
| Build | `npm run build` | PASS |
| Gates | `npm run check` (motion-check, booking-check, 17 pruebas) | PASS* |
| Alcance | Las otras 17 páginas de dist idénticas a la base (ignorando `?v=` e iconos) | PASS |
| Layout | Sin desbordamiento horizontal en 320, 360, 375, 390, 430, 768, 820, 1024, 1280, 1440, 1920, 2560 | PASS |
| SEO | Title 58 car., description, canonical, OG/Twitter, 1 H1, jerarquía H2→H3→H4 | PASS |
| Datos estructurados | JSON-LD `Service` + `BreadcrumbList` + `FAQPage` parsean; FAQ = FAQ visibles | PASS |
| Reservas | 1 `#book-consultation`, 1 montaje del widget; CTA del hero y barra móvil llevan a él | PASS |
| Consola | Sin errores propios (solo red bloqueada en el contenedor) | PASS |
| Imágenes | 0 imágenes sin `alt` | PASS |
| Enlaces | Internos válidos salvo `/admin/` ("Team login", lo sirve el motor; ya existía) | PASS |
| axe | `nested-interactive` y contraste corregidos | PASS |
| axe | `label-content-name-mismatch` (Google badge) y `region` (barra móvil): componentes globales previos | FAIL (previo, fuera de alcance) |
| Movimiento | A3 espera a ser visible y termina (0 animaciones activas a los 2,5 s); A2 sin bucle; hero con bucle y pausa por teclado (`aria-pressed`) | PASS |
| Reduced motion | Todo visible en estado final | PASS |
| Rendimiento (lab) | 390 px CPU 4×: LCP 500 ms (antes 440), CLS 0,0019, 331 KB (antes 369). 1440: LCP 244 ms (antes 196), CLS 0,0031 | PASS (presupuesto) |

\* `npm run check` falla antes de commitear solo por el `?v=` del HTML frente a `HEAD` (trampa conocida);
con ese valor igualado pasa completo.

## Lote 1 (20-dic)
`/services/credit-monitoring-report/`, `/services/update-personal-information-in-credit-bureaus/`, `/services/fraud-alert-system/`:
títulos SEO de 58/59/54 caracteres; sin desbordes en 12 anchos; sin errores de consola; axe solo con los dos
hallazgos globales previos; 1 tarjeta de reserva; JSON-LD Service + BreadcrumbList + FAQPage; capturas de
secciones revisadas. Cada uno tiene A2, tres microvideos A3 (fábricas `reviewScene`/`strategyScene`/`guidanceScene`)
y portada OG propia.

## NOT TESTED
- Widget real de reservas (booking.intercreditsolution.com bloqueado aquí; se vio el respaldo telefónico).
- Miniaturas de YouTube (i.ytimg.com bloqueado), UserWay.
- Dispositivos reales iOS/Android, Safari, lector de pantalla, zoom 200 %, tablet horizontal.
- Datos de campo (CrUX) y producción.
