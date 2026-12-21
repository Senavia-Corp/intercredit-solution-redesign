# 02 · Auditoría de contenedores GTM

## GTM-PSCDNZ88
- Es la «Google tag» del flujo web de GA4, convertida en contenedor. Destino: G-1G52C47BTK.
- No aparece en las cuentas de tagmanager.google.com de la sesión usada.
- Decisión: **no se instala** en el sitio. Instalar los dos snippets que trae la especificación duplicaría page_view.

## GTM-MPLLV5F6 (principal)
- Cuenta 6439227023, contenedor 328660111, tipo Web.
- Estado inicial: versión 1 «Empty Container», 0 etiquetas, 0 activadores, 0 variables.
- **Backup**: al estar vacío, la copia de seguridad es la propia versión 1 en el historial de GTM (no se puede borrar al publicar otra). Ver `14-GTM-BACKUP.json`.

## Lo que se importó (sin publicar)
- Archivo: `gtm-import-GTM-MPLLV5F6.json` (generado por `scripts/analytics/gtm-container.mjs`).
- Importado en «Default Workspace» con **Combinar + renombrar en conflicto**: 34 altas, 0 cambios, 0 bajas. Evidencia: `evidence/gtm-workspace-tags-2026-12-19.jpg`.
- **No publicado**. Se publica solo cuando el código esté desplegado en producción y pase la prueba con Vista previa (ver 17).

### Carpetas
01 — Core Configuration · 02 — Consent · 03 — Navigation · 04 — Lead Tracking · 05 — Booking · 06 — Engagement · 07 — Media · 08 — Debug & Testing

### Etiquetas (6)
| Etiqueta | Tipo | Activador | Consentimiento |
|---|---|---|---|
| Google tag \| GA4 \| Production | Google tag (G-1G52C47BTK), send_page_view, signals y ads personalization en false, page_type y language | Init \| All Pages \| Production (site_env = production) | requiere analytics_storage |
| GA4 \| Event \| Contact | Evento GA4 {{Event}} + cta_location | CE \| Contact | analytics_storage |
| GA4 \| Event \| Navigation | {{Event}} + navigation_location, link_path, menu_name | CE \| Navigation | analytics_storage |
| GA4 \| Event \| Engagement | {{Event}} + faq_id, cta_location | CE \| Engagement | analytics_storage |
| GA4 \| Event \| Video | {{Event}} + video_type | CE \| Media | analytics_storage |
| GA4 \| Event \| Booking | {{LT \| GA4 booking event name}} + booking_duration, cta_location | CE \| Booking widget | analytics_storage |

### Variables
CONST \| GA4 Measurement ID · DLV \| page_type, language, site_env, cta_location, navigation_location, link_path, menu_name, faq_id, video_type, event_type · LT \| booking_duration · LT \| GA4 booking event name.

### Reglas que fija el contenedor
- `event_id` del widget (id de la reserva) **nunca** se reenvía a GA4.
- Ninguna etiqueta dispara fuera de producción (site_env).
- Sin etiquetas de Ads, Floodlight, remarketing ni Conversion Linker.
