# 07 · Embudo de reservas

```
booking_cta_click (sitio) → booking_open → booking_start → booking_date_select → booking_slot_select → booking_submit → booking_complete
```

## Fuente de cada paso
- El widget del motor (`booking.intercreditsolution.com/widget/v1/booking-widget.js`, layout split, inline) ya empuja sus eventos al `dataLayer` con lista blanca propia. No se tocó el motor ni el formulario.
- GTM traduce nombres (tabla en 04) y descarta `event_id`.

## Garantías
- booking_complete solo tras la confirmación real del backend (201), una vez.
- Ningún dato del formulario (nombre, correo, celular, nota, casillas) sale del widget.
- La URL de gestión con token (`/booking/manage/#…`) no carga analítica; el token va en el fragmento, que el navegador no envía.
- Las casillas legales (SMS y Privacidad/Términos) **no** se usan como consentimiento de analítica.

## Estado
- PENDING: probar el embudo con Vista previa de GTM cuando el motor y el sitio estén en producción. En los previews el widget corre en modo demo y no emite eventos, por diseño.
- No se creó ninguna reserva real ni de prueba.
