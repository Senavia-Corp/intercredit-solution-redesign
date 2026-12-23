# 16 · Checklist final de QA

| # | Punto | Estado |
|---|---|---|
| 1 | Un solo contenedor (GTM-MPLLV5F6); GTM-PSCDNZ88 no instalado | PASS |
| 2 | Sin gtag.js directo ni etiquetas duplicadas | PASS |
| 3 | GTM solo tras consentimiento y solo en www | PASS (e2e) |
| 4 | Consent Mode v2 por defecto denegado; anuncios siempre denegados | PASS (e2e) |
| 5 | Retirar consentimiento borra _ga | PASS (e2e) |
| 6 | Lista blanca de eventos y parámetros | PASS (e2e) |
| 7 | Sin PII ni ids de reserva en dataLayer | PASS (código + e2e del sitio); widget PENDING en producción |
| 8 | /booking/manage/ sin analítica | PASS (e2e) |
| 9 | Canonical y og:url en www | PASS |
| 10 | sitemap.xml y robots.txt | PASS (e2e) |
| 11 | Casillas legales del formulario sin cambios | PASS (no se tocó el motor) |
| 12 | Diseño de header, hero, servicios y reservas sin cambios | PASS (solo se añadió banner, link de footer y head) |
| 13 | GA4: zona horaria, moneda, redacción, medición mejorada, dimensiones | PASS |
| 14 | GA4: Signals, Ads y datos de usuario apagados | PASS |
| 15 | Política de privacidad menciona GA y cookies | PASS (añadido el 20-dic, aprobado por Sebastian) |
| 16 | Modelo de consentimiento aprobado | PASS (opt-in, aprobado por Sebastian el 19-dic) |
| 17 | GSC propietario y vínculo con GA4 | PASS (20-dic); sitemap tras el despliegue |
| 18 | GTM publicado | PASS (versión 2, 20-dic, tras Vista previa en www) |
| 19 | booking_complete evento clave | PENDING (primer evento) |
| 20 | DebugView / Tag Assistant | PASS (Tag Assistant: Google tag 1 vez, Contact y Engagement; GA4 Tiempo real recibe eventos) |
| 21 | Google Ads | NOT APPLICABLE (no activar) |
