# 05 · Accesibilidad (WCAG 2.2 AA, alcance: navegación)

| Criterio | Estado | Cómo |
|---|---|---|
| Contraste texto del menú `#4B5B62` / `#FBF9F4` | PASS (6,72:1) | fórmula WCAG |
| Enlace actual `#0B1720` + subrayado de gradiente; en móvil `#1D766E` + barra lateral | PASS (teal 5,16:1) | fórmula WCAG |
| Barra superior `#0B1720` sobre el gradiente | PASS (7,53:1 en el azul, 7,76:1 en el verde) | fórmula WCAG |
| CTA `#0B1720` sobre el gradiente | PASS | — |
| Botón de llamada `#17645D` / `#EAF1F1` | PASS (6,08:1) | fórmula WCAG |
| Teclado: skip link primero, Services con ↓, Escape devuelve el foco | PASS | prueba 05 |
| Foco visible (`outline` 2 px) | PASS | prueba 05 |
| `aria-expanded` / `aria-controls` en Services y en el menú | PASS | pruebas 03, 04 |
| `aria-current="page"` en el enlace activo | PASS | prueba 02 |
| Landmarks: `aside` con nombre, `header`, `nav` «Primary» (antes 2 nav), `nav` «Mobile navigation» | PASS | marcado |
| Menú móvil: `role=dialog`, `aria-modal`, fondo `inert`, Escape, foco al cerrar y al abrir | PASS | prueba 04 |
| Header oculto: sigue enfocable y reaparece al recibir foco | PASS | prueba 09 |
| Barra inferior apartada: `inert` + `visibility:hidden` | PASS | prueba 16 |
| Áreas táctiles ≥44×44 (menú, llamada, reservar, enlaces del header) | PASS | prueba 10, CSS |
| `prefers-reduced-motion`: sin transiciones, mismo comportamiento | PASS | prueba 17 |
| 2.4.11 Foco no tapado: el header oculto no tapa; el compacto deja 12 px a las anclas | PASS | prueba 11 |
| Lector de pantalla (VoiceOver/NVDA) | NOT TESTED | — |

No se ejecutó la auditoría accesslint ni `ui-qa` (las reglas del proyecto las reservan a petición de Sebastian).
