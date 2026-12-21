# 06 · QA responsive y accesibilidad

Todo medido sobre `dist/` servido en local (http-server), Chromium de Playwright, `deviceScaleFactor:1`. Las capturas
esperan a que todas las imágenes estén `complete` y a que ningún elemento siga en `motion-pending`/`motion-revealing`.

## Medidas (después)
| Ancho | Vídeo | Foto | Alto sección | `scrollWidth` = ancho | Errores consola |
|---|---|---|---|---|---|
| 320 | 286×161 | 286×215 | 2180 | sí | 0 |
| 360 | 326×183 | 326×245 | 2139 | sí | 0 |
| 390 | 356×200 | 356×267 | 2130 | sí | 0 |
| 400 | 366×206 | 366×275 | 2119 | sí | 0 |
| 430 | 396×223 | 396×297 | 2121 | sí | 0 |
| 768 | 398×224 | 298×224 | 1481 | sí | 0 |
| 820 | 428×241 | 320×240 | 1500 | sí | 0 |
| 1024 | 531×298 | 397×298 | 1368 | sí | 0 |
| 1280 | 677×381 | 507×380 | 1415 | sí | 0 |
| 1440 | 677×381 | 507×380 | 1421 | sí | 0 |
| 1536 | 677×381 | 507×380 | 1424 | sí | 0 |
| 1920 | 677×381 | 507×380 | 1432 | sí | 0 |
| 2560 | 677×381 | 507×380 | 1432 | sí | 0 |

Orden en móvil: titular y entradilla → reseñas de Google → vídeo → descripción → foto → credenciales.

## Funcional (1440 y 390, con y sin movimiento reducido)
- Clic en el play → se crea el `<iframe>` `youtube-nocookie.com/embed/ojGcpgtuOIk?autoplay=1…` ✔
- Enlaces: Google (`share.google/…`, 48 px de alto), play (área completa del vídeo), «Watch all four segments»
  (`/about-us/#media`, 44 px) ✔
- Sin 404 locales; 0 errores de consola propios (UserWay y YouTube bloqueados en la prueba).
- Animaciones: los 9 elementos registrados terminan con opacidad 1, con y sin `prefers-reduced-motion`.
- Header nuevo y barra inferior: la sección no fija nada ni usa `position:sticky`; el ancla depende de
  `scroll-padding-top` global. No se probó contra las ramas del header y del héroe (no están en GitHub).

## Accesibilidad (WCAG 2.2 AA, comprobado a mano)
- Encabezados: un `h2` (sección con `aria-labelledby`), `h3` para el vídeo y cada credencial. El `h2` se lee «Credit
  guidance should be backed by more than promises.» con su espacio.
- Teclado: Tab recorre reseñas → play → segmentos, con el anillo `#70d8c8` del sitio (en el play, dentro del marco).
- Decoración: `.ax-bg`, iconos y esquinas son `aria-hidden` o pseudoelementos.
- Contraste sobre #0B1720: texto blanco 75 % ≈ 10,5:1; meta 65 % ≈ 8,1:1; etiquetas #70d8c8 ≈ 10,7:1; gradiente del
  titular #20B4E5 ≈ 7,5:1 y #9EB342 ≈ 7,8:1.
- Objetivos táctiles ≥ 44 px.

## No verificado
Dispositivos reales (iPhone/Android/Safari), lector de pantalla real, la miniatura real de YouTube (el contenedor no
llega a `i.ytimg.com`), producción y el preview de Vercel (no se desplegó).
