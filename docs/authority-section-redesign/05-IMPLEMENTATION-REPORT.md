# 05 · Informe de implementación

## Archivos
| Archivo | Cambio |
|---|---|
| `dist/index.html` | Sección `#authority-proof` reescrita (mismo `id`, mismo contenido; `aria-labelledby`). |
| `src/site.css` | Bloque nuevo «08 Authority proof» en el sitio del bloque viejo; borrados los 2 bloques antiguos. |
| `dist/assets/site.css` | Regenerado con `npm run build`. |
| `dist/assets/authority-mark.svg` | Nuevo: ala del logo (decorativo). |
| `dist/assets/icons/authority-line-{record,education,presence,standards}.svg` | Nuevos iconos lineales. |
| `dist/**/index.html` | Solo el `?v=` de `site.css`/`site.js` (lo cambia el build en todas las páginas). |
| `docs/authority-section-redesign/` | Esta documentación y las capturas. |

Sin cambios en `site.js`, `motion.js`, `motion.css`, `build-pages.mjs`, el header, el héroe, la reserva ni los textos
legales. No se borró ningún activo original.

## Estructura
```
section#authority-proof.ax
  .ax-bg (aria-hidden) → luces, ala, eco, trama, grano
  .ax-shell (max-w-7xl)
    .ax-head → .ax-intro.space-y-3 (eyebrow, h2 en 2 spans, entradilla) + a.ax-reviews
    .ax-media (grid 16fr/12fr desde 768)
      p.ax-media-label (placa Univision + texto + línea)
      article.authority-media.ax-video → .ax-frame > .testimonial-player ; .ax-caption (h3, p, meta + enlace)
      figure.ax-photo[data-reveal] → .ax-frame > img 4:3 ; figcaption.ax-caption
    .authority-evidence.ax-creds → 4 × .ax-cred (icono, etiqueta, h3, p)
```

## Multimedia y rendimiento
- Vídeo: sigue siendo una miniatura `maxresdefault.jpg` con `loading="lazy"` y el reproductor de YouTube solo tras el
  clic (`site.js`, sin cambios). `aspect-ratio:16/9` reservado: sin saltos de diseño.
- Foto: mismo `srcset` (1200w/2000w), `sizes` corregido a `(min-width:1024px) 520px, 100vw` (antes pedía 45vw); `width`
  y `height` 2000×1500 + `aspect-ratio:4/3`.
- Decoración solo con CSS + un SVG de 8 KB + un SVG de datos para el grano. Sin `filter: blur` (antes 2 de 130 px).
- `site.css` minificado: de 58,8 KB a 66,4 KB (11,9 → 13,6 KB con gzip, +1,7 KB).

## Ampliación: el mismo fondo en el footer (pedido de Sebastian, 19-dic)
- Solo CSS en `src/site.css` (bloque `.footer-glow` / `.site-footer`): no cambia el markup ni `build-pages.mjs`, así que
  vale para todas las páginas.
- Las dos luces dejan `filter: blur(130px)` y pasan a `radial-gradient`; `::before` pinta el ala del logo al 6 % (5 % en
  móvil) en la zona vacía de la derecha, entre las columnas de enlaces y la línea inferior; `::after` pone la trama de
  columnas y el grano, con máscara radial. Todo con `z-index:-1` dentro de `isolation:isolate`, sin `pointer-events`.
- Capturas: `screenshots/{before,after}/footer-{390,1440}.jpg`. Inicio y /contact-us a 390 y 1440: sin scroll
  horizontal, ningún enlace tapado, 0 errores.
