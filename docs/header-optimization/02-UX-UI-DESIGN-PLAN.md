# 02 · Plan de diseño

## Alternativa elegida: C (logo integrado a la izquierda, navegación horizontal)

| Alternativa | Veredicto |
|---|---|
| A. Insignia centrada más compacta | Sigue colgando sobre el hero (mín. ~30 px) y obliga a partir el menú en dos. Descartada. |
| B. Logo centrado dentro de la barra | Sin solape, pero mantiene el menú partido y los huecos fijos; el logo apilado queda pequeño. |
| **C. Logo integrado a la izquierda, menú centrado, teléfono + CTA a la derecha** | Sin solape, el mismo orden que en móvil (logo a la izquierda), reparto horizontal limpio, cabe desde 1280 px con holgura. **Elegida.** |

Se conservan el logo oficial (`intercredit-logo.svg`), el gradiente azul `#20B4E5` → verde `#9EB342`, Manrope,
el CTA «Book a Consultation» con el gradiente y todas las rutas.

## Sistema

| Elemento | <640 | 640–1279 | ≥1280 |
|---|---|---|---|
| Barra superior | 28 px, una línea: [reloj] «15, 30 or 60-Min Consultations» │ [pin] «Miami, FL» | 28 px: «15, 30 or 60-Minute Consultations» │ «Miami, FL»; desde 1024 añade [escudo] «Personalized Credit & Financial Guidance» | 30 px: los 3 elementos con la dirección completa (enlace a Google Maps) |
| Header arriba | 56 px: logo 42 px + menú | 56 px: logo + teléfono + CTA + menú | 72 px: logo 60 px + 6 enlaces + teléfono + CTA |
| Header con scroll | se oculta al bajar, vuelve al subir | igual | compacto: 60 px visibles, logo al 80 % |
| Barra inferior | 57 px + safe area, botones 44 px | — | — |

- El teléfono sale de la barra superior (ya está en el header desde 640 px, en la barra inferior y en el menú).
  La dirección queda en la barra superior desde 1280 px, en el pie y en Contact.
- Copy de la barra: se mantiene «15, 30 or 60» (el copy aprobado del sitio dice «or»), no «&».
- Todo movimiento con `transform` (sin reflujo y sin CLS); 220 ms `cubic-bezier(.2,0,0,1)`; nada con
  `prefers-reduced-motion`.
- Umbrales: «scrolled» se enciende a 48 px y se apaga por debajo de 8 px (histéresis). En móvil el header se oculta
  tras 10 px de bajada y vuelve tras 10 px de subida; no se oculta mientras está en su sitio, con el menú abierto,
  con foco dentro del header ni con un campo de texto enfocado (teclado virtual).
- Barra inferior: se aparta con la tarjeta de reservas a la vista (ya existía), con el menú abierto y con un campo
  de texto enfocado. Mientras está apartada es `inert`.
- Anclas: `--ic-header-h` = altura visible tras el scroll (57 px móvil, 61 px escritorio) + 12 px.

## Revisión 19-dic (petición de Sebastian): barra superior con iconos blancos

Cada elemento lleva su icono en blanco sobre un disco tinta (`#0B1720`), 18 px (16 px por debajo de 360), para que
contraste igual sobre el azul y sobre el verde. Los elementos van centrados, con separadores finos y el mismo espacio
a cada lado del separador. La prueba 15 comprueba que todo quede en una línea y centrado (±2 px) en 20 anchos.

## Revisión 19-dic (decisión de Sebastian): vuelve el logo centrado en el círculo

A la clienta le gusta la insignia centrada porque muestra el logo más grande. Se sustituye la alternativa C por la
**A (insignia centrada más compacta)** en escritorio (≥1280); por debajo de 1280 el logo sigue a la izquierda, como
antes del cambio.

- Insignia de 156×124 px (antes 168×148), logo de 116 px de ancho (antes 124). Cuelga 52 px bajo la barra de 72 px
  (antes 63 px bajo una de 85). Con scroll se reduce al 70 % y cuelga 27 px bajo la barra compacta de 60 px (antes 31).
- Rejilla de tres columnas iguales: Services, How It Works y About a la izquierda; Reviews, FAQ y Contact a la
  derecha, en espejo; teléfono (solo icono hasta 1535 px) y CTA al extremo derecho. Dos `nav` («Primary» y
  «Secondary»), como en el sitio original.

## Revisión 19-dic (3): menú simétrico alrededor del logo

Pedido: «arregla el menú» (captura a 1920 px: menú asimétrico, «Contact» encima del teléfono, espacios desiguales).

- Columna izquierda: teléfono pegado al borde izquierdo del contenedor; Services · How It Works · About pegados a la insignia.
- Columna derecha: Reviews · FAQ · Contact pegados a la insignia; «Book a Consultation» pegado al borde derecho.
- Mismo hueco entre enlaces (4 px a 1280–1439, 16 px desde 1440) y 28 px de cada lado entre los enlaces y la insignia.
- Medido a 1920: insignia 882–1038 (centro 960), enlaces terminan en 854 y empiezan en 1066; teléfono empieza en 352 y el CTA termina en 1568 (352 desde el borde). Sin solapes de 1280 a 2560 px.
- Capturas: screenshots/after/14-menu-*.png.

## Revisión 20-dic: menú nuevo (plan aprobado por Sebastian)

Plan completo: https://claude.ai/artifact/W8EZtPndhhhQh7MkLTHGqj

- Izquierda (≥1280): Services ▾ · How It Works · About · Resources ▾ (Reviews, FAQ), repartidos del borde del contenedor al logo.
- Derecha: Contact · teléfono (13 px, tinta) · [EN ▾] · Book a Consultation, repartidos con el mismo hueco (mín. 16 px); el CTA toca el borde.
- Los tres menús se abren con clic, Enter o flecha abajo; ya no con el ratón encima ni al recibir el foco. Solo uno abierto a la vez (evento `site:menu`). Esc cierra y devuelve el foco.
- Desplegables pequeños: 160 ms al abrir (opacidad, 4 px, 98 % → 100 %), 120 ms al cerrar; flecha gira 180°. Sin animación con movimiento reducido.
- Selector de idioma: código hecho y probado, pero solo se genera con `SITE_LANG_SWITCH=1` (cuando exista /es/). Con el interruptor apagado no hay ningún enlace a /es/.
- Móvil: menú lateral a ancho completo (400 px desde 640), entra en 280 ms y sale en 200 ms; Resources es un acordeón; texto de 16 px.
- Pruebas: 18 (nueva la 18, Resources e idioma). Con `SITE_LANG_SWITCH=1` la 13 falla a propósito (enlaces a /es/ aún sin páginas).
- Capturas: screenshots/after/15-*.
