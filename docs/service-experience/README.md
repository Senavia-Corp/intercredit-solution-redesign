# Master Service Template — InterCredit Solution

Estado: **MASTER SERVICE TEMPLATE — READY FOR CREATIVE APPROVAL** (solo piloto `/services/credit-repair/`).
Kit de origen: `docs/service-design-kit/` (00–08). Este directorio documenta lo construido.

| Documento | Contenido |
|---|---|
| `audit.md` | Auditoría del estado anterior (página, componentes, animaciones, reservas). |
| `decisions.md` | Registro de decisiones: propuesta del kit vs. solución elegida, evidencia y motivo. |
| `qa.md` | Reporte de pruebas PASS / FAIL / NOT TESTED. |
| `rollout.md` | Plan para extender la plantilla a los otros 10 servicios. |
| `process-microvideos.md` | Microvideos de «How we work»: componentes y escenas por servicio. |
| `covers.md` | Portadas de «Related services»: capas y fotos por servicio. |

## Arquitectura (sin CMS externo)

El sitio es estático: el "CMS" es un módulo de contenido por servicio, validado en el build.

```
scripts/service-template/
  index.mjs              registro slug → contenido; serviceContent() valida
  schema.mjs             validateServiceContent(): longitudes SEO, número de ítems,
                         enlaces relacionados, FAQ sin duplicados y filtro de promesas (CROA/FTC)
  sections.mjs           componentes + renderMasterService() (head, JSON-LD y body)
  artwork.mjs            ilustración A2 por servicio + escenas A3 del proceso
  content/credit-repair.mjs   contenido del piloto (editorialStatus: 'review')
dist/assets/service-template.css   estilos solo de las páginas opt-in (fuente, no generado)
dist/assets/service-template.js    disparo de animaciones por visibilidad (fuente)
dist/assets/og/credit-repair.jpg   imagen Open Graph 1200×630
```

`scripts/build-pages.mjs → servicePage()` usa la plantilla nueva **solo** si el contenido del
servicio tiene `designVariant: 'master-v1'`. Los demás servicios siguen con la plantilla anterior,
sin cambios en su HTML.

**Volver atrás:** poner `designVariant: 'legacy'` en `content/credit-repair.mjs` y `npm run build`.

## Componentes (orden de la página)

1. `serviceHero` — el hero aprobado, intacto en diseño; la etiqueta accesible pasa al escenario
   (`stageRole`) para que el botón de pausa no quede dentro de `role="img"`.
2. `situationScope` — "Make sense of your credit report" + ilustración A2 *Report Review* +
   alcance numerado (4) + panel "What to know before you start" con fuente CFPB.
3. `processTimeline` — 3 pasos (Review, Strategy, Guidance) con escenas A3 animadas una vez.
4. `consultation` — expectativas + la **única** tarjeta de reservas (`#book-consultation`).
5. `education` — segmento de Despierta América (Univision) con título original en español.
6. `journey` — dónde encaja el servicio en las 5 etapas (Understand → Grow).
7. `faq` — 6 preguntas del servicio + `FAQPage`.
8. `related` — 3 servicios con mini-ilustración derivada de su propia configuración.
9. `finalCta` — cierre con foto de oficina auténtica (sin imágenes de puntajes).

## Gráficos y animación

- **A1 Hero**: existente (sistema por capas de `service-artwork.mjs`), sin cambios visuales.
- **A2 Report Review**: mismo motor y lenguaje; panel + 2 tarjetas; sin persona; sin bucle ambiental
  (`loop:false`) y sin botón de pausa (dura < 5 s, WCAG 2.2.2 no lo exige).
- **A3 escenas de proceso**: HTML/CSS, se reproducen una vez al entrar al 25 % en pantalla.
- `prefers-reduced-motion: reduce` → todo se muestra en su estado final.

## Fotos de etapas («Where this service fits»)

Banco del proyecto, solo origen conocido (ninguna de las 9 «stock» sin procedencia). Ilustrativas: nadie se
presenta como cliente ni equipo. 4:3, WebP 440 y 720 px en `dist/assets/stages/`.

| Etapa | Archivo | Origen |
|---|---|---|
| 01 Understand | `dist/assets/journey-understand.jpg` | Stock aportado por Sebastian (portada) |
| 02 Correct | `dist/assets/journey-correct.jpg` | Stock aportado por Sebastian (portada) |
| 03 Resolve | `dist/assets/journey-resolve.jpg` | Stock aportado por Sebastian (portada) |
| 04 Protect | `sin-personas/contrato-tarjeta-platino.jpg` | Pexels |
| 05 Grow | `sin-personas/documentos-y-tarjeta-verde-sobre-madera.jpg` | Pexels |

21-dic: sin fotos de IA en esta sección (pedido de Sebastian). 21-dic (2): Sebastian prefirió para 01–03 las fotos de stock de la sección de etapas de la portada. Archivos con sufijo `-r3` para que ninguna caché sirva el
juego anterior. Sección rediseñada con línea de recorrido animada y números grandes (ver `decisions.md`).
