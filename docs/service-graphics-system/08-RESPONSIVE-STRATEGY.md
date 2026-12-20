# 08 — Estrategia responsive

La ilustración responde a **su propio ancho** (container queries), no al de la ventana.

| Rango de ventana | Hero | Escenario | Composición |
|---|---|---|---|
| ≥ 1280 px | Dos columnas 45 / 55 | 647 px (tope 680) | Ancha completa |
| 1024–1279 px | Dos columnas 45 / 55 | ~506 px | Ancha completa, más pequeña |
| 768–1023 px | Una columna; la ilustración debajo del texto | tope 580 px, centrada | Ancha completa |
| < 768 px | Una columna | ancho útil (288–398 px) | **Compacta** (escenario < 480 px) |

## Composición compacta (móvil)

No es la ancha reducida: es otra composición de 40 × 42 u.

- Panel compacto sin carril lateral, con título, etiqueta y 3 factores.
- Fuera: Credit Report Review, Payment History, Report Summary, 4.º factor, anillo, ala, puntos y conector.
- Persona más pequeña (16 u) abajo a la izquierda; Action Plan a su lado.
- El botón de pausa tiene su propia franja debajo, para no tapar tarjetas.
- Misma secuencia (las piezas ocultas simplemente no están).

Tamaños de texto resultantes (el más pequeño, la etiqueta «Sample review»): 6,5 px a 320 px; filas y
listas 8–9 px a 320–430 px. Es texto ilustrativo (la figura va como imagen con descripción); la
información de la página está en el HTML de la columna izquierda.

## CTA y primer pantallazo

En móvil la ilustración va **después** de los botones, Google Reviews y la línea «First step»: los CTA
no bajan (el botón «Book a consultation» termina a 531 px en 390 px de ancho; antes, 540 px).
El hero crece 150–180 px en móvil porque la tarjeta «At a glance» (≈ 230 px) se sustituye por la
ilustración (≈ 400 px). En escritorio crece 149 px (537 → 686) y los CTA bajan 74 px; siguen en la
primera pantalla con holgura.

## Encaje con el header nuevo (PR #3)

No se toca el header. La sección no usa `--ic-header-h`; si el PR #3 reduce la altura del header, el hero
solo sube. Pendiente de mirar una vez fusionados ambos.
