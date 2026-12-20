# 00 · Plan estratégico maestro — How It Works

**Estado: HOW IT WORKS — READY FOR STRATEGIC AND CREATIVE APPROVAL** (20-dic-2026)

## Resumen

Hoy «How It Works» lleva a un ancla de la portada (`/#personalized-strategy`): un vídeo en español, tres palabras
(Review · Strategy · Guidance) y ninguna respuesta a lo que pregunta quien está a punto de reservar: qué pasa en la
consulta, cuánto dura, qué hay que tener, qué viene después y qué no se promete. La propuesta es una página propia,
`/how-it-works/`, cuya única conversión es **Book a Consultation**, construida con el Concepto A «Your Financial
Journey»: dónde está → qué opciones hay → cuál es el siguiente paso.

- **9 secciones:** Hero · Find your starting point · Process · Meet the founder · What to expect · Evidence · FAQ ·
  Booking · Closing.
- **Gráficos:** se reutiliza el sistema de ilustraciones por capas de los servicios; nuevo panel «Your Personalized
  Strategy» con Jessica real (no stock) y un panel de proceso que evoluciona con el scroll.
- **Reserva:** el widget propio del motor (mismos campos y 2 casillas literales), un solo widget por página.
- **Cumplimiento primero:** nada de «free», garantías, años o resultados sin confirmar; frase de derechos antes del
  widget; la elección del visitante no va a GA4.
- **D1 decidido (20-dic):** la consulta es gratis; falta que el abogado confirme la redacción.
- **Bloqueantes:** texto del abogado para D1, D7 (contrato y cancelación, texto del abogado) y el PR #2 en
  producción.

## Índice

| Doc | Contenido |
|---|---|
| 01 | Auditoría de la experiencia actual |
| 02 | Investigación UX y personas |
| 03 | Customer journey |
| 04 | Embudo e hipótesis CRO (7/30/60/90 días) |
| 05 | Arquitectura de información |
| 06 | Tres conceptos y evaluación |
| 07 | Dirección de arte |
| 08 / 09 | Wireframes escritorio / móvil |
| 10 | Copy final en inglés (con marcadores de aprobación) |
| 11 | Plan de localización al español |
| 12 | Plan de piezas gráficas |
| 13 | Storyboard de movimiento |
| 14 | Integración de la reserva |
| 15 | SEO / AEO / GEO |
| 16 | Medición GA4 / GTM |
| 17 | Revisión de privacidad y cumplimiento (independiente) |
| 18 | Arquitectura técnica |
| 19 | Backlog de implementación (HIW-001…024) |
| 20 | Criterios de calidad y aceptación |
| 21 | Paquete de aprobación y decisiones |
| prototype/ | Prototipo visual aislado, noindex (`node docs/how-it-works/prototype/build-prototype.mjs`) |
| evidence/ | Capturas del prototipo a 1440 y 390 px |

## Equipo (papeles del brief)

| Agente | Papel | Dónde |
|---|---|---|
| 01 | UX Researcher | 01, 02, 03 |
| 02 | Conversion Strategist | 04, 05 |
| 03 | Creative Director | 06, 07 |
| 04 | UX/UI Designer | 08, 09, prototipo |
| 05 | Copywriter | 10, 11 |
| 06 | Motion & Graphic Designer | 12, 13 |
| 07 | SEO/AEO/GEO Specialist | 15 (con investigación de un subagente: mapa de palabras, PAA, benchmark) |
| 08 | Analytics Engineer | 16 |
| 09 | Privacy & Compliance Reviewer | 17 (subagente independiente) |

## Qué se verificó y qué no

**Verificado:** código actual del sitio (rama de preview con PR #2–#7), rutas, navegación, sistema de ilustraciones,
analítica y widget; el prototipo se genera desde el `dist` real y no hace peticiones salvo Google Fonts.

**No verificado:** dispositivos reales, lector de pantalla, miniaturas de YouTube (bloqueadas aquí), volúmenes de
búsqueda exactos (estimados), datos de GA4 (la analítica aún no está publicada) y producción.

## Protecciones respetadas

Sin cambios en rutas públicas, navegación, contenido legal, casillas ni activos existentes; sin publicar ni hacer
commit; prototipo sin conexión a sistemas reales; sin stock de pago; sin reseñas ni credenciales inventadas.
