# CMS — Arquitectura reutilizable y migration safety

## Principio
Detectar fuente actual (CMS, datos tipados, MD/JSON u otra). Extender schema existente, no reemplazar por un CMS distinto. Separar contenido editorial de layout y motion. Feature flag/opt-in por servicio para probar el piloto sin alterar otros.

## Modelo sugerido
| Campo | Tipo lógico | Requerido | Validación |
|---|---|---|---|
| id/slug/locale | existente | sí | conservar ID/ruta y relaciones |
| title | string | sí | H1 único; servicio real |
| summary | text | sí | 1–2 frases verificables |
| categoryRef | reference | según catálogo | referencia existente |
| heroArtworkKey | enum/reference | sí | manifest de artwork autorizado |
| heroMediaFallback | asset | recomendado | poster transparente/estático |
| trustItems | references | no | evidencias globales, no cifras inventadas |
| situationHeading/body | string/text | sí | intención específica |
| situationItems | array | sí | 2–4 ejemplos públicos, no diagnóstico |
| scopeHeading/intro | string/text | sí | descripción única |
| scopeItems | array {title,body,iconKey} | sí | 3–5, alcance aprobado |
| limitations | rich text/refs | sí cuando corresponda | visible, preservar legal aprobado |
| secondaryArtworkKey | enum/ref | no | fallback editorial si falta |
| processVariant | ref | sí | pasos verificados; textos específicos opcionales |
| mediaFeature | {asset,poster,caption,title,source,transcript} | no | media autorizada; ocultar si no hay |
| journeyStageRef | ref | no | catálogo real; sin asignar arbitrariamente |
| consultationConfigRef | ref | sí | referencia global existente |
| consultationIntro | text | sí | no promesas/precios no confirmados |
| faqRefs | list refs | no | contenido centralizado, deduplicado |
| relatedServiceRefs | list refs | no | 2–3, excluir self y borradores |
| finalCta | {heading,body,assetRef} | sí | CTA y media válidos |
| seo | {title,description,ogAsset,canonicalOverride?} | sí | canonical derivado; override solo revisión |
| designVariant | enum | sí | legacy/master-v1, opt-in |
| editorialStatus | enum | sí | draft/review/approved; no mock en producción |
| claimEvidence | list refs/notes internos | no | no publicar notas internas |

## Modelo de artwork
Manifest tipado (adaptar al stack):
- key, version, aspect ratios, layer assets, alt policy, motion preset, static fallback.
- Cada layer: tipo, posición normalizada, breakpoint overrides, z-order, duración.
- Texto de interfaz ilustrativa en HTML, no embed raster ilegible.
- No HTML arbitrario introducido por editores; evitar XSS.
- Diseño y animación viven en código, CMS selecciona variantes autorizadas. No permitir CSS/JS arbitrarios en CMS.
- Imagen con transparencia, focal point y metadata de licencia.
- Si arte inválido/falta: fallback validado, no pantalla rota ni descarga duplicada.

## Validación de contenido
- Slug único por locale, canonical a URL de producción existente.
- Campos de booking y teléfono vienen de configuración central.
- Requerir texto alternativo para imágenes informativas; decorativas con alt vacío.
- Respetar contenido legal exacto; registrar revisión por servicio.
- Fallback de contenido opcional: ocultar módulo completo sin dejar huecos.
- H1 único; headings no duplicados; FAQ muestra el mismo contenido semántico que se usa en cualquier markup aplicable.
- No generar precios/ratings/estadísticas ni FAQs automáticamente sin revisión.
- No incluir credenciales, tokens, formularios, datos de clientes ni documentos en fixtures.

## Migration & rollout
1. Inventario y export/backup según el stack; no compartir datos personales.
2. Introducir campos opcionales y adaptador legacy compatible.
3. Seed únicamente del piloto en entorno de desarrollo/preview. No escribir datos en producción hasta aprobación.
4. Verificar render legacy de las demás páginas antes/después, misma estructura y enlaces.
5. Tras aprobación: migración por lotes, uno por grupo real, validar contenido/metadata/media de cada página.
6. Rollback: desactivar variante master-v1 y volver a template legacy conservando datos; no renombrar URLs.
7. Si hay versiones EN/ES, mantener paridad semántica y hreflang existente. No crear nuevas rutas ES sin autorización.

## Informe de implementación
Mapear cada campo a archivo/modelo real, listar campos reutilizados/nuevos, defaults, validadores, script de migración reversible si necesario, casos de fallback y pruebas. La propuesta no obliga a modificar el schema si el existente ya cubre el requerimiento.
