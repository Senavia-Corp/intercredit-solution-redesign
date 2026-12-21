# Registro de decisiones

Formato: propuesta del kit → decisión → evidencia / motivo.

## Concepto de página
Se compararon dos esquemas:
- **A. "Booking-first"** (reserva en el 2.º bloque, como pide parte del kit): más corto, pero repite el
  CTA del hero y pide la cita antes de explicar qué pasa en ella.
- **B. "Editorial journey"** (elegido): situación → alcance y límites → proceso → consulta con reserva →
  autoridad → etapa → FAQ → relacionados → cierre. El hero y la barra móvil ya llevan a
  `#book-consultation`, así que la reserva sigue a un toque; la sección de consulta llega con el
  usuario informado (mejor calidad de lead y menos sorpresas, coherente con CROA).

## Decisiones
| # | Kit | Decisión | Motivo |
|---|---|---|---|
| D1 | Bloques 03 "situación" y 04 "alcance" separados | Un solo bloque editorial con ilustración A2 | Evita dos secciones seguidas con el mismo mensaje; la ilustración explica el "qué revisamos". |
| D2 | Franja de confianza (trust strip) bajo el hero | Eliminada | El hero ya tiene Google badge y meta; repetirla empuja el contenido y no aporta datos nuevos. No hay cifras verificadas para añadir. |
| D3 | Reserva temprana | Una sola reserva en "Start with a conversation", tras el proceso | Ver concepto B. Una sola instancia (regla del kit y del widget). |
| D4 | Fotos de stock en cierre y etapas | Foto de oficina auténtica (banco, `photo-1638`) en el cierre; etapas sin foto | Las fotos anteriores mostraban puntajes y montos. |
| D5 | Etapas con foto + lista | Navegador de 5 etapas con la actual marcada (`aria-current`) | Explica dónde encaja el servicio sin imagen; horizontal ≥1280 px, vertical por debajo. |
| D6 | FAQ general | 6 FAQ del servicio + `FAQPage` (respuestas directas y citables) | AEO/GEO; las respuestas dicen explícitamente lo que no se puede prometer. |
| D7 | — | `Service` + `BreadcrumbList` + `canonical` + OG/Twitter + imagen OG propia | No existía. NAP idéntico al footer. El `canonical` usa el mismo formato que el PR #7 para no duplicarse al fusionar. |
| D8 | Acentos con el degradado de marca | Degradado más oscuro (#1D766E → #3E7F2C) sobre fondo claro | El degradado de marca no pasa 4,5:1 en texto sobre crema. |
| D9 | Ilustración secundaria con persona | A2 sin persona | Reutilizar recortes de otros servicios rompe la identidad por servicio y una cara de stock no debe parecer cliente. |
| D10 | Animación ambiental continua | A2/A3 finitas (< 5 s), sin bucle ni pausa | Menos distracción y CPU; WCAG 2.2.2 solo exige pausa para movimiento > 5 s. |
| D11 | Mini-tarjetas de relacionados con iconos | Mini-arte derivado de la config del hero de cada servicio | Coherencia visual sin crear 10 piezas nuevas. |
| D12 | Copy del kit (04) | Revisado y validado por `schema.mjs` (filtro de promesas) | Se quitaron formulaciones tipo "fix/boost"; se añadió el panel de límites con fuente CFPB. |
| D13 | CMS headless | Módulos de contenido + validador en build + `designVariant` opt-in | El sitio no tiene CMS; esto da la misma disciplina (campos, límites, estados) sin infraestructura nueva. |
| D14 | Corrección a11y del hero en todos los servicios | Solo en el piloto (`stageRole`) | No tocar páginas fuera del alcance; se extiende con el rollout. |
| D15 | «Where this service fits» rediseñada (21-dic, aprobada por Sebastian) | Línea de recorrido con nodos 01–05: sólida hasta la etapa del servicio y punteada después; números grandes por `attr(data-n)`; se dibuja una vez al entrar (<3 s, sin bucle, estado final con movimiento reducido). Móvil y tablet: riel vertical a la izquierda. | Pidió más elementos gráficos y fotos reales, sin IA. |
