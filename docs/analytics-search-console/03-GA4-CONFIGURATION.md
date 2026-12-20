# 03 · Configuración de GA4 (propiedad 571073499)

| Ajuste | Antes | Ahora | Estado |
|---|---|---|---|
| Zona horaria | Los Ángeles | (GMT-05:00) Nueva York | PASS (cambiado) |
| Moneda | USD | USD | PASS |
| Google Signals | Desactivado | Desactivado | PASS (no tocar sin autorización) |
| Datos proporcionados por usuarios | Desactivado | Desactivado | PASS |
| User-ID | No usado | No usado | PASS |
| Retención de eventos | 2 meses | 2 meses | PENDING decisión (recomendado 14 meses para exploraciones) |
| Retención de usuario | 14 meses | 14 meses | PASS |
| Redacción de correo | — | Activada | PASS |
| Redacción de parámetros de URL | — | Activada, 29 claves | PASS |
| Medición mejorada | Todo activado | Solo páginas vistas, desplazamientos, clics salientes, descargas | PASS |
| Vínculo Search Console | Ninguno | Ninguno | BLOCKED (falta ser propietario en GSC) |
| Eventos clave | close_convert_lead, qualify_lead (por defecto), purchase sin estrella | Sin cambios | PENDING: marcar booking_complete cuando llegue el primero |

## Medición mejorada: qué se apagó y por qué
- **Búsqueda en el sitio**: el sitio no tiene buscador; solo crearía ruido con parámetros.
- **Interacciones con formularios**: el widget de citas recoge datos personales; form_start/form_submit automáticos no aportan y pueden capturar nombres de campo. El embudo va por eventos propios.
- **Interacción con vídeo**: los YouTube son «lite embed» sin API de JS; no medirían nada fiable.

## Claves redactadas en la URL (29)
email, e, mail, phone, tel, telephone, mobile, name, firstname, lastname, first_name, last_name, fullname, address, dob, ssn, token, t, booking, booking_id, bookingid, uid, id, manage, cancel, reschedule, code, key, note. (GA4 limita la lista; «notes» quedó fuera.)

## Dimensiones personalizadas (ámbito evento)
| Nombre | Parámetro | Cardinalidad esperada |
|---|---|---|
| Page Type | page_type | ~9 |
| CTA Location | cta_location | ~11 |
| Booking Duration | booking_duration | 3 (15/30/60) |
| Navigation Location | navigation_location | 4 |
| Site Language | language | 1–2 |
| Video Type | video_type | 2 |

No se crearon dimensiones para link_path, faq_id ni menu_name (se leen en exploraciones con el nombre de evento; evitan alta cardinalidad). Se pueden añadir luego si hacen falta.

## Informes y exploraciones (PENDING hasta tener datos)
- Exploración de embudo: booking_open → booking_start → booking_date_select → booking_slot_select → booking_submit → booking_complete, desglosada por cta_location y dispositivo.
- Libre: eventos de contacto por cta_location y page_type.
- Crearlas con datos reales evita plantillas vacías; está en 15-MONITORING-PLAN.md.
