# 08 — QA final

## Puertas del sitio

| Puerta | Resultado |
|---|---|
| `npm run build` | verde (`Built 17 pages`, Tailwind) |
| `npm run check` (`motion-check`, compara `dist/index.html` con `HEAD`) | verde tras el commit (antes del commit falla siempre por diseño) |
| `node --check dist/assets/site.js` | verde |
| `tests/hero-matrix.mjs` (22 tamaños + comportamiento + movimiento reducido + Save-Data + anclas) | **ALL CHECKS PASS**, sin errores de consola |
| axe-core en el hero (5 tamaños) | 0 infracciones |
| Escritorio 1440 y 1920 antes/después | idéntico al píxel |

## Criterios de aceptación

| Criterio | Estado | Cómo se comprobó |
|---|---|---|
| Video arriba en móviles | ✓ | matriz: 0 px bajo el header en 320–1023 px |
| Colores naturales y buena visibilidad | ✓ | sin capas bajo 1024; capturas `after/` |
| Título y contenido debajo sobre blanco | ✓ | matriz: fondo `#fff`, H1 `#0B1720` |
| Moderno, limpio, profesional | ✓ a juicio de diseño | capturas; pendiente el visto bueno de Sebastian |
| Proporciones desde 320 px | ✓ | 320×568: video 320×180, H1 en 2 líneas a 30 px, sin desbordes |
| CTA visibles y funcionales | ✓ | anclas medidas (12 px bajo el header); ver nota de la barra en `05` |
| Profundidad vertical razonable | ✓ | hero 18–140 px más corto en móvil |
| Escritorio cinematográfico | ✓ | idéntico al píxel |
| Header nuevo | parcial | sin cambios en el header actual; con el nuevo solo proyectado (`05`) |
| Sin conflictos con la barra inferior | ✓ con nota | no hay solapes de z-index; en 320/360/375 la barra tapa en parte el CTA del hero en la primera pantalla (con el header nuevo, solo en 320×568 y 375×548) |
| Rendimiento y accesibilidad verificados | ✓ en laboratorio | `04`, `06` |
| Pruebas y evidencias documentadas | ✓ | esta carpeta |

## Comportamiento del video (390×844, Chromium)

Arranca solo; pausa manual → etiqueta «Play the office video» e icono `play_arrow`; la pausa se mantiene tras bajar
2000 px, volver, cambiar a 430×932 y abrir y cerrar el menú; play → sigue desde donde estaba (sin reinicio); fuera de
pantalla se pausa y al volver se reanuda; con movimiento reducido y con Save-Data no arranca y «Play» funciona.

## Sin verificar

- Safari iOS, Chrome Android y Firefox en dispositivos reales (WebKit y Firefox no están en el contenedor).
- Lector de pantalla y alto contraste de Windows.
- Datos de campo de Core Web Vitals.
- Producción y vista previa en Vercel: no se desplegó nada.
- Con el header nuevo del otro hilo y el header oculto al bajar: solo proyección.

## Para publicar

1. Revisar y aprobar el diseño (sobre todo el degradado oscurecido del titular y el enlace secundario).
2. Juntar con el header nuevo y repetir `tests/hero-matrix.mjs` y `tests/header-projection.mjs` sin la proyección.
3. Probar en un iPhone y un Android reales (autoplay, pausa, giro).
4. Va detrás del PR #2 (esta rama sale de `feat/booking-propio`). Merge y despliegue solo con el OK de Sebastian.
