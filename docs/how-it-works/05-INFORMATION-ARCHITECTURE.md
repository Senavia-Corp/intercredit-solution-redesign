# 05 · Arquitectura de información

## Ruta y lugar en el sitio

- URL: `/how-it-works/` (EN). Futuro ES: `/es/como-funciona/` cuando exista `/es/` (ver 11).
- Breadcrumb: Home / How It Works.
- Nivel: hermana de Services, About, Reviews, FAQ, Contact. No es hija de Services.
- La portada conserva `#personalized-strategy` (resumen) y gana un enlace «See the full process →» a la página. El ancla
  no se borra: los enlaces viejos siguen funcionando.

## Estructura de la página (9 secciones, cada una con su función)

| # | id | Sección | Etapa | Función única | H |
|---|---|---|---|---|---|
| 1 | `hero` | Hero | 01 | Decir qué es la página y dar el primer CTA | H1 |
| 2 | `starting-point` | Find your starting point | 01 | Orientar hacia el servicio (opcional) | H2 + 4 H3 |
| 3 | `process` | The InterCredit process | 02 | Explicar Review → Strategy → Guidance | H2 + 3 H3 |
| 4 | `advisor` | Meet the founder | 03 | Humanizar: quién está detrás | H2 |
| 5 | `first-consultation` | What to expect | 04 | Quitar la incertidumbre de la consulta | H2 + H3s |
| 6 | `evidence` | Experience you can verify | 03 | Pruebas verificables, compactas | H2 |
| 7 | `faq` | FAQ | 04 | Objeciones finales | H2 + `<details>` |
| 8 | `booking` (ancla `#book-consultation` en la tarjeta) | Booking | 05–06 | Reservar sin salir | H2 |
| 9 | `next-step` | Final reassurance | 05 | Alternativa por teléfono | H2 |

Secciones descartadas por no tener función propia aquí: el carrusel completo de reseñas (está en /reviews y portada),
«Financial journey» de 5 etapas (segundo proceso que confunde), el bloque de servicios completo (Starting point ya
orienta), `closingCta()` con foto (repetiría el área de reserva).

## Navegación (para la implementación; hoy no se toca)

| Lugar | Cambio |
|---|---|
| Header escritorio | `How It Works` → `/how-it-works/` (`navLinks` en `build-pages.mjs`, y el HTML fuente de la portada). Estado `is-current` en la página. Compatible con el plan del menú nuevo (Services · How It Works · About · Resources ▾). |
| Header móvil | Mismo enlace en `.mnav-link`. |
| Footer | Añadir «How It Works» en la columna «Company». |
| Portada `#personalized-strategy` | Enlace de texto «See the full process» bajo los 3 pasos. |
| Páginas de servicio | Enlace en el bloque de enfoque (`approachSection`) «How the process works →». |
| Contact | Enlace «What to expect from your first consultation →» a `/how-it-works/#first-consultation`. |
| Sitemap | Añadir `/how-it-works/` (lo hace el build al registrarla en `pages`). |
| Barra inferior móvil | En esta página, «Book Consultation» → `#book-consultation` (como en portada y Contact). |

## Enlazado interno (anclas distintas para no canibalizar)

- Desde servicios → How It Works: «how the process works», «what to expect from your first consultation».
- Desde How It Works → servicios: nombre exacto del servicio.
- Desde How It Works → /reviews/, /about-us/#media, /about-us/ (equipo).
- Credit Repair conserva «credit repair services / Miami»; How It Works se queda «process / consultation».

## Contenido centralizado

- Pasos del proceso: `approach[]` (fuente única; se actualiza su texto y lo heredan portada y servicios).
- Preguntas: `faqs[]` ampliado con un campo de ámbito (`scope: ['home','how']`) para elegir cuáles salen en cada página
  sin duplicar texto (ver 18).
- Objetivos: `chapters[]` + `services[]`.
