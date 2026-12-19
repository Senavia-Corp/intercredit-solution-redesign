# 06 · Eventos clave

| Evento | Rol | Estado |
|---|---|---|
| booking_complete | **Evento clave principal** (reserva confirmada por el backend, 201) | PENDING: GA4 solo deja marcarlo cuando lo recibe por primera vez |
| booking_submit | Complementario (embudo). **No** se marca clave para no contar dos veces la misma reserva | Decidido |
| close_convert_lead, qualify_lead | Vienen por defecto en la propiedad; el sitio no los envía | Sin cambios (no se borran) |
| purchase | Por defecto, sin estrella; el sitio no vende en línea | Sin cambios |

- **Sin valor monetario**: no hay precio real por reserva; no se inventa.
- Idempotencia: el widget emite booking_completed una sola vez por reserva confirmada (respuesta 201). No hay reenvío al recargar.
- Paso tras el despliegue: crear una reserva **sintética** solo si Sebastian la autoriza (enviaría correos), o esperar la primera reserva real; luego GA4 → Administrar → Eventos → booking_complete → Marcar como evento clave.
