# 13 · Storyboard de movimiento

Principios heredados del sistema de servicios: el estado final es el CSS base; solo `transform` y `opacity`; una sola
pasada; fuera de pantalla se congela; botón de pausa (WCAG 2.2.2); `prefers-reduced-motion` = estado final sin
animación; sin JS = estado final.

## Hero — «Your Personalized Strategy» (8,2 s, una vez)

| t (ms) | Estado | Elemento | Movimiento |
|---|---|---|---|
| 0 | 1. Aparece el panel | glows de ambiente | fade 1,6 s |
| 0 | | panel principal | `panel` (sube y escala 0,96→1) 950 ms |
| 900 | 2. Áreas de revisión | bloque de pasos: nodos Your goals → Review → Options → Next step | `pop` escalonado 260 ms; línea `draw-x` 1,3 s |
| 1000 | | tarjeta «Credit Review» | `slide-right` 850 ms; ítems `rise-sm` cada 160 ms |
| 1500–1700 | | esqueletos «Your Goals» y «Questions to Ask» | `fade` + líneas `grow` |
| 3400 | 3. Se conectan | conector curvo | `draw` 1 s, nodos `pop` |
| 4000 | 4. Aparece la persona | disco cian | `disc` 800 ms; recorte de Jessica `rise-photo` 900 ms |
| 5000 | 5. Siguiente paso | tarjeta «Your Next Step» | `rise` 850 ms; ítems cada 160 ms; ③ «Know your options» |
| 6300 | | insignia ✓ | `pop` |
| 6500–6800 | 6. Estable | anillo, ala, puntos | fades |
| 8200 | | ambiente | tarjeta de acento flota 6,5 s alterno; anillo respira; glow — solo mientras está en pantalla |

Móvil (compacto): sin tarjeta lateral, sin anillo/ala/puntos; mismo orden.
LCP: el H1 (texto) es el LCP esperado; el recorte entra a los 4 s pero es transparente e irregular (como Credit Repair).
Verificar en la implementación con el método de NOTAS.

## Proceso — ProcessStatePanel

| Disparador | Qué pasa | Duración |
|---|---|---|
| El paso N cruza el 45 % del viewport (escritorio) | Pestaña activa: la barra blanca se desliza | 450 ms |
| | Nodo del paso: borde → degradado + halo | 300 ms |
| | Estado anterior: `opacity` 1→0 | 300 ms |
| | Estado nuevo: filas/chips suben 10 px y aparecen, cada 90 ms | 500 ms c/u |
| | Pistas: `scaleX` 0→1 | 700 ms (desde 350 ms) |
| Clic o ←/→ en las pestañas | Igual, sin mover el scroll | — |
| Móvil | Sin cambios de estado: cada mini-panel está en su estado final | — |

Sin scroll hijacking: la página se desplaza normal; el panel es `position: sticky`.

## Línea de ruta

Un solo dibujo (`stroke-dashoffset` 1→0, 1,2 s) la primera vez que cada tramo entra en pantalla: hero → proceso →
tarjeta de consulta. Sin JS: dibujada.

## Microinteracciones

| Elemento | Hover / focus |
|---|---|
| Fila de Starting point | Filo izquierdo degradado `scaleY` 0→1 (350 ms); número gris → teal |
| Enlaces de texto | Flecha se separa 4 px; color teal → verde oscuro |
| Botón primario | El del sitio (sin cambios) |
| Fachadas de vídeo | Botón de play `scale(1.06)` |
| FAQ | Chevrón 90°; sombra interior teal al abrir (existente) |
| Foco | Anillo cian 2 px, offset 2 (visible en fondos oscuros y claros) |

## Lo que no se anima

Texto del H1 y del lead (aparecen de inmediato), tabla de duraciones, avisos legales, widget de reserva, evidencias
(solo `data-reveal` del sitio, opcional).
