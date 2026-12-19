# 04 · Decisiones de diseño

| # | Decisión | Por qué |
|---|---|---|
| 1 | Contenedor `max-w-7xl` (1280) sin cambios | Igual que todas las secciones; el margen de la captura venía del zoom al 50 % (ver 01). |
| 2 | Vídeo y foto en `16fr / 12fr` | Misma altura exacta sin recortar: 16:9 y 4:3 quedan en 677×381 y 507×380 a 1280+. |
| 3 | Foto siempre 4:3 entera | Es la prueba: Jessica y el presentador en el plató, con el rótulo «¡Independízate de tus deudas!». Antes se recortaba hasta 0,78:1. Sin filtros de color. |
| 4 | Titular en dos líneas: «Credit guidance should be» / *«backed by more than promises.»* | El texto no cambia. La segunda línea en Newsreader itálica (ya cargada y usada en el héroe) con el gradiente de marca, como el «clearer financial strategy» del héroe. En < 640 px las dos partes fluyen en línea para no dejar «be» huérfano. |
| 5 | Alineado a la izquierda, no centrado | Patrón del sitio; dos líneas largas centradas se leen peor. |
| 6 | Reseñas de Google en un chip a la derecha del titular (escritorio) y bajo la entradilla (móvil) | Mismo enlace y texto; no se añadieron cifras (5.0 / 76 vienen del build y no se duplican a mano aquí). |
| 7 | Univision una sola vez, en la placa blanca de la etiqueta «Featured on Despierta América» | Antes salía dos veces. Logo original en su placa blanca, sin recolorear. La etiqueta pasa de «Featured on Univision / Despierta América» a «[logo Univision] Featured on Despierta América»: el lector de pantalla lee «Univision, Featured on Despierta América». |
| 8 | Captions comunes bajo las dos piezas (raíl + punto de color) | Cuentan una sola historia; misma escala tipográfica. Bajo la foto: «On the Despierta América set» y una línea descriptiva sacada del `alt` existente. |
| 9 | «Watch all four segments» en la misma fila que «Despierta América · 2019 · In Spanish» | Acorta la columna del vídeo y reduce el hueco frente a la caption de la foto. |
| 10 | Credenciales en un **panel único** con divisores (opción C, «Unified Panel») | Quita las cuatro cajas; 4 columnas en escritorio, 2×2 desde 560 px, 1 columna con icono a la izquierda en móvil estrecho. |
| 11 | Textos de las credenciales sin cambios | Incluido «CRIA & FCRA Alignment / Strict compliance…». Ver «pendiente legal» abajo. |
| 12 | Botón de play 76 px con halo; miniatura con zoom 2,5 % al pasar el ratón | Sutil; todo desactivado con `prefers-reduced-motion`. |
| 13 | Animación: la existente de `motion.js` | Sin JS nuevo: se conservan los ganchos `.authority-media`, `.authority-evidence > div`, `.authority-icon`, y la foto entra con `data-reveal`. |
| 14 | CSS en un solo bloque `#authority-proof` en `src/site.css` | Borra los dos bloques antiguos; no toca el header (inicio del archivo) ni el final del archivo (rama del héroe móvil). |

## Pendiente legal (no se tocó)
«**CRIA** & FCRA Alignment» parece una errata de **CROA** (Credit Repair Organizations Act); «CRIA» no corresponde a
ninguna ley federal de crédito conocida. Además, «Strict compliance…» es una afirmación de cumplimiento. Se dejó tal
cual por la regla de no cambiar textos legales sin autorización: lo decide Sebastian (y el abogado si hace falta).
