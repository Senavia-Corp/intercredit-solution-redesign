# 01 · Auditoría de la experiencia actual

Base auditada: rama de integración `claude/project-thread-s7gw2u` (PR #2 + #3, #4, #5, #6, #7), la misma que se ve en
el preview de Vercel de las capturas de Sebastian (20-dic). Producción (www) sigue con OnceHub y sin estas mejoras.
Fecha: 20-dic-2026.

## 1. Cómo llega hoy el visitante a «How It Works»

| Punto | Hoy | Problema |
|---|---|---|
| Header escritorio y móvil | `How It Works` → `/#personalized-strategy` (`scripts/build-pages.mjs:390`) | Desde una página interior lleva a la portada y salta a media página; el visitante pierde el contexto. |
| Footer | No enlaza How It Works | — |
| Sitemap | No existe la ruta | No hay URL que posicionar para «credit repair process» / «what to expect». |
| Portada | Sección `#personalized-strategy` (línea 459 de `dist/index.html`) | Bien resuelta como resumen, pero no explica la consulta, ni duraciones, ni qué pasa después. |

## 2. La sección actual `#personalized-strategy`

Contenido real (captura 1 de Sebastian):

- Eyebrow «A strategy built around your situation». H2 «Good financial guidance starts with understanding the full picture.»
- Vídeo de Jessica (YouTube `r6fQ2DCBoe8`, título publicado **«Intercredit Solution: Soluciones Financieras a tu Alcance»**, en
  **español**), con fachada propia (`.testimonial-player`) y el botón «Visit us» incrustado en la miniatura.
- Tarjeta «Documented analysis: Every tradeline, balance ratio, and inquiry audited prior to drafting actions.»
- Tres pasos Review → Strategy → Guidance y la franja «No generic package. No promise of a specific score…».

Hallazgos:

1. **El vídeo está en español en una página en inglés** y no hay aviso ni subtítulos en inglés. En la nueva página hay que
   etiquetarlo («In Spanish») y pedir a la clienta subtítulos EN (ver 17 y 21).
2. **«Every tradeline… audited»** es una afirmación absoluta de proceso que no tiene fuente en el brief. Riesgo
   CROA/FTC bajo pero real («every», «audited»). Se propone no reutilizarla (ver 17).
3. **«consistent progress reporting»** en el paso 3 implica un servicio continuo de informes que no está documentado
   para todos los servicios. Se suaviza en el copy nuevo.
4. Los tres pasos son buenos y coinciden con `approach[]` de `build-pages.mjs` (fuente única): se **preservan**.

## 3. Piezas de la portada que ya resuelven parte del embudo

| Sección | Qué aporta | Reutilizable en How It Works |
|---|---|---|
| `#goal-selector` («What are you trying to solve?») | 4 objetivos = los 4 `chapters` + fotos reales de la oficina | Sí: base de «Find your starting point», con otra forma (ver 05) |
| `#financial-journey` (Understand → Grow) | 5 etapas | No en esta página: compite con Review/Strategy/Guidance y confunde (dos procesos distintos). Se deja en la portada. |
| `#authority-proof` | Univision, Google, CROA & FCRA Alignment | Sí, en versión compacta (ver 06 sección 6) |
| `#founder-section` | Jessica Sotolongo, Founder & CEO (verificado) | Sí: nombre y cargo |
| `#client-proof` | Vídeo de Nataly + reseñas Google | Sí: un vídeo + insignia; no el carrusel entero |
| `booking-section` (`bookingSection()`) | Tira «What to expect» + widget split + aviso | Sí: `bookingCard()` dentro del área de conversión nueva |
| `#faq` (`faqs[]`) | 5 preguntas en build-pages (7 en portada) | Sí: fuente centralizada; se amplía (ver 10) |
| `closingCta()` | Cierre oscuro con foto | Parcial: se reemplaza por un cierre más corto (sección 9) |

## 4. Páginas de servicios y sistema gráfico

- 9 páginas de servicio con hero oscuro y **ilustración por capas** (`scripts/service-artwork.mjs`, `dist/assets/artwork.css|js`).
  Aprobado el 19-dic. Componentes: `mainInterfacePanel`, `floatingCard`, `humanCutout` (recorte o foto redonda),
  `ambientShape` (glow, ring, wing, dots), `connector`, `badge`, `animatedIndicator` (bar, dots, segments, check), panel
  `layout: 'overview' | 'strategy'` con bloque `steps`. Configuración por datos con `compose()`.
- Reglas heredadas: proceso y no resultado; etiqueta «Sample review/plan»; estado final en CSS; solo `transform`/`opacity`;
  botón de pausa (WCAG 2.2.2); la foto redonda entra a los 300 ms para no ser un LCP tardío.
- La captura 2 (Credit Repair) confirma la calidad a mantener.

## 5. Booking

- Widget propio del motor (`booking.intercreditsolution.com/widget/v1/booking-widget.js`, layout split, inline), montado por
  `site.js` cuando la tarjeta se acerca a la pantalla, sobre un respaldo de teléfono. **Una sola instancia por página.**
- Tipos de evento (spec 08 §266): `consultation-15/-30/-60`, **Google Meet**, L–V 9:00–17:00 ET, franjas cada 30 min,
  aviso mínimo 4 h, 45 días vista, cancelar/reprogramar hasta 24 h antes con el enlace del correo (`/booking/manage/`).
- 2 casillas (SMS opcional, Privacidad y Términos obligatoria), textos literales en `00-CONTEXTO`. No se tocan.
- **Aún no está en producción** (pendientes 1–5 del contexto). La página nueva debe funcionar con el respaldo de teléfono.
- `bookHref()` solo enlaza a `#book-consultation` en `/` y `/contact-us/`; en el resto lleva a Contact. How It Works
  necesitará su propio ancla (ver 18).

## 6. Header, móvil y barra inferior

- Header compacto (PR #3): <1280 px 56 px y se oculta al bajar; ≥1280 px 72→60 px. Plan del menú nuevo (20-dic) con
  «Resources ▾» y selector EN/ES oculto hasta que exista `/es/`.
- Barra inferior móvil 57 px + safe area, con «Book Consultation» que apunta a `/contact-us/#book-consultation` y se
  aparta cuando la tarjeta de reserva está en pantalla (`[data-site-bar][data-off]`).
- Hero móvil de la portada con vídeo arriba (PR #5): no afecta a esta página.

## 7. Tracking

GA4 + GTM (PR #7, sin publicar). `analytics.js` con lista blanca: `booking_cta_click`, `phone_click`, `email_click`,
`contact_cta_click`, `navigation_click`, `menu_open`, `faq_expand`, `review_link_click`, `media_video_start`,
`consent_update`. `cta_location` hoy: `header, mobile_menu, mobile_bar, footer, booking_card, faq, reviews, hero, body`.
El widget empuja `booking_open → … → booking_complete`. Opt-in. Ver 16.

## 8. SEO técnico

- **Ninguna página tiene datos estructurados** (0 bloques `ld+json`) ni Open Graph. Hay canonical y meta description.
- La pregunta de NAP: dirección y teléfonos coherentes en footer y build (`ADDRESS`, `PHONE`, `TOLL_FREE`).
- Sitemap generado por build; 16 URLs, sin How It Works.

## 9. Inconsistencias que afectan a la página (necesitan decisión, ver 21)

1. **Presencial frente a remoto.** El sitio dice «In-Person & Remote Consultations»; la reserva en línea crea citas por
   **Google Meet**. ¿La presencial se pide por teléfono?
2. **¿La consulta es gratuita o de pago?** El sitio viejo decía «free credit evaluation»; el diseño de citas dejó de decir
   «free» porque la clienta no lo confirmó. Si es de pago, ver CROA en 17.
3. **Propósito de cada duración (15/30/60).** No está documentado.
4. **Años de experiencia.** El brief dice «more than 17 years»; la portada dice «Decades of Credit Leadership». No se usa
   ninguna cifra hasta confirmarla.
5. El vídeo de Jessica está en español.

## 10. Activos reutilizables (inventario)

| Activo | Ruta | Uso propuesto |
|---|---|---|
| Retrato de Jessica | `dist/assets/jessica-sotolongo.jpg` (1285², fondo gris claro) | Recorte para el hero (persona real, cargo real) |
| Jessica en su mesa | `jessica-at-desk.jpg`, `photo-1610/1615/1624.jpg` | Sección Advisor y área de consulta |
| Vídeo Jessica | YouTube `r6fQ2DCBoe8` (ES) | Sección 4 |
| Univision | `univision-feature.jpg`, `logo-univision.svg`, YouTube `ojGcpgtuOIk` | Sección 6 |
| Vídeo cliente | YouTube `0xNgJalGbg8` (Nataly) | Sección 6 |
| Google | `google-reviews.svg`, `src/data/reviews.json` (5.0 · 76 · oct-2026) | Hero y sección 6 |
| Iconos | `assets/icons/approach-{review,strategy,guidance}.svg`, `booking-{goal,review,options}.svg`, iconos de servicio | Proceso y starting point |
| Marca | `authority-mark.svg` (ala), `brand-gradient-line`, tokens | Fondos |
| Ilustración | `service-artwork.mjs` + `artwork.css/js` | Hero y panel del proceso |
