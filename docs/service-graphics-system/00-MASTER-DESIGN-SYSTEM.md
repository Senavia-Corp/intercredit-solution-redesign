# INTERCREDIT — ANIMATED FINANCIAL EXPERIENCES

Sistema de composiciones gráficas animadas para los heroes de servicio de www.intercreditsolution.com.
**Estado:** fase 01 (Credit Repair & Consulting) aprobada el 19-dic-2026 y extendida ese mismo día a los 9 servicios (ver 11).

## Qué es

Una ilustración por servicio, hecha de capas reales de HTML (no un vídeo ni una imagen plana):
paneles de interfaz ilustrativa, tarjetas flotantes, una persona recortada sobre un disco de color,
formas ambientales y detalles en primer plano. Fondo transparente: la pieza flota sobre el fondo del hero.
Cada servicio se define con **datos** (un objeto de configuración), no con código nuevo.

## Dónde vive

| Pieza | Ruta |
|---|---|
| Componentes y configuración por servicio | `scripts/service-artwork.mjs` |
| Integración en la plantilla de servicios | `scripts/build-pages.mjs` (`hero()` con `artwork` y `meta`; `servicePage()`) |
| Estilos, capas y secuencia de movimiento | `dist/assets/artwork.css` (fuente, como `motion.css`) |
| Comportamiento (pausa, fuera de pantalla, ambiente) | `dist/assets/artwork.js` (fuente, ~60 líneas) |
| Fotografía recortada | `dist/assets/artwork/credit-repair-person-{400,640}.webp` |
| Página de revisión (no se despliega) | `docs/service-graphics-system/preview/index.html` (`node scripts/build-artwork-preview.mjs`) |
| Fuentes editables | `docs/service-graphics-system/source/` (máster PNG del recorte y el script que lo genera) |
| Evidencias | `docs/service-graphics-system/evidence/` |

## Principios

1. **Proceso, no resultado.** Se ilustra la revisión y la orientación: factores, informe, plan. Nunca un
   puntaje, un aumento, una aprobación, una eliminación ni una cantidad (CROA / FTC). El panel lleva la
   etiqueta «Sample review» y no se presenta como un portal que el cliente pueda usar.
2. **Capas con profundidad, no tarjetas sueltas.** Cinco capas con orden de apilado fijo (ver 05).
3. **Marca, sin colores ajenos.** Cyan `#20B4E5`, verde `#9EB342`, teal `#1D766E`/`#2D8F85`, ink `#0B1720`,
   superficies blancas y gris claro. Nada de neón ni glassmorphism.
4. **El estado final es la base.** El CSS describe la composición terminada; la animación solo la
   «construye». Sin JS, con *reduced motion* o en pausa, se ve la pieza completa.
5. **Ligero.** CSS + JS mínimo + una WebP. Sin librerías. Solo `transform` y `opacity`.
6. **Personas honestas.** Una cara de stock nunca se presenta como cliente, equipo o testimonio.

## Índice

| Doc | Contenido |
|---|---|
| 01 | Análisis de las referencias |
| 02 | Tres conceptos y la comparación |
| 03 | Dirección de arte de Credit Repair |
| 04 | Selección de fotografía y licencias |
| 05 | Composición estática (capas, medidas, paleta) |
| 06 | Storyboard de movimiento |
| 07 | Arquitectura técnica y componentes |
| 08 | Estrategia responsive |
| 09 | Rendimiento y accesibilidad |
| 10 | Informe final de QA |
| 11 | Plan de expansión a los demás servicios |

## Gate de aprobación

La expansión a los otros 8 servicios **queda detenida** hasta la aprobación creativa explícita de
SENAVIA CORP. Nada de esto está publicado: vive en una rama sin merge ni deploy.
