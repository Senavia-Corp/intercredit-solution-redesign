# 21 · Paquete de aprobación de diseño

**Estado: HOW IT WORKS — READY FOR STRATEGIC AND CREATIVE APPROVAL**

Fecha: 20-dic-2026. Nada publicado, nada fusionado, navegación pública sin cambios. El trabajo vive solo en
`docs/how-it-works/` (sin commit; se sube cuando Sebastian lo pida).

## 1. Qué se aprueba

| # | Elemento | Documento | Recomendación |
|---|---|---|---|
| 1 | Ruta nueva `/how-it-works/` y que «How It Works» del menú apunte ahí | 05, 15 | Aprobar |
| 2 | Concepto A «Your Financial Journey» (A 45 · B 36 · C 42) | 06 | Aprobar |
| 3 | 9 secciones y su orden | 05, 08, 09 | Aprobar |
| 4 | Dirección de arte: reutilizar el sistema de ilustraciones por capas, línea de ruta cian→verde | 07, 12 | Aprobar |
| 5 | Jessica real en el hero (recorte de su foto ya publicada) en vez de stock | 12, D8 | Aprobar si D8 = sí |
| 6 | Proceso con panel que evoluciona (Review · Strategy · Guidance) | 08, 13 | Aprobar |
| 7 | Starting point solo como orientación (enlaces), sin cuestionario | 05, 17 | Aprobar |
| 8 | Reserva apilada: información arriba, widget a ancho completo (el split necesita ≥ 860 px) | 14 | Aprobar |
| 9 | Copy en inglés (10), con los marcadores pendientes | 10 | Aprobar con D1–D7 |
| 10 | Estrategia SEO/AEO/GEO y schema de la página | 15 | Aprobar |
| 11 | Plan de medición (sin enviar la elección de Starting point) | 16 | Aprobar; `process_step_view` opcional |
| 12 | Backlog y criterios | 19, 20 | Aprobar |
| 13 | Español después, cuando exista `/es/` | 11 | Aprobar |
| 14 | Implementar después de que el PR #2 (booking propio) esté en producción | 18, 19 | Aprobar |

## 2. Decisiones de negocio (Sebastian / clienta)

| ID | Pregunta | Recomendación |
|---|---|---|
| **D1** | ¿La consulta es gratis o de pago? | **Decidido 20-dic por Sebastian: gratis**, pendiente de que el abogado confirme el texto. Hasta entonces el copy dice «free consultation» solo con la redacción que él valide; nunca «no obligation» sin su OK. |
| D2 | ¿Presencial, Google Meet o ambos? | Decir lo que hace el motor hoy: Google Meet; mencionar la oficina de Miami solo si de verdad se atiende allí con cita. Alinear `heroMeta` («In person & remote»). |
| D3 | Para qué sirve cada duración (15/30/60) | Usar la tabla propuesta en 10 solo si la clienta la valida; si no, quitar la tabla. |
| D4 | ¿Quién atiende la consulta? | Si no es siempre Jessica: «with a member of our team» y la foto como fundadora, no como «su asesora». |
| D5 | Subtítulos en inglés del vídeo de Jessica (está en español) | Pedir subtítulos EN en YouTube; mientras tanto, etiqueta «In Spanish». |
| D6 | Texto «Helpful to have ready» (incl. AnnualCreditReport.com) | Aprobar: opcional, sin pedir números ni documentos por el formulario. |
| D7 | Qué pasa después: contrato escrito, divulgaciones y derecho a cancelar | Texto del abogado, literal. **Bloqueante.** |
| D8 | ¿Se puede usar el recorte de Jessica en la ilustración? | Sí, con su OK; alternativa: otra foto suya con ropa más cercana a la paleta. |

## 3. Lista para el abogado (LEGAL)

Frase de derechos antes del widget · «CROA & FCRA Alignment» como texto · «No promise of a specific score» ·
aviso de resultados en reseñas y vídeos · consentimiento escrito de los vídeos de Nataly, Jerry L y Sebastian N. · reseñas que mencionan resultados (carrusel de evidencias) · GLBA y Política de privacidad
(reserva, Google Meet, SMS) · TSR si se vende alivio de deudas por teléfono · avisos de riesgo de negociación de
deudas · nombres de servicio C3 («in Court», «Counseling», tarjetas existentes, inversionistas extranjeros). Detalle
en 17 §F.

## 4. Material para revisar

- Prototipo aislado (noindex, sin analítica, reserva simulada y desactivada): `prototype/index.html`.
- Capturas a 1440 y 390 px: `evidence/proto-1440-*.jpg`, `evidence/proto-390-*.jpg`.
- Comprobación del recorte: `evidence/how-it-works-jessica-check.jpg`.

## 5. Qué no se verificó

Dispositivos reales, lector de pantalla real, miniaturas de YouTube (bloqueadas en el contenedor: en las capturas
salen negras), volúmenes de búsqueda exactos (Ahrefs sin unidades: son estimaciones), y nada en producción.

## 6. Siguiente paso

Con el OK de SENAVIA CORP a la sección 1 y respuestas a D1–D8, se abre la rama de implementación y se sigue el
backlog (19) desde HIW-001. Sin ese OK no se escribe código del sitio.
