# 04 · Embudo de conversión y estrategia CRO

Agent 02 (Conversion Strategist).

## Conversiones

| Tipo | Evento | Cuenta como conversión |
|---|---|---|
| **Principal** | `booking_complete` (solo tras confirmación 201 del motor, una vez) | Sí (evento clave) |
| Secundaria | `phone_click` | Sí, como micro-conversión (no evento clave nuevo) |
| Secundaria | `navigation_click` a un servicio desde Starting point | No (apoyo) |
| Apoyo | `booking_cta_click`, `media_video_start`, `faq_expand`, `process_step_view` | No |

No hay formulario de contacto en el sitio: «solicitud válida de contacto» no aplica.

## Etapas → secciones

| Etapa | Objetivo | Sección(es) | Señal de que funciona |
|---|---|---|---|
| 01 Recognition | «Esto es para mí» | 1 Hero, 2 Starting point | Scroll > 25 %, clic en starting point |
| 02 Understanding | Ver el proceso | 3 Process | `process_step_view` del paso 3 |
| 03 Trust | Quién y qué evidencia | 4 Advisor, 6 Trust | Vídeo iniciado, clic en reseñas |
| 04 Confidence | Resolver la consulta | 5 What to expect, 7 FAQ | `faq_expand`, CTA de consulta |
| 05 Action | Reservar | 8 Booking | `booking_start` |
| 06 Confirmation | Confirmación | Widget + correo | `booking_complete` |

Orden elegido: Advisor (4) **antes** de What to expect (5) porque la pregunta «¿con quién hablo?» precede a «¿qué pasa
en la consulta?», y la sección 5 termina naturalmente en el CTA. Trust (6) va después para reforzar justo antes de FAQ y
reserva sin repetir la portada.

## Jerarquía de CTA

1. **Book a Consultation** (primario, degradado de marca). Siempre el mismo texto y el mismo destino: `#book-consultation`
   en la propia página.
2. **Call (786) 220-5838** (secundario, contorno). Hero, área de reserva y cierre.
3. **See How It Works** (soporte, enlace con flecha hacia `#process`). Solo en el hero.
4. Enlaces de soporte: «Explore [service]» (starting point), «Watch the video», «Read client reviews», «All FAQs».

Ubicación del primario: Hero · fin del proceso · fin de «What to expect» · área de reserva (el widget). **4 apariciones**
en una página de ~9 pantallas; no en cada bloque. En móvil la barra inferior aporta el acceso permanente (apunta al ancla
de la página, ver 18).

## Reducción de abandono

- El calendario está **en la página**: se elimina el salto a Contact (un paso y una carga menos).
- Lo que falta saber antes del calendario (duración, formato, horario, reprogramar) se dice **antes** del widget.
- El widget mantiene sus 2 casillas tal cual (decisión de Sebastian). No se añaden campos.
- Respaldo de teléfono visible si el widget no carga.
- Sin pop-ups, sin modales de salida, sin temporizadores.

## Hipótesis CRO (detalle de medición en 16 y 20)

| ID | Hipótesis | Métrica | Cómo se evalúa |
|---|---|---|---|
| H1 | Un hero que explica el proceso aumenta el clic al primer CTA frente al enlace de la portada | `booking_cta_click` / sesiones de la página | Comparar con `/` (cta_location hero) en el mismo periodo; no es A/B |
| H2 | «What to expect» reduce la incertidumbre | `booking_start` / `booking_open` en esta página vs. `/contact-us/` | Ratio por página |
| H3 | El vídeo de Jessica antes de la reserva aumenta la confianza | Tasa de `booking_start` de sesiones con `media_video_start` vs. sin él | Correlación, no causalidad: decirlo así |
| H4 | Menos complejidad visual en móvil facilita iniciar la reserva | `booking_start` móvil / sesiones móviles | Antes/después del ajuste |

No se prometen aumentos porcentuales. Con el tráfico actual (desconocido; la web tiene poca visibilidad orgánica según la
búsqueda del 20-dic) los ratios serán ruidosos: se leen a 30/60/90 días y se informa el tamaño de muestra.
