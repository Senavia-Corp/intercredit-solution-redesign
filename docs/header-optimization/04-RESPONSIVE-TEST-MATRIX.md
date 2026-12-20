# 04 · Matriz responsive

Chromium 1243 (Playwright), sobre `dist`, portada y una página de servicio; UserWay y el widget bloqueados.
Pruebas 14 y 15 de `checks/header-nav.e2e.mjs`. Datos: `medidas-after.json`.

| Ancho | Barra sup. | Header | Barra inf. | Overflow X | Solapes | Menú |
|---|---|---|---|---|---|---|
| 320 | 28 (1 línea, 11 px) | 57 | 57 | 0 | no | sin overflow |
| 360 · 375 · 390 · 393 · 400 · 414 · 430 · 480 | 28 | 57 | 57 | 0 | no | sin overflow |
| 600 | 28 | 57 | 57 | 0 | no | sin overflow |
| 768 · 820 · 1024 | 28 | 57 | — | 0 | no | sin overflow |
| 1279 | 28 | 57 | — | 0 | no | — |
| 1280 · 1366 · 1440 · 1536 · 1920 · 2560 | 30 | 73 → 61 | — | 0 | no | escritorio |

También comprobado: 844×390 horizontal (captura 12), 375×667 (pantalla baja), cambio a ≥1280 con el menú abierto
lo cierra, menú abierto/cerrado, scroll arriba y abajo.

**NOT TESTED:** Firefox y WebKit (no instalados en el contenedor), Safari iOS y Chrome Android reales, zoom del
navegador al 200 %, texto ampliado del sistema, lector de pantalla.
