# 19 · Backlog de implementación

Nada de esto se empieza sin la aprobación de SENAVIA CORP (21). Orden recomendado: P0 → P1 → P2. Esfuerzo en
horas de trabajo de ingeniería (S ≤ 2 h · M ≤ 6 h · L ≤ 12 h). Base técnica: 18.

**Requisito previo general:** PR #2 (booking propio) en producción. Sin el motor en `booking.intercreditsolution.com`,
el área de reserva de esta página no tiene widget; ver HIW-002.

| ID | Prio. | Descripción | Depende de | Componentes | Esf. | Criterios de aceptación |
|---|---|---|---|---|---|---|
| HIW-001 | P0 | Cerrar decisiones D1–D8 y la lista LEGAL (21) | — | 10, 17 | — | Cada marcador `[APPROVAL Dx]` de 10 resuelto o retirado; texto del abogado pegado literal |
| HIW-002 | P0 | Confirmar que el motor de InterCredit está desplegado y el widget carga en www | PR #2 en prod. | motor, `site.js` | S | `checks/booking-check.mjs` (dentro de `npm run check`) en verde; widget visible en `/contact-us/` de www |
| HIW-003 | P0 | Función `howItWorksPage()` en `scripts/build-pages.mjs` que genera `dist/how-it-works/index.html` con header/footer comunes | HIW-001 | build-pages | L | `npm run build` crea la ruta; title, meta y canonical de 10/15; H1 único; 9 secciones en el orden de 05 |
| HIW-004 | P0 | Hero con ilustración por capas: config `how-it-works` en `scripts/service-artwork.mjs` (panel «Your Personalized Strategy», tarjetas, recorte de Jessica según D8) | HIW-003, D8 | service-artwork, artwork.css/js | M | Estado final idéntico a la captura `proto-1440-hero.jpg`; LCP ≤ 2,5 s en móvil lento simulado; botón de pausa operativo; con `prefers-reduced-motion` aparece en estado final |
| HIW-005 | P0 | Copiar el recorte aprobado a `dist/assets/artwork/how-it-works-jessica-{400,640}.webp` | D8 | assets | S | Pesos ≤ 70 KB / ≤ 30 KB; `width`/`height` declarados; alt vacío (decorativa) |
| HIW-006 | P0 | Sección Process (Review · Strategy · Guidance): panel fijo en ≥ 1024 px, pestañas accesibles, mini paneles en móvil (`dist/assets/process.js` + CSS) | HIW-003 | process.js, site.css | L | Teclado: flechas entre pestañas, `aria-selected` correcto; sin JS se ven los 3 pasos completos; CLS 0 al cambiar de paso |
| HIW-007 | P0 | Área de reserva: frase de derechos + `[data-booking-widget]` (uno por página) en `#book-consultation` | HIW-002, HIW-001 | bookingSection | M | Un solo widget; casillas literales sin cambios; la frase de derechos está antes del widget en el DOM; nada se envía si no se marca Privacidad y Términos |
| HIW-008 | P0 | Navegación: `navLinks` «How It Works» → `/how-it-works/` (header, menú móvil, footer) | HIW-003 + OK publicación | build-pages | S | Enlace marcado como actual en la página; `/#personalized-strategy` sigue existiendo en portada (no se borra) |
| HIW-009 | P0 | `sitemap.xml` + `bookHref` y barra móvil: en esta página el CTA va a `#book-consultation` local | HIW-003 | build-pages | S | Sitemap con 17 URL; barra móvil se aparta cuando la tarjeta de reserva está a la vista |
| HIW-010 | P1 | Starting point: 4 tarjetas con enlaces a servicios existentes (sin cuestionario, sin guardar la elección) | HIW-003 | build-pages, site.css | M | Solo `<a>`; ninguna elección va a GA4 ni a almacenamiento; textos de 10 |
| HIW-011 | P1 | Meet the founder con fachada de YouTube (`[data-youtube]` + `<a>` interior), etiqueta «In Spanish» y subtítulos según D5 | HIW-003, D5 | site.js | S | No carga youtube.com antes del clic; foco visible; `media_video_start` con `video_type: advisor` |
| HIW-012 | P1 | What to expect: 4 pasos, «Helpful to have ready» (D6), tabla de duraciones (D3), «After the consultation» (D7) | HIW-001 | build-pages | M | Textos literales aprobados; ninguno pide puntaje, deudas, ingresos, SSN, banco ni documentos |
| HIW-013 | P1 | Evidence: reseñas Google (reviews.json), Despierta América, vídeo de Nataly (con consentimiento), oficina de Miami, CROA & FCRA como texto + aviso de resultados | HIW-001 | build-pages | M | Cifra de reseñas leída de `reviews.json` con fecha; aviso «Individual experiences…» visible; sin fotos de stock como clientes |
| HIW-014 | P1 | FAQ de 9 preguntas con `<details>`, `faq_expand` | HIW-001 | build-pages | S | Respuestas de 10 literales; un `faq_id` estable por pregunta |
| HIW-015 | P1 | JSON-LD de la página: `WebPage` + `BreadcrumbList` + `FAQPage` (solo si las FAQ están visibles) + referencia a `FinancialService` | HIW-003 | build-pages | M | Rich Results Test sin errores; NAP idéntico al del footer |
| HIW-016 | P1 | Open Graph / Twitter de la página (imagen 1200×630 del hero en estado final) | HIW-004 | build-pages | S | Vista previa correcta en un validador OG; imagen ≤ 300 KB |
| HIW-017 | P1 | Analítica: `page_type: how_it_works`, valores nuevos de `cta_location` (`hiw_hero`, `hiw_process`, `hiw_expect`, `hiw_closing`), `video_type: advisor` en la lista blanca de `analytics.js` | PR #7 | analytics.js, GTM | M | `npm run e2e:analytics` en verde + caso nuevo; sin PII en `dataLayer` |
| HIW-018 | P2 | Evento `process_step_view` (opcional, requiere OK) | HIW-006, HIW-017 | process.js, GTM | S | Máx. 3 por vista; solo `process_step` |
| HIW-019 | P1 | Pruebas e2e `checks/how-it-works.e2e.mjs` (Playwright sobre dist): 1 widget, pestañas, fachada, reduced motion, sin JS, barra móvil | HIW-003…014 | checks | M | script nuevo `e2e:hiw` en package.json y en verde; e2e:header y e2e:analytics siguen en verde |
| HIW-020 | P1 | Medición de primera pantalla con el método de NOTAS (375×548, 390×844, 1440×900) y capturas de evidencia | HIW-019 | docs | S | CTA principal visible sin desplazar en 390×844; reporte en `docs/how-it-works/evidence/` |
| HIW-021 | P2 | Texto de ayuda de la nota del widget: «Don't include Social Security numbers or account numbers.» | OK Sebastian | motor (layout split) | S | Solo tenant intercredit; e2e del widget y capturas de CWS/SENAVIA sin cambios |
| HIW-022 | P2 | Versión en español `/es/how-it-works/` (cuando exista `/es/`) | Plan ES del sitio, 11 | build-pages | L | `hreflang` recíproco; copy revisado (español de Florida, usted) |
| HIW-023 | P2 | OG y schema `FinancialService` en todo el sitio (hoy no hay ninguno) | — | build-pages | M | Tarea de sitio, fuera de esta página; registrada aquí para no perderla |
| HIW-024 | P2 | Pruebas CRO a 30/60/90 días (04) | 4 semanas de datos | GA4 | — | Hipótesis con métrica primaria `booking_complete` / sesiones de la página |

## Fuera de alcance (no se hace sin pedirlo)

Cambiar textos de casillas, nombres de servicios (C3), contenido legal, rutas públicas existentes o la portada;
comprar stock; publicar GTM.

## Estado (20-dic, tras «aprobado» de Sebastian)

Hecho en la rama `claude/project-thread-injqq0` (PR hacia `feat/booking-propio`, sin merge): HIW-003, 004, 005, 006, 007,
008, 010, 011, 012 (sin la tabla de duraciones, D3), 013, 014, 015 (WebPage + BreadcrumbList + FAQPage), 019
(`npm run e2e:hiw`, 7 pruebas). Pendiente: HIW-001 (D2–D8, abogado), 002 (motor en producción), 009 (sitemap: llega
con el PR #7), 016 (OG, tarea de todo el sitio), 017–018 (analítica: cuando entre el PR #7), 020 (medición en
dispositivos reales), 021–024.
