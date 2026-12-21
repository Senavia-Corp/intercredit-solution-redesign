# Plan para extender la plantilla (tras la aprobación creativa)

## Por servicio (sin duplicar código)
1. `content/<slug>.mjs` con el contenido (copia base en `docs/service-design-kit/05`), `editorialStatus: 'draft'`.
2. Entrada en `sectionArtworks` (A2) reutilizando componentes del motor; 3 escenas A3 si el proceso cambia.
3. FAQ propias (3–6) y 2–3 relacionados.
4. Imagen OG 1200×630 (`og.mjs` de la evidencia).
5. `npm run build` → el validador debe pasar → `designVariant: 'master-v1'` → QA (tabla de `qa.md`).

## Lotes sugeridos
| Lote | Servicios | Nota |
|---|---|---|
| 1 | Credit Monitoring & Report · Update Personal Information · Fraud Alert System | **Hecho (20-dic, PR #8).** Contenido educativo, bajo riesgo legal. Copy nuevo en inglés con `editorialStatus: 'review'`: falta el visto bueno de Sebastian. Piezas comunes en `content/shared.mjs`. |
| 2 | Debts Negotiation · Corporate Credit Counseling · Establishing Credit for Foreign Investors | **Hecho (21-dic, PR #8).** Copy en `editorialStatus: 'review'`. Pendiente legal: autoridad para negociar y divulgaciones de deuda (S02), alcance regulado de counseling (S07), sin promesas migratorias (S05). |
| 3 | Negotiation of Collection Accounts in Court · Add Existing Credit Cards to Credit History | **Bloqueados** hasta revisión legal: implicaciones judiciales y de "tradelines". |

## Cambios globales que conviene hacer en el rollout
- `stageRole` en todos los heroes (arregla `nested-interactive` del sitio entero).
- Retirar las fotos con puntajes (`cta-credit-report`, `stage-credit-repair`) de la plantilla anterior.
- Arreglar el nombre accesible del Google badge y el `region` de la barra móvil.
- Tras el último lote: borrar la rama legacy de `servicePage()`.
