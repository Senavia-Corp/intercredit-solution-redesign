# Master Service Template — UX, UI y CRO

## Diagnóstico visual
Capturas del usuario: el nuevo Hero de Credit Repair ya presenta un dashboard ilustrativo, tarjetas flotantes, fotografía recortada y fondo navy. El resto de la página alterna fondo claro, formulario, video oscuro, tres tarjetas de proceso, journey, FAQ, relacionados y CTA oscuro. La Home tiene mayor contraste editorial, fotografía y videos reales, gradientes y elementos de autoridad. Preservar esa identidad y eliminar sensación de tarjetas repetidas; comprobar en navegador (las capturas de página completa no representan resolución nativa ni mediciones exactas).

## Principios de arte
- Navy/ink como lienzo cinematográfico, cyan/teal/verde como acento; blanco cálido y blanco para lectura. Extraer valores de CSS reales. No inventar nueva marca.
- Escala: contenedor alineado a Home (evaluar 1200–1360 px), grid 12 columnas escritorio, 6 tablet, 4 móvil; gutters fluidos de 16–32 px, ritmo vertical 48–100 px escritorio y 32–56 px en móvil. Orientativo, no reglas rígidas.
- Titulares editoriales, H1 único, H2 específicos, párrafos con longitud de lectura 55–75 caracteres cuando encaje. Acentos gradiente solo con contraste suficiente.
- Profundidad a través de ilustraciones: panel principal, tarjetas pequeñas, persona recortada, sombras ambientales, líneas de conexión y fondo transparente; no construir una UI de producto ficticio como portal real.
- Formas del símbolo corporativo como textura ampliada al 2–7% de opacidad aproximada. Utilizar formas de marca existentes, no logo repetido. Decoración no comunica información esencial.
- Usar fotografía auténtica para autoridad, stock licenciado solo para ilustración. No usar personas de stock como clientes reales ni empleados.
- Priorizar 3 momentos gráficos destacados y dejar descanso visual. No meter tarjetas dentro de tarjetas ni añadir microetiquetas vacías.

## Arquitectura recomendada (ajustable)
| Orden | Sección | Composición desktop | Mobile | Regla |
|---|---|---|---|---|
| 01 | Service Hero | Conservar Hero actual: copy izquierdo, artwork propio derecha, CTA y confianza | Priorizar titular y CTA, artwork en bloque dedicado sin recorte; probar orden alternativo | Obligatoria |
| 02 | Trust strip | Una línea, indicadores verificables y separadores | 2 columnas o línea breve | Condicional, omitir si repite Hero |
| 03 | Understanding the situation | Copy + composición 5/7 o 6/6, motivos habituales públicos | Copy y artwork, orden natural | Obligatoria; no diagnóstico |
| 04 | What this service covers | Editorial abierto, lista de alcance y una ilustración compartida con 03 si conviene | Una columna, sin texto ilegible | Obligatoria; límites visibles |
| 05 | Review → Strategy → Guidance | Timeline abierta, tres momentos con iconos o mini piezas, conectores | Timeline vertical | Obligatoria si proceso confirmado |
| 06 | Education & authority | Banda navy con video y caption/editorial | Video, contenido, link | Opcional si hay media relevante |
| 07 | Financial journey | Ruta de etapas existente, destaca UNA, pequeña gráfica | Lista vertical con etapa actual explícita | Opcional; no ruta obligatoria |
| 08 | Consultation | 5/7, copy y una instancia de calendario; fondo warm con marca sutil | Copy breve, booking adaptado | Obligatoria; acceso temprano por CTA |
| 09 | FAQ | Encabezado izquierda, acordeones derecha | Acordeones verticales | Si FAQ específica y real |
| 10 | Related services | 2–3 mini artworks estáticos + enlaces relevantes | Stack/grilla 2 si caben | Si existen relaciones editoriales |
| 11 | Final CTA | Contraste navy, foto auténtica y titular propio | Copy, imagen y CTA | Obligatoria, breve |
| 12 | Footer | Global actual | Global | No rediseñar |

### Variante recomendada
Fusionar 03 y 04 si un único bloque editorial comunica situación y alcance mejor. No repetir el mismo texto en Hero, tarjetas y consulta. El sitio actual muestra booking temprano; probar CTA que salta al calendario o lo abre instantáneamente, sin forzar a scroll. Mantener una sola instancia real. No eliminar la ubicación temprana si datos de conversión demuestran que funciona mejor. El template permite desplazar el bloque con una decisión editorial explícita (no duplicarlo).

## Wireframe del piloto
Desktop:
- Hero existente, artwork en columna derecha.
- Bloque 03/04: headline “Make sense of your credit report.”, situación izquierda; ilustración de revisión documental derecha. Sub-bloque inferior de alcance + nota de límites.
- Timeline editorial abierta; tres mini iconos/diagramas consistentes.
- Video educativo real relevante, solo si permitido y contextualizado; fallback a link How It Works.
- Journey: estado Correct solamente si catálogo confirma.
- Booking prominente, un ancla estable (#book-consultation solo si no existe otra); encabezado y expectativas al lado.
- FAQ específicas; servicios relacionados por intención; CTA final.
Mobile:
- Header inteligente actual, hero sin altura forzada, CTA visible pronto; arte adaptado a 320px.
- Situaciones/alcance en flujo de lectura; no horizontales forzadas.
- Timeline vertical, video 16:9 según material, calendario accesible sin doble scroll; barra inferior no tapa controles. Focus no oculto.

## Componentes propuestos (nombres orientativos)
ServicePageLayout, ServiceHero, TrustRail, ServiceScopeEditorial, ServiceArtwork, ProcessTimeline, EducationFeature, JourneyNavigator, ConsultationSection, FaqAccordion, RelatedServiceGrid, ServiceFinalCTA.

## Interaction and conversion
- CTA primario “Book a Consultation”; secundario “Call (786) 220-5838” solo confirmar número central en configuración actual. CTA textual hacia How It Works donde exista ruta publicada.
- No popups de captura inesperados, falsa urgencia ni quiz obligatorio.
- No solicitar información financiera en formularios de captación. Usar flujo nativo existente; no cambiar consentimientos.
- Evitar que reproducción/animación compita con CTA. Estados foco/hover claros, puntuación visual no garantiza resultados.
- Mantener percepción de Figma: alineación óptica, buen encuadre, jerarquía, contraste, variantes de layout, espaciado común y ausencia de elementos decorativos que no aportan.
