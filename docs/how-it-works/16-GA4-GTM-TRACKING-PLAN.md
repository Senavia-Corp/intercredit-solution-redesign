# 16 · Plan de medición GA4 / GTM

Parte de la implementación del PR #7 (GA4 `G-1G52C47BTK` vía GTM `GTM-MPLLV5F6`, opt-in, lista blanca en
`dist/assets/analytics.js`). **No se duplica nada**: se reutilizan eventos y parámetros; se añade lo mínimo.

## Contexto de página

- `page_type`: nuevo valor **`how_it_works`** en `pageTypeOf()` (`build-pages.mjs`).
- `page_view` lo envía la etiqueta de Google en GTM (sin cambios).

## Eventos

| Evento | ¿Existe? | Disparador en esta página | Parámetros |
|---|---|---|---|
| `booking_cta_click` | Sí | Clic en cualquier enlace a `#book-consultation` | `cta_location` (ver abajo) |
| `phone_click` | Sí | `tel:` | `cta_location` |
| `faq_expand` | Sí | Abrir un `<details>` de FAQ | `faq_id` (slug de la pregunta, ya implementado) |
| `media_video_start` | Sí | Clic en una fachada de vídeo | `video_type`: `advisor` (nuevo valor) · `client_story` (existente o `video_gallery`) |
| `review_link_click` | Sí | Enlaces a /reviews/ o Google | `cta_location` |
| `navigation_click` | Sí | Enlace de servicio en Starting point | `navigation_location: how_it_works`, `link_path` |
| **`process_step_view`** | **No (nuevo, opcional)** | Primera vez que cada paso se activa (scroll o pestaña), máx. 3 por vista | `process_step`: `review` \| `strategy` \| `guidance` |
| `booking_open → booking_start → booking_date_select → booking_slot_select → booking_submit → booking_complete` | Sí (widget + GTM) | Widget | Los de su lista blanca; sin `event_id` |

`process_explore` (del brief) **no se crea**: sería lo mismo que `process_step_view` disparado por pestaña. Se distingue,
si hace falta, con `cta_location`, no con otro evento.
`generate_lead` **no se crea**: `booking_complete` ya es el evento clave; otro evento de lead duplicaría el conteo.
`media_video_complete`: no es medible con la fachada actual sin cargar la API de YouTube (más peso y cookies); se omite.

## `cta_location` (valores autorizados)

Existentes: `header`, `mobile_menu`, `mobile_bar`, `footer`, `booking_card`, `faq`, `reviews`, `hero`, `body`.
Nuevos para esta página (se asignan con `data-cta-location` en el contenedor de la sección, que `locationOf()` leería
antes del fallback `body`): `process`, `advisor`, `consultation`, `evidence`, `final_cta`.

## Lo que no se envía nunca

La elección en Starting point como «objetivo» o «motivo» (sería inferir dificultad financiera, categoría sensible),
textos del visitante, datos del widget, valores del formulario, `event_id`, query strings. La lista blanca de
`analytics.js` ya descarta cualquier valor que no sea token `snake_case` o ruta.

## Embudo en GA4 (Exploración de embudo)

1. `page_view` con `page_type = how_it_works`
2. `booking_cta_click` (cualquier `cta_location`) — paso abierto
3. `booking_start`
4. `booking_complete`

Desglose por `cta_location` y dispositivo. Segmento de comparación: `page_type = home` y `contact`.

## Dimensiones personalizadas

Ya existen 6 (page_type, cta_location, booking_duration, navigation_location, language, video_type). Nueva: **`process_step`**
(evento) solo si se aprueba `process_step_view`.

## Pruebas

`npm run e2e:analytics` + casos nuevos: `page_type` correcto; `cta_location` por sección; `process_step_view` ≤ 3;
nada sin consentimiento.

## Calendario de lectura

7 días (¿llegan los eventos?), 30, 60 y 90 días (ratios del embudo con el tamaño de muestra al lado; sin conclusiones con
menos de ~30 `booking_start` en la página).
