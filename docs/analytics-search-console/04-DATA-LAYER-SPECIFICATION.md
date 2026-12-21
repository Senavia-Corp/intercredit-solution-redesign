# 04 · Especificación del dataLayer

## Carga y orden
1. Fragmento en `<head>` (generado por `scripts/build-pages.mjs`, `analyticsHead()`), justo tras `<meta charset>`:
   - crea `window.dataLayer` y `gtag()`;
   - `gtag('consent','default', …)`: ad_storage, ad_user_data, ad_personalization, functionality_storage y personalization_storage **denied**; analytics_storage **granted solo si** `localStorage.ic_consent_v1 === 'granted'`; security_storage granted;
   - `gtag('set','ads_data_redaction',true)`;
   - empuja `{page_type, language, site_env}`;
   - expone `window.icAnalytics` y carga GTM **solo** si hay consentimiento guardado y el host es `www.intercreditsolution.com` (o `?ic_analytics=preview` en un preview, guardado en sessionStorage).
2. `/assets/analytics.js` (defer): banner, `trackEvent`, escucha de clics.
3. GTM-MPLLV5F6 se carga una sola vez por página.

## API
```js
window.icAnalytics.trackEvent(eventName, params) // devuelve true/false
```
- Solo acepta eventos de la lista. Cada evento solo admite sus parámetros.
- Valores: `^[a-z0-9_]{1,40}$`; `link_path`: `^/[a-z0-9\-/]{0,80}$` (sin query ni hash).
- Cualquier otro evento, parámetro o valor se descarta (lo comprueba la prueba e2e).

## Variables de página
| Clave | Valores |
|---|---|
| page_type | home, service, services_index, about, contact, reviews, legal, not_found, other |
| language | `lang` del `<html>` (en) |
| site_env | production, preview |

## Eventos del sitio (analytics.js)
| Evento | Parámetros | Cuándo |
|---|---|---|
| booking_cta_click | cta_location | enlace a `#book-consultation` |
| phone_click | cta_location | enlace `tel:` |
| whatsapp_click | cta_location | enlace a `https://wa.me/…` (widget de contacto o barra móvil) |
| email_click | cta_location | enlace `mailto:` |
| contact_cta_click | cta_location | enlace a /contact-us/ |
| navigation_click | navigation_location, link_path | enlace interno en header, menú móvil, menú de servicios o footer |
| menu_open | menu_name | se abre el menú móvil, el de servicios, el widget de contacto (`contact_widget`) o el de accesibilidad (`accessibility_widget`) |
| faq_expand | faq_id (faq_N) | el usuario abre una pregunta (no la que viene abierta) |
| review_link_click | cta_location | enlace a reseñas de Google o /reviews/ |
| media_video_start | video_type | clic en un vídeo de YouTube (lite embed) |
| consent_update | analytics_consent | el usuario acepta o rechaza |
| accessibility_change | a11y_feature | cambia un ajuste del panel de accesibilidad: `text_size_100`…`text_size_150`, `<ajuste>_on` / `<ajuste>_off` (high_contrast, readable_font, text_spacing, highlight_links, reduce_motion, strong_focus, large_cursor) o `reset` |

cta_location: hero, header, mobile_bar, mobile_menu, services_menu, contact_widget, booking_card, faq, reviews, footer, body.

## Eventos del widget de citas (motor senavia-scheduling, ya existentes)
El widget hace `dataLayer.push` con su propia lista blanca (event, event_type, widget_mode, cta_location, days_ahead, guest_tz_offset_bucket, event_id). GTM los traduce:

| dataLayer (widget) | GA4 | Nota |
|---|---|---|
| booking_widget_opened | booking_open | |
| booking_started | booking_start | |
| booking_date_selected | booking_date_select | |
| booking_time_selected | booking_slot_select | |
| generate_lead | booking_submit | se guarda la reserva |
| booking_completed | booking_complete | solo con 201 confirmado del backend |

`event_type` (consultation-15/30/60) → `booking_duration` 15/30/60. **`event_id` no se envía a GA4.** En previews el widget corre en modo demo y no emite eventos.

## Lo que nunca entra en el dataLayer
Nombre, correo, celular, nota, textos de formulario, tokens, ids de reserva, URL de gestión (`/booking/manage/#…`), puntajes, deudas. La página `/booking/manage/` no carga GTM, dataLayer ni banner.
