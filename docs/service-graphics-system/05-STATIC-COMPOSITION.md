# 05 — Composición estática

Artboard ancho **64 × 52 u** (1 u = 1/64 del ancho del escenario; 10 px a 640 px).
Artboard compacto **40 × 42 u** (escenario < 480 px). Coordenadas: `x, y, ancho` en u.

## Capas (de atrás adelante)

| Capa | Elemento | Ancho (x, y, w) | Compacto | z |
|---|---|---|---|---|
| 01 Ambient | Luz cyan | 20, -6, 48×46 | 2, -4, 38×34 | 0 |
| 01 Ambient | Luz verde | -8, 22, 36×32 | -8, 18, 30×28 | 0 |
| 01 Ambient | Anillo con degradado | 30, 1, 36 | oculto | 1 |
| 01 Ambient | Ala (logo) | 2, 2, 7 | oculto | 0 |
| 01 Ambient | Malla de puntos | 54, -1, 9×4 | oculto | 0 |
| 02 Main | Panel «Credit Profile Overview» | 11, 4, 51×37 | 1, 1, 38×23 (sin carril) | 2 |
| 03 Floating | Credit Report Review | 0, 8, 17 | oculto | 4 |
| 04 Human | Disco + persona | -1,5, 24,2, 21,5 | 0, 22, 16 | 5 |
| 03 Floating | Personalized Action Plan | 36, 33, 27 | 14,5, 25,5, 25,5 | 6 |
| 05 Foreground | Conector panel → plan | 59,5, 19, 4×15 | oculto | 3 |
| 05 Foreground | Insignia de check | 60,6, 31,4, 3,2 | 36,4, 24,2, 2,8 | 7 |

Dentro del panel: carril 5,4 u (marca + 4 iconos), cabecera con título y etiqueta «Sample review»,
rejilla `factors factors / history summary`. En compacto solo queda Credit Factors con 3 filas.

## Reglas de acabado

- **Sombras:** panel `0 1.8em 4.2em -1em rgba(2,10,16,.5)` + `0 .35em .9em -.1em rgba(2,10,16,.22)`;
  tarjetas un 30 % más cortas. Sin negro puro; profundidad sin halo duro.
- **Bordes:** ninguno visible; un *inset* de 1 px blanco al 70 % en el panel separa el gris del fondo oscuro.
- **Superposición:** cada tarjeta pisa al panel por un solo lado y nunca tapa una etiqueta.
  La persona tapa el carril y el borde del bloque inferior izquierdo (zona sin texto).
- **Iconos:** 24 px, trazo 1,75, en cuadrados redondeados de 2,4–2,8 u.
- **Texto:** máximo 3 líneas por tarjeta; ninguna cifra.

## Evidencias

`evidence/after/after-*.jpg` (estado final en los 11 anchos), `evidence/backgrounds/` y el selector de
fondos de la página de revisión.
