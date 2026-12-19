# 06 — Accesibilidad (WCAG 2.2 AA)

## Automático

axe-core 4 (`wcag2a`, `wcag2aa`, `wcag21aa`, `wcag22aa`, `best-practice`) limitado al hero, en 320×568, 390×844,
768×1024, 844×390 y 1440×900 (`tests/axe-hero.mjs`): **0 infracciones**. Quedan como «incompletos» 2 nodos de
contraste en móvil (el texto con degradado, que axe no puede medir; calculado a mano abajo) y 13 en escritorio (texto
sobre video, igual que antes del cambio).

## Contraste sobre blanco (calculado)

| Elemento | Color | Contraste | Requisito |
|---|---|---|---|
| H1 | `#0B1720` | 18,1:1 | 3:1 (grande) |
| «clearer financial strategy.» | degradado `#0B7DA6 → #647A1A` | 4,7:1 → 4,8:1 | 3:1 (grande); cumple incluso 4,5:1 |
| Eyebrow y CTA secundario | `#1D766E` | 5,4:1 | 4,5:1 |
| Párrafo y etiquetas de prueba | `#4B5B62` | 7,1:1 | 4,5:1 |
| Microcopy | `#5F6E75` | 5,3:1 | 4,5:1 |
| CTA principal | `#0B1720` sobre el degradado de marca | ≥ 7,5:1 | 4,5:1 |
| Icono pausa/play | blanco sobre disco tinta al 62 % (sobre el fotograma más claro ≈ gris 104) | ≈ 5:1 | 3:1 (no texto) |

El degradado de marca original sobre blanco da 2,3–2,4:1: por eso se oscureció solo para texto sobre fondo claro.

## Teclado, foco y lectores

- Orden de tabulación sin cambios: header → botón del video → CTA principal → CTA secundario → insignia de Google.
- Foco visible: botón del video con anillo blanco y halo tinta (captura `after/state-390-toggle-focus.jpg`); CTA con
  contorno teal de 2 px; resto, el foco global del sitio.
- Botón del video: `<button>` con `aria-label` que cambia («Pause the office video» / «Play the office video») y el
  icono `aria-hidden`. El video es decorativo (`aria-hidden`, `tabindex="-1"`): no tiene voz, texto ni información
  que no esté en el contenido, así que no necesita transcripción ni descripción alternativa.
- Áreas táctiles: botón del video 44×44, CTA principal 52 px de alto, CTA secundario 44 px.
- `prefers-reduced-motion`: el video no arranca (póster y «Play»); la entrada del texto ya la desactiva `motion.js`.
- Un solo H1 en la página en todos los anchos (comprobado en la matriz).
- Texto ampliable: tamaños en px con `clamp`, sin `vh` en tipografía; el diseño aguanta el zoom del navegador porque
  la altura la marca el contenido.

## No verificado

- **Lector de pantalla real** (VoiceOver iOS, TalkBack): no se probó.
- **Modo de alto contraste de Windows** (`forced-colors`): no se probó.
- ui-qa y la auditoría de accesslint del proyecto no se pasaron (solo se piden por su nombre).
