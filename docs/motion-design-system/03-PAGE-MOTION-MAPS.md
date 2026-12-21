# Mapas de movimiento por página

Estado: portada implementada (Gate 03). El resto son propuestas de la Fase 1; cada mapa se confirma antes de implementar su página.

## Portada `/` (Fase 3, implementado el 21-dic)

77 elementos declarados, 77 registrados, 0 por selector heredado. Duraciones y desplazamientos de los tokens (móvil más corto).

| # | Sección | Implementado |
|---|---|---|
| 1 | Hero | H1, botones y microcopia quietos al 100 %. Columna en `sequence`: eyebrow, lead, insignia y pruebas `subtle`; tarjeta de consulta `fade`; visual de escritorio `fade`. Entrada al cargar desde opacidad .35 |
| 2 | Decades of Credit Leadership | Grupo, 4 cifras `rise`; sin contadores |
| 3 | `#goal-selector` | Intro `sequence` (eyebrow `subtle`, H2 `editorial`, p `rise`); tarjeta izquierda `rise`; 4 tarjetas en grupo `rise` |
| 4 | `#personalized-strategy` | Intro `sequence`; imagen `fade`; 3 pasos en `sequence` `rise` |
| 5 | `#financial-journey` | Intro `sequence`; 5 etapas en grupo `rise` (antes `data-reveal` sin valor) |
| 6 | `#authority-proof` | Intro `sequence`; reseñas, vídeo y foto `fade`; 4 credenciales en grupo `rise` |
| 7 | `#solutions-architecture` | Intro `sequence`; 3 cabeceras de capítulo `subtle`; 9 tarjetas `rise` por fila; menú pegajoso sin tocar |
| 8 | `#founder-section` | Foto `media`; intro y columna de texto en `sequence`; cita, texto y chips `rise` |
| 9 | `#client-proof` | Intro `sequence`; tarjeta de vídeo, columna derecha y `#google-reviews` `fade`; nada dentro de YouTube |
| 10 | What to expect + OnceHub | Estático |
| 11 | `#faq` | Intro `sequence`; lista como un bloque `fade`; enlace «Speak with an Advisor» estático |
| 12 | `#consultation-booking` | Línea superior `line`; columna de contenido como un bloque `rise` (CTA y lista legal llegan con el texto); figura `fade` |

Diferencias con la propuesta: en móvil el hero también anima eyebrow y lead (6 px, 250 ms), no solo las pruebas; `#personalized-strategy` usa `fade` en la imagen en vez de `media` (su contenedor no recorta).

## Plantilla de servicios (9 rutas) y How it works (Fase 4, implementado el 21-dic)

Sin coreografía nueva: se anima lo mismo que antes, ahora declarado y con los tokens premium.

| Bloque | Antes (selectores heredados) | Ahora |
|---|---|---|
| Hero e ilustración | `artwork.*` | Igual; `--art-ease` lee `--motion-ease` |
| Escenas «How we work» y etapas | `service-template.*` | Igual; `--st-ease` lee `--motion-ease` |
| Alcance (4 tarjetas) | `rise` con retraso global 0–240 ms | Grupo `rise` por fila (0/80, 0/80); en móvil sin espera |
| Vídeo de educación | `up` | `fade` |
| FAQ | 6 tarjetas en cascada (9 en HIW) | Un bloque `fade` (como la portada) |
| Relacionados | `up` con retraso heredado de la sección anterior | Grupo `rise` 0/80/160 |
| Foto final | `up`, a veces con 240 ms heredados | `fade` sin espera |

El interruptor global (`?motion=off`, `<html data-motion-off>`) ahora también detiene la ilustración, el bucle ambiental y las escenas.

## Services, About, Reviews, Contact (Fase 5, implementado el 21-dic)

| Bloque | Antes (heredado) | Ahora |
|---|---|---|
| Hero | Migas, etiqueta, **H1**, texto, botones, insignia y foto en cascada 0–400 ms | Etiqueta, texto e insignia `subtle` en secuencia; foto `fade`; H1, migas y botones quietos |
| Intros de sección | `up` 0/80/160 | Secuencia `subtle` / `editorial` / `rise` (como la portada) |
| Tarjetas, equipo, galerías, historias | `up` con retraso global que se arrastraba entre secciones | Grupos `rise` por fila |
| Fotos, mapa, vídeos | `up` | `fade` |
| FAQ (Contact) | 5 tarjetas en cascada | Un bloque `fade` |
| Reservas (Contact) | Estático | Estático |

## Excluidas

Legales, `/booking/manage/`, `404`.
