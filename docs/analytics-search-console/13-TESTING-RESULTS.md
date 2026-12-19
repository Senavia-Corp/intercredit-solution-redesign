# 13 · Resultados de pruebas

Fecha: 19-dic-2026. Todas sobre `dist/` (nunca `npm run dev`), Chromium de Playwright en el contenedor.

## Automáticas
| Prueba | Resultado |
|---|---|
| `npm run build` | PASS |
| `npm run check` (motion-check, booking-check, booking-manage) | ver commit; se corre tras commitear porque compara dist con HEAD |
| `npm run e2e:analytics` (checks/analytics.e2e.mjs) | **7/7 PASS** |

### Qué cubre analytics.e2e.mjs
1. Primera visita: consentimiento por defecto denegado, banner visible, **GTM no se carga**, sin iframe noscript.
2. Aceptar: un solo gtm.js por página, `consent update` granted, se recuerda al navegar.
3. Rechazar y retirar: no carga GTM; al retirar se borran `_ga`/`_ga_*`.
4. Host de preview: sin GTM salvo `?ic_analytics=preview`; `site_env=preview`.
5. `/booking/manage/`: sin dataLayer, sin GTM, sin banner.
6. Eventos del sitio (1024, 1440 y 390 px): phone_click, email_click, navigation_click, booking_cta_click, faq_expand, menu_open (servicios y móvil). Cada clave empujada está en la lista blanca y cada valor es un token; `trackEvent` rechaza eventos y valores arbitrarios.
7. Sitemap y robots: cada URL existe, es indexable y su canonical coincide.

GTM y el resto de terceros se sustituyen por stubs en la prueba: mide el código del sitio, no Google.

## Manuales
| Prueba | Estado |
|---|---|
| Banner a 375 y 1440 px | PASS (capturas en evidence/) |
| GTM Vista previa / Tag Assistant | PENDING (requiere el sitio desplegado) |
| GA4 DebugView / Tiempo real | PENDING (ídem) |
| Embudo de reservas real | PENDING (motor en producción; sin reservas de prueba sin autorización) |
| Dispositivos reales, Safari iOS | NO VERIFICADO |
| Lector de pantalla | NO VERIFICADO |
| UserWay real junto al banner | NO VERIFICADO |
