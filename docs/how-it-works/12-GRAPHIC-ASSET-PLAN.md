# 12 · Plan de activos gráficos

Agent 06 (Motion Graphics). Tres piezas con la misma identidad (sistema `service-artwork.mjs`), tres conceptos distintos.

## Pieza 1 · Hero — «Your Personalized Strategy» (hecha en el prototipo)

| Capa | Contenido | Componente | Estado |
|---|---|---|---|
| Ambiente | glow cian + glow verde, anillo, ala, rejilla de puntos | `ambientShape` | reutilizado |
| Panel | «Your Personalized Strategy» · etiqueta **Illustrative** · pasos Your goals → Review → Options → **Next step** (actual) · bloques «Your Goals» y «Questions to Ask» (esqueletos, sin datos) | `mainInterfacePanel` layout `strategy` | config nueva |
| Tarjeta lateral | «Credit Review»: Your reports ✓ · Accounts ✓ · Questions (en curso) | `floatingCard` | config nueva |
| Persona | **Jessica Sotolongo**, recorte de `jessica-sotolongo.jpg` (foto propia de la clienta) | `humanCutout` | recorte nuevo: `docs/how-it-works/prototype/assets/how-it-works-jessica-{400,640}.webp` + máster PNG |
| Tarjeta de acento | «Your Next Step»: Book a consultation ✓ · Talk it through ✓ · ③ Know your options | `floatingCard` accent | config nueva |
| Detalles | conector curvo + insignia ✓ | `connector`, `badge` | reutilizados |

- Geometría: la plantilla `compose()` lado izquierdo y layout `strategy` (probada en Debt Negotiation), con recorte en
  vez de foto redonda.
- Recorte: `cutout-service-person.py` (rembg BiRefNet general-lite), círculo `[680,745,535]`, cabeza sin cortar. Evidencia:
  `evidence/how-it-works-jessica-check.jpg`.
- Nota de color: la blusa fucsia de la foto no es de la paleta. Se acepta (es la persona real); alternativa: otra foto de
  Jessica con ropa neutra si la clienta la tiene (D8).
- Qué **no** muestra: puntajes, flechas de subida, aprobaciones, importes, nombres de burós como si fuera un portal.

## Pieza 2 · Proceso — «Review, Strategy & Guidance» (ProcessStatePanel, hecha en el prototipo)

Componente nuevo, ligero (HTML/CSS + ~40 líneas JS), con el lenguaje visual del sistema (panel blanco, filas con
icono, pistas degradadas, chips teal, etiqueta **Illustrative**):

| Estado | Contenido |
|---|---|
| Review | filas: Your goal ✓ · Context ✓ · Report items ✓ · Questions to answer (en curso) |
| Strategy | flujo 1 Options — 2 Fit — 3 Plan · «Services that may apply»: Credit Repair · Debt Negotiation · Monitoring · U.S. Credit · esqueleto |
| Guidance | filas: Your next step ✓ · What to expect ✓ · Where we support you (→ siguiente) |

En móvil, el mismo componente en modo `single` aparece debajo de cada paso (sin pestañas).

## Pieza 3 · Consulta — «Your Next Step» (tarjeta, hecha en el prototipo)

Tarjeta ink con filo degradado: «Consultation» · 15 / 30 / 60 min · Google Meet · English or Spanish · Mon–Fri 9–5 ET ·
Reschedule from your email · botón. Es un **resumen de datos reales**, no una interfaz falsa: los chips no son pulsables.
El nodo verde arriba a la derecha es el final de la línea de ruta.

## Fotografía usada

| Archivo | Origen | Uso |
|---|---|---|
| `jessica-sotolongo.jpg` | Propia de la clienta | Recorte del hero |
| `team-jessica-sotolongo.jpg` | Propia | Firma en Advisor |
| `univision-feature.jpg` | Propia (set de Despierta América) | Evidencias |
| Miniaturas YouTube `r6fQ2DCBoe8`, `0xNgJalGbg8` | Canal de la clienta | Fachadas de vídeo |

No hay stock en la página. No se compra nada. Banco con licencia: no hace falta para esta página.

## Fondos transparentes

Las tres piezas son HTML por capas sobre el fondo de su sección; el recorte es WebP con alfa.

## Pesos (prototipo)

Recorte 640 = 70 KB, 400 = 29 KB. Sin vídeo de animación. `artwork.css` ya está en caché si el visitante vio un servicio.
