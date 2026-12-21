# Registro de QA

## Gate 02 — sistema base (21-dic-2026, contenedor en la nube, Chromium 1243)

| Prueba | Resultado |
|---|---|
| `npm run build` | OK. Solo cambia los `?v=` de los HTML (revertidos; no son parte del cambio). `site.css` idéntico |
| `npm run check` | PASS (motion-check, booking-check, 17/17 de booking-manage) |
| `node checks/motion.e2e.mjs` | 12/12 PASS en Chromium; Firefox y WebKit NOT TESTED (no instalados) |
| `node checks/header-nav.e2e.mjs` | 18 PASS (Chromium) |
| `npm run e2e:analytics` | 7/7 |
| `npm run e2e:hiw` | 7/7 |
| Huella de registro (variante, retraso y estado de cada objeto, animaciones del hero) en 12 rutas × 390 y 1440 px | 24/24 idénticas a `main` |
| Capturas de página completa con animaciones terminadas, 12 rutas × 2 tamaños | 24/24 idénticas al píxel |
| Presupuesto JS | motion.js 4,0 KB gzip (prompt: ≤5 KB). Por encima de los 3,5 KB estimados por los comentarios (≈3,0 KB sin ellos) |

Pruebas del e2e: sin JS nada oculto; H1 sin tocar y sin arranque transparente; variantes, exclusión, variante desconocida y caída de `media` a `fade`; retrasos en secuencia y por fila (escritorio y móvil); revelado limpio al hacer scroll; bloques altos; scroll rápido, anclas y limpieza de observers; foco con teclado; movimiento reducido (también al cambiar durante la visita); `?motion=off`; arranque tardío; todas las páginas sin errores, sin contenido oculto y sin cambio de ancho.

Errores encontrados y corregidos durante la fase: con un hero que declara variantes, `visual?.getBoundingClientRect` lanzaba un error (un `false` en lugar de `null`) y el script lo reseteaba todo; el texto `'ease-out'` del script generaba una clase de Tailwind sin uso en `site.css`.

No verificado: Safari, Firefox, Edge, dispositivos reales, lector de pantalla, zoom al 200 %, producción.

## Gate 03 — portada (21-dic-2026, contenedor en la nube, Chromium)

| Prueba | Resultado |
|---|---|
| `npm run check` (incluye motion-check contra HEAD) | Verde |
| `npm run e2e:motion` | 12/12 |
| `e2e:header` / `e2e:analytics` / `e2e:hiw` | 18 / 7 / 7 en verde |
| Capturas de estado final, 12 rutas × 390 y 1440 | 24/24 idénticas píxel a píxel a HEAD (portada incluida) |
| Huella de registro | Solo cambia la portada: 77 declarados, 77 registrados, 0 heredados, 0 errores; H1 y CTA sin animación |
| Lighthouse portada, mediana de 3 (antes → después) | Móvil P 92 → 92, A 100, LCP 2854 → 2854 ms; escritorio P 100 → 100, LCP 636 → 609 ms |
| CLS móvil Lighthouse, 7 corridas | Antes 0–.034 (mediana .016); después .025–.037 (mediana ~.028). Con `?motion=off`: .034–.038 en `hero-mf-actions`/H1 → cambio de fuente previo que la animación vieja tapaba; no lo causa el sistema |
| CLS Playwright, CPU ×4, 5 corridas | 0 antes y 0 después |
| `motion.js` | 4,0 KB gzip (2,6 antes); ~3,0 KB sin comentarios |

No verificado: Safari, Firefox, dispositivos reales, lector de pantalla, producción. Terceros (YouTube, UserWay, OnceHub, GTM) bloqueados en el contenedor.

Recomendación aparte: métricas de fuente de reserva (`size-adjust`) para quitar el salto de la fuente en el hero.

## Gate 04 — plantilla de servicios y How it works (21-dic-2026, contenedor, Chromium)

| Prueba | Resultado |
|---|---|
| `npm run check` | Verde |
| `npm run e2e:motion` | 13/13 (nueva: migración y apagado de ilustraciones y escenas) |
| `e2e:header` / `e2e:analytics` / `e2e:hiw` | 22 / 8 / 7 en verde |
| Capturas de estado final, 12 rutas × 390 y 1440 | 24/24 idénticas a la Fase 3 bajo la barra superior (la cinta se mueve sola y cambia entre capturas) |
| Huella de registro | Solo cambian Credit Repair, Fraud Alert y How it works; resto idéntico |
| Registros | Servicios 10 (antes 15: el FAQ pasa a un bloque); HIW 1 (antes 9); 0 dentro de la ilustración o las escenas; 0 heredados |
| `?motion=off` | 0 animaciones en ilustración y escenas, sin bucle ambiental |
| Sin JS | Ilustraciones visibles con su composición final |
| Lighthouse Credit Repair, 3 corridas (antes → después) | Móvil P 93 → 93, LCP 2555 → 2555 ms, CLS .01 → .01; escritorio P 100 → 100, LCP 568 → 565 ms. Accesibilidad 96–100 en ambos (oscila entre corridas igual que antes) |

No verificado: Safari, Firefox, dispositivos reales, lector de pantalla, producción. YouTube bloqueado en el contenedor.

## Gate 05 — Services, About, Reviews, Contact (21-dic-2026, contenedor, Chromium)

| Prueba | Resultado |
|---|---|
| `npm run check` | Verde |
| `e2e:motion` / `e2e:header` / `e2e:analytics` / `e2e:hiw` | 13/13 · 22 · 8 · 7 en verde |
| Capturas de estado final, 12 rutas × 390 y 1440 | 24/24 idénticas bajo la barra superior |
| Huella | Portada, legales, `/booking/manage/` y 404 sin cambios |
| Registros (escritorio, antes → después) | Services 25 → 25; About 47 → 45; Reviews 11 → 17; Contact 18 → 13 (FAQ en un bloque). H1 ya no se anima en ninguna de las cuatro |
| Lighthouse móvil, 2 corridas (antes → después) | About P 97–98 → 98, LCP 1957 → 1954 ms, CLS .001–.05 → .019; Contact P 94–95 → 94–96, LCP 2478–2629 → 2403–2559 ms, CLS .054–.07 → .055. Accesibilidad 100 |

No verificado: Safari, Firefox, dispositivos reales, lector de pantalla, producción.
