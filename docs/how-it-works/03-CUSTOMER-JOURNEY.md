# 03 · Customer journey

Del primer contacto a la confirmación. Cada fila dice qué siente y pregunta el visitante, qué le da la página y qué
evento lo mide (ver 16).

| # | Momento | Pregunta del visitante | Lo que da la página | Pieza | Medición |
|---|---|---|---|---|---|
| 1 | Llega (menú, Google, Univision, portada) | «¿Esto es para mí?» | H1 de proceso + lead que nombra crédito y deudas + Google 5.0 | Hero | `page_view` (page_type `how_it_works`) |
| 2 | Se orienta | «¿Por dónde empiezo?» | 4 objetivos reales con su servicio y enlace | Starting point | `navigation_click` (`starting_point`) |
| 3 | Entiende | «¿Cómo funciona?» | Review → Strategy → Guidance con ilustración que cambia | Process | `process_step_view` (opcional, ver 16) |
| 4 | Confía en la persona | «¿Quién me va a atender?» | Jessica, vídeo real, cargo real | Advisor | `media_video_start` (`advisor`) |
| 5 | Resuelve la incertidumbre | «¿Qué pasa en la consulta? ¿Qué preparo? ¿Cuánto dura?» | Qué esperar, duraciones, formato, después | What to expect | `booking_cta_click` (`consultation`) |
| 6 | Busca prueba | «¿Otros confían?» | Google, Univision, un vídeo de cliente, oficina en Miami | Trust | `review_link_click`, `media_video_start` |
| 7 | Últimas dudas | «¿Garantizan? ¿Cuánto cuesta? ¿Reprogramo?» | FAQ de proceso | FAQ | `faq_expand` |
| 8 | Decide | — | Widget en la misma página; alternativa teléfono | Booking | `booking_open → booking_start → … → booking_complete` |
| 9 | Confirma | «¿Quedó hecho?» | Pantalla de éxito del widget + correo + enlace de gestión | Motor (sin cambios) | `booking_complete` |
| 10 | Después | «¿Y si no puedo ir?» | `/booking/manage/` desde el correo (hasta 24 h antes) | Motor | — (sin analítica) |

## Caminos cortos

- **Alta intención (P2, P6):** Hero → botón «Book a Consultation» → salta a `#book-consultation` en la misma página.
  Dos clics hasta el calendario.
- **Prefiere voz (P3):** teléfono en hero (secundario solo en móvil vía barra inferior), en el área de reserva y en el cierre.
- **Comparadora (P4):** recorre todo; encuentra CTA tras el proceso, tras «What to expect» y al final.

## Salidas útiles (no son abandono)

- Ir a un servicio desde Starting point (y volver a reservar desde ahí).
- Ir a `/reviews/` o `/about-us/#media`.

## Momentos de riesgo

- Entre 5 y 8: si el widget no carga, el respaldo de teléfono debe verse completo (ya lo hace `bookingCard()`).
- En móvil: la barra inferior no puede tapar el botón del widget (ya se aparta con la tarjeta en pantalla; repetir prueba).
