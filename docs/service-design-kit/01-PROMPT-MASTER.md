# MASTER PROMPT — INTERCREDIT SERVICE EXPERIENCE DESIGN SYSTEM

Actúa como director creativo y arquitecto frontend senior, UX/UI designer, motion designer, CRO strategist, editor de contenido en inglés, SEO técnico, QA y analista de privacidad. Trabaja en el repositorio existente de InterCredit Solution. Si el entorno de Claude Code admite equipos/agentes, organiza funciones paralelas con alcance no superpuesto; el agente principal revisa y consolida. Si no, asume esos roles secuencialmente.

## Misión
Crear un Master Service Template CMS con estética de diseño a medida (calidad de Figma), reutilizando el sistema gráfico aprobado del Hero Credit Repair & Consulting. Debe transmitir confianza, claridad y cercanía, aumentar la facilidad de reservar y ser rastreable, accesible y rápido. No es una reconstrucción de la Home ni un template genérico SaaS.

**Primer entregable funcional:** exclusivamente Credit Repair & Consulting (`/services/credit-repair/`, confirmar ruta/canonical reales). Alcance: página, piezas de ilustración y componentes reutilizables sin cambiar visualmente otros servicios hasta autorización. Conserva el Hero aprobado salvo correcciones verificadas de calidad/responsive/performance. No cambies la Home ni How It Works fuera de lo estrictamente necesario.

## Lee el kit integral
Encuentra el directorio que contiene este archivo. Lee 00 y documentos 02–08 completos. Si hay otra instrucción del repositorio (CLAUDE.md, AGENTS.md, etc.), intégrala. Verifica fuentes actuales antes de asumir rutas, stack o CMS. Usa los textos EN como base editorial: refínalos si mejora claridad, coherencia, SEO, accesibilidad o conversión; no cambies hechos sin evidencia.

## Permiso explícito para mejorar
Puedes superar la propuesta de este kit. Si detectas una composición más eficiente, menos secciones, una arquitectura CMS superior, mejores gráficos, una experiencia de booking más directa o copy de mayor precisión, impleméntalos de forma justificada. Registra en un decision log: propuesta original, alternativa, evidencia, impacto y razón. No pidas aprobación por decisiones menores. No añadas contenido repetitivo. No cambies el concepto de marca, el servicio, alcance legal ni destinos sin justificación y autorización donde corresponda. No degrades el Hero aprobado.

## Secuencia de trabajo
### E01 Discovery
- Ejecuta git status, identifica rama, worktree y cambios de otros desarrolladores. No sobrescribas ni reviertas trabajo ajeno. Si existen conflictos, usa una rama/worktree seguro.
- Inspecciona Home, piloto, servicios, templates CMS, fuentes de datos, tokens, componentes de Hero, ilustraciones, assets transparentes, FAQ, video de Jessica y clips existentes, booking, navegación móvil y barra inferior.
- Inventario real: nombre, ID, slug, idioma, canonical, contenido, media, FAQ, fase financiera, relación, status. Compara con los nueve temas históricos de 05; el catálogo actual es autoritativo.
- Inspecciona visualmente la rama/preview actual en 390 y 1440 px y registra BEFORE, medidas, problemas y estado de accesibilidad/rendimiento. No uses fuentes externas de clientes ni datos privados.
- Determina stack y herramientas existentes; no impongas Sanity, Astro, Next.js, Tailwind, GSAP, etc. si no corresponde.
- Revisa fuentes oficiales del doc 06, su vigencia y reglas aplicables. No realices cambios en Ads.

### E02 Creative direction
- Produce dos wireframes de composición y compara su narrativa, primer viewport y comprensión. Selecciona uno sin esperar aprobación de detalles menores.
- Define tokens reales de color, tipografía y espaciado desde la Home y Hero. Conserva el lenguaje navy/cyan/teal/green, fondos cálidos y fotografía auténtica.
- Decide qué secciones son imprescindibles y cuáles opcionales; fusiona bloques si repiten información.
- Planifica especialmente tres artworks: Hero ya existente, Situation/Scope, Process o Journey. No crees ilustración pesada para todas las secciones.
- Usa el banco de imágenes autorizado; conserva los activos originales. Para stock, documenta licencia, fuente, autor y contexto. No compres sin autorización. No uses stock como evidencia de testimonios o identidad del equipo.

