# 06 — Storyboard de movimiento

Secuencia de **8,2 s**, una sola vez. Solo `transform` y `opacity`. Curva base `cubic-bezier(.22,1,.36,1)`;
los «pop» usan un leve rebote `cubic-bezier(.34,1.56,.64,1)`.

| Escena | Tiempo | Qué pasa | Familia (`data-motion`) |
|---|---|---|---|
| 01 Foundation | 0,0–1,0 s | Las luces aparecen (1,6 s). El panel sube 2,2 u, escala .965→1 y aparece (950 ms) | `fade-slow`, `panel` |
| 02 Information | 0,9–2,4 s | Bloque Credit Factors; Credit Report Review entra desde la izquierda (1,0 s); filas una a una (cada 140 ms); Payment History y Report Summary (1,5 / 1,7 s) | `fade`, `slide-right`, `rise-sm`, `grow` |
| 03 Analysis | 2,5–4,4 s | Las pistas de revisión se llenan (2,5 / 2,75 / 3,0 / 3,25 s, 760 ms) y aparece su check; los 12 meses se marcan (cada 70 ms); el conector se dibuja de los factores al plan (3,4 s, 1 s) | `fill`, `pop`, `draw` |
| 04 Human | 4,0–5,0 s | El disco crece desde .55 (800 ms) y la persona sube 2,4 u (160 ms después) | `disc`, `rise-photo` |
| 05 Action plan | 5,0–6,4 s | Personalized Action Plan sube (850 ms); sus pasos aparecen cada 160 ms | `rise`, `rise-sm` |
| 06 Final | 6,3–8,2 s | Insignia de check, anillo, ala y puntos se asientan. Composición final fija | `pop`, `fade-ring`, `fade` |

Fotogramas: `evidence/sequence/desktop-storyboard.jpg` y `mobile-storyboard.jpg`
(0,4 · 1,5 · 3,0 · 4,5 · 5,6 · 8,0 s).

## Ambiente (después de 8,2 s)

Solo tres elementos, con periodos distintos para que nunca vayan al compás:

| Elemento | Movimiento | Periodo |
|---|---|---|
| Personalized Action Plan | flota 0,45 u arriba y abajo | 6,5 s, ida y vuelta |
| Anillo | respira, escala 1 → 1,035 | 8 s |
| Luz cyan | baja al 78 % de opacidad | 9 s, empieza a 1,5 s |

La entrada **no se repite** sola. Fuera de pantalla todo se detiene (`IntersectionObserver`).

## Pausa (WCAG 2.2.2)

Botón redondo de 30 px (zona táctil de 44 px) abajo a la derecha: «Pause animation» / «Play animation»,
con `aria-pressed`. Pausa = salta a la composición final y para el ambiente. Play = repite la secuencia.
Con `prefers-reduced-motion: reduce` no hay animación y el botón no se muestra.
