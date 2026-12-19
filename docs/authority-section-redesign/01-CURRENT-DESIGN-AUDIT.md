# 01 · Auditoría del diseño actual — sección de autoridad (Univision)

Fecha: 19-dic-2026 · Base: `feat/booking-propio` (ced7a7b, PR #2) · Medido sobre `dist/` servido en local, Chromium.

## Dónde vive

- **Inicio:** `dist/index.html`, `<section id="authority-proof">` («08 — AUTHORITY PROOF»). El HTML de la portada es
  fuente (el build solo reemplaza header, footer, reseñas y la reserva); esta sección no la toca `build-pages.mjs`.
- **CSS:** `src/site.css`, dos bloques sueltos (líneas ~163–170 y ~340–351 antes del cambio).
- **Animación:** `dist/assets/motion.js` registra `.authority-media` (fade), `.authority-evidence > div` (escalonado) y la
  intro del título (`.space-y-3`). `motion.css` anima `.authority-icon`.
- **Vídeo:** `.testimonial-player[data-youtube]`; `site.js` cambia la miniatura por un `<iframe>` de youtube-nocookie al
  hacer clic (sin cargar YouTube antes de la interacción).
- **/reviews** tiene su propia versión con el mismo titular (foto de oficina, generada en `build-pages.mjs`). **Fuera del
  alcance:** no se tocó.

## Estructura y medidas (antes)

| Ancho | Contenedor | Vídeo (miniatura) | Foto | Alto sección |
|---|---|---|---|---|
| 390 | 356 útil | 356×200 | 356×318 (recortada) | 2108 |
| 768 | 718 útil | 718×404 | 718×318 (recortada a 2,26:1) | 2007 |
| 1024 | 960 útil | 504×284 | 420×540 (recortada a 0,78:1) | 1436 |
| 1280–2560 | `max-w-7xl` = 1280 (1216 útil) | 644×362 | 536×595 (recortada a 0,9:1) | 1445 |

- Rejilla `1.2fr / 1fr`: el vídeo es una tarjeta (miniatura + texto) y la foto una columna alta: **alturas y bordes no
  coinciden** (marco de gradiente desplazado de la foto sobresale 14 px por abajo y a la derecha).
- La foto original es **4:3 (2000×1500)** y se mostraba con `object-fit:cover` en proporciones de 0,78 a 2,26:1:
  en tablet se perdía arriba y abajo; en escritorio, los laterales del plató.
- Cuatro tarjetas idénticas con caja, icono en caja cuadrada y línea superior: lectura cuadriculada.
- Iconos `authority-*.svg`: pictogramas rellenos de 1024 px, de pesos distintos entre sí.
- La etiqueta «FEATURED ON UNIVISION / DESPIERTA AMÉRICA» va encima de la miniatura y el logo de Univision en una placa
  blanca sobre la foto: Univision aparecía dos veces.
- Fondo: dos `filter: blur(130px)` de 560 px (coste de pintado) sobre `ink-950` plano.

## ¿Los márgenes laterales vienen del contenedor o del zoom?

**Del zoom del navegador, sobre todo.** En la captura de Sebastian (3840 px físicos) el contenido mide 1216 px físicos.
A 100 % de zoom en una pantalla de 1920 pt (DPR 2) mediría 2432 px físicos; 1216 corresponde a un **zoom del 50 %**
(ventana efectiva de ~3840 px CSS). A zoom 100 %, en 1920 px el contenido ocupa 1216 de 1920 (63 %), con 352 px por lado,
igual que el resto del sitio (`max-w-7xl` en todas las secciones). No se amplió el contenedor: 1280 está dentro del
rango 1200–1360 y romper la alineación con las secciones vecinas se notaría más que el margen.

## Enlaces, interacción, tracking

- Google: `https://share.google/r0pDAFn96tn37utnz` (pestaña nueva). Segmentos: `/about-us/#media`. YouTube:
  `ojGcpgtuOIk`.
- **No hay analytics en el sitio** (sin gtag, dataLayer, Plausible ni Vercel Analytics en `dist/`), así que no había
  eventos de reproducción que preservar. Se conservan intactos `data-youtube`/`data-title`, que es lo que usa `site.js`.

## Capturas

`screenshots/before/authority-{320…2560}.jpg` (13 anchos) y `produccion-zoom-50-sebastian.jpg` (la captura original).
**Ojo:** el contenedor de pruebas no llega a `i.ytimg.com`; en las capturas la miniatura del vídeo es un recorte de la
captura de Sebastian (por eso lleva la etiqueta antigua «FEATURED…» y un botón de play duplicado dentro de la imagen).
En el sitio real se ve la miniatura de YouTube sin esos añadidos.
