# 06 · Rutas de navegación

Prueba 13: recorre las 17 páginas de `dist`, junta todos los `href` de la barra superior, el header, el menú móvil
y la barra inferior (26 distintos), pide cada ruta interna al servidor local y comprueba que el ancla exista en la
página destino. **0 rotas, 0 redirecciones** (las rutas ya llevan la barra final de `trailingSlash`).

| Enlace | Destino | Estado |
|---|---|---|
| Logo | `/` | 200 |
| Services (botón) → View all services | `/services/` | 200 |
| 9 servicios (mega menú y menú móvil) | `/services/<slug>/` | 200 ×9 |
| 4 caminos | `/services/#improve-my-credit` … | 200, ancla presente |
| How It Works | `/#personalized-strategy` | 200, ancla presente |
| About · Reviews · Contact | `/about-us/` · `/reviews/` · `/contact-us/` | 200 |
| FAQ | `/#faq` | 200, ancla presente |
| Book a Consultation | `/contact-us/#book-consultation`; en portada y Contact `#book-consultation` | 200, ancla presente |
| Privacy · Terms (menú) | `/privacy-policy/` · `/terms-and-conditions/` | 200 |
| Teléfono | `tel:+17862205838` | correcto |
| Dirección (barra sup. ≥1280) | Google Maps (`DIRECTIONS_HREF`, el mismo del pie) | externo, no pedido |

- Ninguna URL cambia. No hay versión en español del sitio (EN únicamente); nada que verificar ahí.
- Anclas bajo el header: prueba 11 (la tarjeta de reservas queda debajo del header).
- Tracking: el sitio no carga GA4, GTM ni píxeles (búsqueda en `dist`: 0 resultados); no había nada que preservar.
  UserWay sigue en todas las páginas como antes.
- El CTA usa el sistema de reservas autorizado: la tarjeta `#book-consultation` con el widget propio del PR #2.
