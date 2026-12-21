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

## Plantilla de servicios (9 rutas) y How it works

Sin coreografía nueva. Leer `--motion-ease` y duraciones de `motion.css`; hacer visible la ilustración del hero sin JS; evitar revelados duplicados con las escenas.

## Services, About, Reviews, Contact

Migrar el `data-reveal` vacío a variantes (`editorial` en intros, `media` en fotos, grupos en listas). About: reducir los 43 objetos.

## Excluidas

Legales, `/booking/manage/`, `404`.
