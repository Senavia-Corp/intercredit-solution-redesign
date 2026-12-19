# 04 — Rendimiento del video

## Archivos

| Archivo | Uso | Resolución | Códec | Peso | Δ |
|---|---|---|---|---|---|
| `hero-background.mp4` | escritorio (sin cambios) | 1280×720 | H.264 Main | 5,03 MB | — |
| `hero-background.webm` | escritorio, respaldo (sin cambios) | 1280×720 | VP8 | 7,56 MB | — |
| `hero-background-mobile.mp4` | **< 1024 px** | 960×540 | H.264 High, CRF 28 | **1,55 MB** | **−69 %** frente al MP4 de 1280 |
| `hero-background-mobile.webm` | < 1024 px sin H.264 | 960×540 | VP9, CRF 38 | 1,76 MB | −77 % frente al WebM VP8 |
| `hero-background-poster.jpg` | todos (sin cambios) | 1280×720 | JPEG | 37 KB | — |

**Calidad:** 960 px cubren un ancho CSS de 390 a 2,5× de densidad; en un iPhone de 3× se escala 1,2×. Comparado
fotograma a fotograma a 1170 px (12 s, caras y texturas): sin diferencia visible.

Comando (reproducible, desde el original):
```
ffmpeg -i hero-background.mp4 -an -vf "scale=960:540:flags=lanczos" -c:v libx264 -profile:v high -level 4.0 \
  -pix_fmt yuv420p -preset slow -crf 28 -g 60 -movflags +faststart hero-background-mobile.mp4
ffmpeg -i hero-background.mp4 -an -vf "scale=960:540:flags=lanczos" -c:v libvpx-vp9 -b:v 0 -crf 38 -row-mt 1 \
  -deadline good -cpu-used 4 -g 60 hero-background-mobile.webm
```

## Estrategia de carga

- `preload="metadata"`: no se baja el archivo entero antes de tiempo.
- El póster (37 KB) se precarga con prioridad alta y es el LCP; el video no compite con él.
- `width`/`height` en el `<video>` y `aspect-ratio` en CSS: el hueco está reservado antes de que llegue nada (CLS).
- `Save-Data` / 2G / movimiento reducido: no se pide reproducción; queda el póster con «Play».
- Fuera de pantalla se pausa (menos CPU y batería; el navegador deja de pedir más datos mientras está pausado).
- **Sin descargas duplicadas** (medido): en cada ancho se pide un solo archivo de video (`hero-background-mobile.mp4`
  bajo 1024, `hero-background.mp4` desde 1024), con peticiones por rangos al mismo archivo.

## Core Web Vitals (laboratorio)

Chromium de Playwright, `dist` servido en local, 3 cargas por caso, mediana. UserWay y el motor de reservas
bloqueados. «Lento» = 1,6 Mb/s, 150 ms de latencia y CPU ×4.

| Caso | LCP antes | LCP después | CLS antes | CLS después | INP antes | INP después |
|---|---|---|---|---|---|---|
| Móvil 390×844, lento | 1876 ms | 1952 ms | 0,013 | 0,009 | 16 ms | 16 ms |
| Móvil 390×844, sin limitar | 156 ms | 156 ms | 0 | 0 | 16 ms | 16 ms |
| Escritorio 1440×900, sin limitar | 176 ms | 212 ms | 0,017 | 0,010 | 24 ms | 24 ms |

- El LCP es el póster en ambos casos. La diferencia de 76 ms en «lento» está dentro del ruido de 3 cargas (la red real
  sale por un proxy para las fuentes de Google). Todos bajo 2,5 s, CLS bajo 0,1, INP bajo 200 ms.
- El INP es de laboratorio: dos pulsaciones sintéticas en el botón de pausa, no interacción real.
- **No hay datos de campo (CrUX / RUM).** Estas cifras no sustituyen a las de usuarios reales; habrá que mirarlas en
  Search Console o Vercel Speed Insights cuando lleve unas semanas publicado.

Scripts: `tests/cwv-lab.mjs <etiqueta> <url>` (CWV), `tests/hero-matrix.mjs` (comportamiento y tamaños). La
medición «antes» se hizo con el `dist` de `ced7a7b` servido en otro puerto.