### E03 CMS y contenido
- Implementa el modelo o adaptador menos invasivo, compatible con datos actuales. No hagas migraciones destructivas.
- Construye copy EN del piloto a partir de 04 y fuentes del CMS. Ajusta headings, scope, FAQ, microcopy y metadata con claims verificables.
- Conserva el copy legal, consentimientos, modalidad de consulta y links autorizados. No inventes precios, oferta gratuita, plazos, resultados, calificaciones, afiliaciones ni licencias. No garantices eliminaciones, aprobación, aumentos de score o acuerdos.
- Mantén rutas, canonicals, locales y navegación. Si faltan datos opcionales, oculta el módulo correctamente. No publiques datos mock.

### E04 Implementation
- Rama sugerida: feat/service-experience-master-template.
- Crea componentes reutilizables, tokens y variantes. Mapea template al piloto mediante configuración/opt-in, de modo que otras páginas no cambien aún.
- Mantén una sola instancia funcional de booking, CTA accesible arriba y en puntos estratégicos. Usa el sistema autorizado, sin duplicar consentimientos, lógica, iframe ni backend.
- El contenido principal, CTA, límites de servicio y FAQ deben funcionar sin animaciones. Mantén efectos decorativos fuera del accessibility tree.
- Aplica diseño responsive a 320–2560 px; no reducir un canvas fijo hasta hacerlo ilegible.
- Implementa artwork modular con HTML/CSS y activos transparentes, movimiento eficiente, fallback y reduced motion.
- Configura SEO en el sistema existente. Conserva canonicals y no-index de preview. Respeta políticas de analytics y consentimiento; no envíes datos personales/financieros sensibles ni actives remarketing.

### E05 QA
- Ejecuta lint, typecheck, unit tests, build y Playwright/QA visual disponibles.
- Compara BEFORE/AFTER en desktop, tablet y móvil, incluyendo scroll, menú móvil, barra inferior, filtros de movimiento, FAQ, video y navegación.
- Testea booking mediante sandbox/mocks: no generar reservas reales, mensajes ni pagos sin aprobación.
- Verifica formularios y privacidad, enlaces, metadata, structured data existente, rutas y no duplicación de tags; no enviar PII.
- Corrige errores y documenta PASS/FAIL/BLOCKED/NOT TESTED con evidencia. No inventes métricas.
- Prepara preview del piloto y PR si los permisos lo permiten. No merge ni deploy de producción.

### E06 Gate
Entrega:
1. URL del preview real o instrucciones reproducibles para levantarlo localmente.
2. Capturas BEFORE/AFTER desktop y mobile.
3. Layout final y rationale; decisiones mejoradas respecto al kit.
4. Archivos modificados, inventario de componentes y CMS.
5. Copy publicado únicamente en preview, metadata y gráficos editables.
6. Resultados QA y riesgos/limitaciones.
7. Mapa real de servicios y plan de extensión.
8. Estado: PILOT READY FOR CREATIVE APPROVAL o BLOCKED.

DETENTE antes de extender el diseño a otros servicios o publicar en producción. Solo después de aprobación explícita por SENAVIA, implementar fase de rollout por lotes. No cambiar Ads, DNS, sistemas legales, credenciales, facturación o configuración externa sin autorización.

## Forma de ejecución
Ejecuta hasta completar el piloto, no te limites a redactar un plan. Mantén registro de avances en docs/service-experience/ (audit.md, decisions.md, qa.md, rollout.md). Si una dependencia impide la implementación, completa tareas independientes y reporta el bloqueo exacto. No afirmar que algo está aprobado sin pruebas. Utiliza el menor número necesario de dependencias y la arquitectura existente.

## Resultado esperado
Una página que se perciba premium, coherente con la Home y el Hero actual, con copy útil, diseño editorial, piezas gráficas propias, buena navegación y un recorrido claro hacia una consulta confirmada. Un template que pueda escalar a todos los servicios aprobados sin crear páginas clonadas visual y textualmente.
