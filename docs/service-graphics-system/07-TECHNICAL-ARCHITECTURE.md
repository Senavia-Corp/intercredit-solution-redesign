# 07 — Arquitectura técnica

## Tecnologías evaluadas

| Opción | Calidad visual | Peso | Rendimiento | Mantenimiento | Responsive | Reutilización | Accesibilidad | Decisión |
|---|---|---|---|---|---|---|---|---|
| **A. HTML + CSS (+ WAAPI si hiciera falta)** | Alta: texto nítido, foto real, sombras CSS | ~6 KB gzip | Compositor (transform/opacity) | El mismo stack del sitio (Tailwind + CSS plano) | Container queries | Configuración por datos | Texto real oculto con `role="img"` + `aria-label` | **Elegida** |
| B. SVG | Muy buena para iconos y trazos | Bajo | Bueno | Bueno | Bueno | Medio | Igual | **Combinada**: iconos, anillo, ala y conector |
| C. GSAP | Igual que A | +25–70 KB | Bueno | Dependencia nueva; el sitio no la usa | — | Bueno | Igual | Descartada: no aporta nada que CSS no haga aquí |
| D. Rive | Muy alta para vector | Runtime +80–150 KB (WASM) | Canvas | Editor aparte | Artboard fijo | Buena | Canvas opaco a lectores | Descartada: no maneja bien fotografía y pesa |
| E. Lottie | Alta para vector | +60 KB runtime + JSON | Variable | Export de After Effects | Escalado | Media | Igual que D | Descartada: fotografía real pierde calidad |
| Vídeo | Fiel | 300 KB–1 MB | Decodificación | Re-render por cambio | Un vídeo por formato | Nula | Necesita control y alternativa | Descartada |

El sitio ya tenía `motion.css` / `motion.js` (revelado al hacer scroll con `IntersectionObserver`, sin
librerías). El sistema sigue ese patrón.

## Componentes (`scripts/service-artwork.mjs`)

El sitio es HTML estático generado por `scripts/build-pages.mjs`, sin framework; los componentes son
funciones que devuelven HTML.

| Componente | Función | Responsabilidad |
|---|---|---|
| ServiceHeroArtwork | `serviceHeroArtwork(config, opts)` | `<figure role="img">`, ensambla capas, botón de pausa |
| ArtworkStage | `.ic-stage` / `.ic-board` | Contenedor con `container-type`, artboard con `aspect-ratio` y unidad em |
| MainInterfacePanel | `mainInterfacePanel(panel)` | Ventana con carril, cabecera, etiqueta y bloques (`factors`, `history`, `steps`, `skeleton`) |
| FloatingCard | `floatingCard(card)` | Tarjeta con icono, título, lista, indicador o nota; variante `accent` |
| HumanCutout | `humanCutout(human)` | Disco de color + WebP transparente con `srcset` |
| AmbientShape | `ambientShape(shape)` | `glow`, `ring`, `wing` (logo), `dots` |
| AnimatedIndicator | `animatedIndicator(ind, at)` | `bar` (pista de revisión + estado), `dots`, `segments`, `check` |
| DecorativeIcon | `decorativeIcon(name)` | 16 iconos SVG propios |
| MotionSequence | datos `at` + `motion` | Cada elemento declara inicio y familia; `artwork.css` lo reproduce |

## Configuración de un servicio

```js
artworks['credit-repair'] = {
  id, concept, name, description,          // description = aria-label de la figura
  ambient: [{ type, place, compact, at, motion }],
  panel: { place, compact, layout, title, tag, rail, railActive, blocks: [...] },
  cards: [{ id, variant, icon, title, items | indicator | note, place, compact, at, motion, z }],
  human: { src, srcset, sizes, width, height, place, compact, at, z },
  connectors: [{ place, box, d, at }],
  badges: [{ place, compact, icon, at }],
}
```

`place` = geometría ancha, `compact` = geometría móvil, `compact: false` = no aparece en móvil.
Colores: solo los tokens `--art-*` de `artwork.css`. Duración total: `SEQUENCE_MS` en `artwork.js`.

## Integración

- `servicePage()` busca `artworks[service.slug]`. Si existe: `hero({ artwork, meta })` usa columnas
  `45fr / 55fr`, sin foto de fondo (clase `.ic-hero`), y añade `artwork.css`, `artwork.js` y el
  `preload` de la foto solo en esa página. Si no existe, el hero queda como estaba (con «At a glance»).
- `page()` acepta `head` para esos tres recursos.
- No se toca el header, el menú ni la barra móvil (los lleva el PR #3).

## Comportamiento (`dist/assets/artwork.js`, 2,3 KB)

1. Fuera de pantalla → `data-offscreen` pausa todas las animaciones.
2. Primer avistamiento → a los 8,2 s pone `data-ambient="on"`.
3. Botón: `data-state="static"` (final, sin movimiento) o lo quita (reproduce de nuevo).
4. Evento `artwork:restart` para la página de revisión.

Sin JS: la secuencia CSS se reproduce una vez y queda en la composición final.

## Página de revisión

`node scripts/build-artwork-preview.mjs` → `docs/service-graphics-system/preview/index.html`, un único
archivo (CSS, JS, fotos y capturas en línea), `noindex`, fuera de `dist/`: nunca se despliega.
