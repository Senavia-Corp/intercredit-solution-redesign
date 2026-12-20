# Auditoría previa — /services/credit-repair/ (base: feat/booking-propio)

## Lo que funciona y se conserva
- Hero con ilustración por capas (fase 01 de gráficos, aprobada): referencia visual del sistema.
- Reserva propia (widget split del motor) con respaldo telefónico; una sola instancia por página.
- Header/footer, NAP, barra móvil fija, `motion.js` (revelado por scroll), Google badge.

## Hallazgos
| # | Hallazgo | Severidad |
|---|---|---|
| 1 | Foto del cierre muestra "765 EXCELLENT" y "$193,450"; foto de la sección de etapas muestra un formulario "Credit Score" con calculadora. Sugieren resultados de puntaje (riesgo CROA/FTC y de marca). | Alta |
| 2 | Secciones genéricas compartidas con los 10 servicios (tarjetas repetidas): poco específicas para SEO/AEO. | Media |
| 3 | La reserva aparece justo después del alcance, antes de explicar el proceso. | Media |
| 4 | Sin `canonical`, Open Graph, Twitter card ni datos estructurados en la página de servicio. | Media |
| 5 | `title` "Credit Repair & Consulting — InterCredit Solution": sin intención local. | Baja |
| 6 | axe: `nested-interactive` (botón de pausa dentro de `role="img"` en el hero). | Media |
| 7 | axe: contraste de números decorativos 01/02/03; `label-content-name-mismatch` del Google badge; `region` en la barra móvil. | Baja |
| 8 | Sin FAQ propia del servicio (solo enlace a /faq/). | Media |

## Medidas de partida (laboratorio local, no datos de campo)
- 390 px (CPU 4×): LCP 440 ms, CLS 0,0003, 369 KB transferidos.
- 1440 px: LCP 196 ms, CLS 0,0014.
- Alto de página: 7 242 px (1440) / 11 160 px (390).
