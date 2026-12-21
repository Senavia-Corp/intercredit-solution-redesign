# 08 · QA final

## Resultado de pruebas (`npm run e2e:header`, Chromium 1243)

| # | Prueba | Chromium | Firefox | WebKit |
|---|---|---|---|---|
| 01 | Renderizado del header | PASS | NOT TESTED | NOT TESTED |
| 02 | Navegación de escritorio | PASS | NOT TESTED | NOT TESTED |
| 03 | Mega menú Services | PASS | NOT TESTED | NOT TESTED |
| 04 | Menú móvil abre/cierra, foco, cierre al navegar | PASS | NOT TESTED | NOT TESTED |
| 05 | Teclado | PASS | NOT TESTED | NOT TESTED |
| 06 | Header compacto con scroll | PASS | NOT TESTED | NOT TESTED |
| 07 | Restauración arriba | PASS | NOT TESTED | NOT TESTED |
| 08 | Header móvil se oculta al bajar | PASS | NOT TESTED | NOT TESTED |
| 09 | Header móvil vuelve al subir | PASS | NOT TESTED | NOT TESTED |
| 10 | Barra inferior móvil | PASS | NOT TESTED | NOT TESTED |
| 11 | CTA de reservas | PASS | NOT TESTED | NOT TESTED |
| 12 | Botón de llamada | PASS | NOT TESTED | NOT TESTED |
| 13 | Rutas | PASS | NOT TESTED | NOT TESTED |
| 14 | Sin overflow horizontal (19 anchos) | PASS | NOT TESTED | NOT TESTED |
| 15 | Sin solapes, barra superior en una línea (20 anchos) | PASS | NOT TESTED | NOT TESTED |
| 16 | Menú, reservas y teclado apartan la barra | PASS | NOT TESTED | NOT TESTED |
| 17 | Reduced motion | PASS | NOT TESTED | NOT TESTED |

Puertas del repo: `npm run build` + commit + `npm run check` → verde (motion-check, booking-check y 17 pruebas de
booking-manage).

## Comparación visual

`screenshots/before/` y `screenshots/after/` con los mismos nombres: escritorio arriba (01, 04), compacto (02),
mega menú (03), tablet (05, 06), móvil arriba / bajando / subiendo / menú abierto en 320, 375 y 400 (07–10),
barra inferior al final de página (11) y horizontal 844×390 (12).

## Riesgos y limitaciones

- **Safe area en iPhone:** `env(safe-area-inset-bottom)` vale 0 sin `viewport-fit=cover`; no se activó para no meter
  texto bajo la muesca en horizontal. Hay que mirar la barra inferior en un iPhone real con la barra de Safari
  recogida.
- Firefox, WebKit, Safari iOS y Chrome Android: sin probar. El script los corre si están instalados.
- El widget real de citas no se cargó en las pruebas (bloqueado); la interacción con `.bws-dock` se apoya en la
  lógica que ya existía (la barra se aparta con la tarjeta a la vista).
- Rama encima del PR #2: hay que fusionar el PR #2 antes, o este PR apunta a `feat/booking-propio`.
- Otra rama en curso (hero móvil, `feat/mobile-media-first-hero`) toca `dist/index.html`, el final de `site.css` y
  el bloque del vídeo en `site.js`; puede haber conflictos menores de texto en esos archivos al fusionar.

## Preview y PR

- Preview: Vercel lo crea solo en cada push, en el proyecto `intercredit-solution-redesign` del equipo de **Senavia**
  (no en el `intercredit-site` de la clienta, que no tiene previews automáticos):
  https://intercredit-solution-redesign-git-claude-pro-2a74e8-senaviacorp.vercel.app — sin revisar desde aquí (el
  entorno no llega a ese dominio). Fuera del dominio real, el widget de citas sale en modo demo.
- PR: ver la descripción del PR en GitHub.

## Recomendación

**GO condicionado** para producción, después del PR #2 y tras mirar en un iPhone real la barra inferior y el
header que se oculta (Safari con barras visibles y recogidas). NO-GO si se quiere desplegar antes que el PR #2.
