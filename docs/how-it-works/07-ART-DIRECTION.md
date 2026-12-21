# 07 · Dirección de arte — «Your Financial Journey»

## Atributos

Claridad · confianza · profesionalismo · seguridad · cercanía humana · tecnología · orientación personalizada · elegancia.
Mezcla: editorial (titulares grandes, aire, columnas asimétricas) + fintech premium (paneles limpios, datos ilustrativos
sin números) + storytelling (una ruta que avanza) + una persona real.

## Ritmo de fondos (alternancia para que nunca parezca una pila de tarjetas)

| # | Sección | Fondo | Nota |
|---|---|---|---|
| 1 | Hero | Ink `#0B1720` con glow cian arriba-derecha y verde abajo-izquierda | Igual familia que heroes de servicio, composición propia |
| 2 | Starting point | Porcelana `bg-porcelain-50` | Lista editorial, no tarjetas |
| 3 | Process | Blanco con la línea de ruta | Panel ilustrado fijo a la derecha |
| 4 | Advisor | Ink 950 con el ala de marca al 6 % | Banda oscura que «humaniza» |
| 5 | What to expect | Papel `bg-paper-100` | Tabla de duraciones + tarjeta de consulta |
| 6 | Trust | Blanco | Franja de evidencias compacta |
| 7 | FAQ | Porcelana | Acordeón existente |
| 8 | Booking | Papel con borde superior degradado | `bookingCard()` existente |
| 9 | Cierre | Ink, banda baja | Una línea + teléfono |

## Tipografía y color

- Manrope (la del sitio). H1 hero `text-4xl sm:text-5xl lg:text-[56px]`, tracking ajustado; H2 `text-3xl sm:text-4xl`.
- Paleta solo de marca: cian `#20B4E5`, verde `#9EB342`, teal `#1D766E/#2D8F85`, ink `#0B1720`, blancos y grises.
- Degradado de texto sobre fondo claro: `--ic-grad-text-light` (#0B7DA6→#647A1A, aprobado el 19-dic, contraste AA).
- Nada de neón, glassmorphism ni stock genérico de «gente feliz con portátil».

## Línea de ruta (firma del concepto)

- SVG de 1,5 px con degradado cian→verde, `stroke-dasharray` que se dibuja una sola vez al entrar en pantalla.
- Aparece en tres sitios: sale del hero hacia abajo, recorre los nodos 01–02–03 del proceso y termina en la tarjeta de
  la consulta (nodo verde = «your next step»).
- Decorativa (`aria-hidden`). Sin JS se ve dibujada.

## Fotografía

- **Persona real como protagonista:** Jessica Sotolongo (Founder & CEO), retrato `jessica-sotolongo.jpg` recortado en el
  disco del hero (misma técnica rembg que los servicios). Es la persona con la que el visitante puede hablar; su cargo
  está verificado.
- Fotos reales de la oficina (`photo-16xx`) en Advisor y What to expect.
- No hay caras de stock en esta página. Ninguna persona se presenta como cliente salvo los vídeos de clientes reales
  ya publicados (Nataly).

## Iconografía

SVG en línea del sistema (`decorativeIcon`) — no la fuente de iconos en zonas por encima del pliegue (trampa de CLS
documentada). Iconos de servicio del cliente (`/assets/icons/*.svg`) en Starting point.

## Fondos con el símbolo

`authority-mark.svg` (ala del logo) a 5–8 % de opacidad, recortado por el borde, en Advisor y en el cierre. Solo CSS.

## Lo que no se hace

Colección de tarjetas iguales · plantilla SaaS con iconos en círculos · repetir el panel «Credit Profile Overview» ·
animación continua · contadores · puntajes, flechas de subida, «approved», cifras de dinero.
