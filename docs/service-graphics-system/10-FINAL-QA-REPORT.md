# 10 — Informe final de QA

Sobre `dist` servido en local, Chromium (Playwright), 19-dic-2026. Estado final salvo donde se indica.
Capturas en `evidence/` (before y after en los 11 anchos).

## Medidas por ancho

| Ancho | Hero antes | Hero después | Escenario | Fin del CTA principal (antes → después) | Capas fuera de la ventana | Desbordamiento horizontal |
|---|---|---|---|---|---|---|
| 320 | 1002 | 1107 | 288 × 342 (compacta) | 586 → 576 | 0 | no |
| 375 | 953 | 1116 | 343 × 400 (compacta) | 540 → 531 | 0 | no |
| 390 | 953 | 1131 | 358 × 416 (compacta) | 541 → 531 | 0 | no |
| 400 | 953 | 1142 | 368 × 426 (compacta) | 540 → 531 | 0 | no |
| 430 | 953 | 1173 | 398 × 458 (compacta) | 540 → 531 | 0 | no |
| 768 | 878 | 1064 | 580 × 471 | 513 → 497 | 0 | no |
| 1024 | 585 | 758 | 506 × 411 | 537 → 565 | 0 | no |
| 1280 | 537 | 686 | 647 × 526 | 493 → 567 | 0 | no |
| 1440 | 537 | 686 | 647 × 526 | 493 → 567 | 0 | no |
| 1920 | 537 | 686 | 647 × 526 | 493 → 567 | 0 | no |
| 2560 | 537 | 686 | 647 × 526 | 493 → 567 | 0 | no |

(px; «fin del CTA» medido desde el inicio del documento, header incluido.)

## Evidencias

| Qué | Dónde |
|---|---|
| Before / after, 11 anchos | `evidence/before/`, `evidence/after/` |
| Inicio, intermedios y final (escritorio y móvil) | `evidence/sequence/*-0400ms … 8000ms.jpg`, `*-storyboard.jpg` |
| Fondo oscuro, claro, fotográfico y degradado | `evidence/backgrounds/` |
| Reduced motion | `evidence/reduced-motion/` |
| Integración real en el hero | página de revisión, sección «Integración real en el Hero» |
| Medidas en bruto | `evidence/qa-measures.json`, `evidence/metrics.json` |

## Corregido durante el QA

1. CLS 0,058 en escritorio por los iconos de fuente de la línea «First step» → SVG en línea.
2. El disco quedaba desalineado del recorte (doble anillo) → `top: 16,3 %` exacto del lienzo.
3. «Account Information» se cortaba con puntos suspensivos → columna de etiquetas a 13 u.
4. «Pattern by month» quedaba cortado por el hombro de la persona → se quita la nota.
5. En compacto el carril, la etiqueta y el título no cambiaban (especificidad del `@container`) → corregido.
6. El botón de pausa tapaba la tarjeta del plan en móvil → franja propia debajo.
7. Un punto del conector se veía antes de dibujarse (extremo redondo) → aparece con opacidad.
8. La insignia de check salía 0,2 u del borde en compacto → movida dentro.
9. En tablet la ilustración ocupaba 680 px → tope de 580 px.

## Pendiente o no verificado

- Dispositivos reales (iPhone SE con barras de Safari, Android de gama media), Safari y Firefox.
- Lector de pantalla real.
- Producción y datos de campo (CrUX).
- Combinación con el header compacto del PR #3 y el hero móvil de la portada (otras ramas).
- La UI de revisión (`ui-qa`) y la auditoría de accesibilidad automática no se pasaron: solo a petición.

## Los otros 8 servicios (19-dic-2026)

Sobre `dist` servido en local, Chromium (Playwright), estado final (`data-state="static"`) y la secuencia
en tiempo real en dos páginas (1,2 / 3 / 5,2 / 8,5 s). Capturas en `evidence/services/`.

- 320, 375, 390, 400, 430, 768, 1024, 1280, 1440, 1920 y 2560 px: ninguna capa fuera del viewport, sin
  scroll horizontal y ningún texto truncado (títulos, filas, pasos, tarjetas) en las 8 páginas.
- Laboratorio (CPU ×4, ~9,6 Mbps, 60 ms; 3 corridas):
  - Fraud Alert (persona): LCP 588–632 ms (390) y 672–824 ms (1440); CLS ≤ 0,0031.
  - Debt Negotiation (foto redonda), tras adelantar la foto: LCP 568–668 ms (390) y 1080–1256 ms (1440), con la foto como LCP en escritorio; CLS ≤ 0,0023.
- `artwork.css` pasa de ~19 a 20,8 KB sin comprimir (un solo archivo para los 9 servicios).

No verificado: dispositivos reales, Safari y Firefox, lector de pantalla y producción.
