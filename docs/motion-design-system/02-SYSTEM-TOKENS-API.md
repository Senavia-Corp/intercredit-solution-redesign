# Sistema, tokens y API

## Principios

- Progressive enhancement: el HTML trae todo visible. Solo `motion.js` oculta, y solo lo que está por debajo de la pantalla al arrancar.
- Un solo IntersectionObserver para los revelados (más uno para bloques altos), con `rootMargin` superior de 100000 px: si una ancla, un scroll restaurado o un scroll rápido salta contenido, ese contenido cuenta como visto y se muestra.
- Solo se animan `opacity`, `translate` y `scale`, como propiedades individuales, para no pisar los `transform` existentes.
- Una entrada por elemento, una sola vez. Sin `will-change` permanente.
- Movimiento reducido: nada se oculta ni se anima, también si la preferencia cambia durante la visita.

## Tokens (`dist/assets/motion.css`, única fuente)

| Token | Escritorio | Móvil (≤767 px) | Uso |
|---|---|---|---|
| `--motion-ease` | `cubic-bezier(.22,1,.36,1)` | igual | Todo |
| `--motion-micro` | 180ms | 150ms | Hover y foco |
| `--motion-dur-fast` | 350ms | 250ms | `subtle` |
| `--motion-dur-fade` | 400ms | 300ms | `fade` |
| `--motion-dur-standard` | 550ms | 400ms | `rise`, `line` |
| `--motion-dur-editorial` | 650ms | 450ms | `editorial` |
| `--motion-dur-media` | 750ms | 500ms | `media` |
| `--motion-shift-subtle` | 12px | 6px | `subtle` |
| `--motion-shift` | 20px | 10px | `rise`, `editorial` |
| `--motion-shift-max` | 24px | 12px | Tope de diseño |
| `--motion-stagger` | 80ms | 50ms | Paso entre elementos de un grupo |
| `--motion-stagger-max` | 240ms | 150ms | Retraso máximo acumulado |
| `--motion-media-scale` | 1.04 | 1.02 | `media` |
| `--motion-load-opacity` | .35 | .35 | Opacidad inicial de lo visible al cargar |

Tokens heredados (`--motion-fast`, `--motion-ui`, `--motion-reveal`, `--motion-distance`) siguen activos para las páginas aún no migradas. Se retiran en la Fase 6, cuando ninguna página use selectores.

## API

| Atributo | Equivale a | Efecto |
|---|---|---|
| `data-reveal="rise"` | Reveal / rise | Opacidad + 20 px (10 en móvil), 550 ms |
| `data-reveal="editorial"` | Reveal / editorial | Opacidad + 20 px, 650 ms. Para titulares H2 |
| `data-reveal="subtle"` | Reveal / subtle | Opacidad + 12 px, 350 ms. Eyebrows y textos cortos |
| `data-reveal="fade"` | Reveal / fade | Solo opacidad, 400 ms |
| `data-reveal="media"` | MediaReveal | Opacidad + escala 1,04 → 1. **Va en la imagen dentro de un marco con `overflow: hidden`**; sin marco pasa a `fade` (`data-reveal-fallback="media"`) |
| `data-reveal="line"` | RevealLine | `scale: 0 1` → `1` desde la izquierda; nunca transparente |
| `data-reveal-group` | StaggerGroup | Retrasos por fila visible: 0, 80, 160… y vuelve a 0 en la fila siguiente. Una columna nunca espera |
| `data-reveal-group="sequence"` | StaggerGroup (secuencia) | Retrasos en orden del documento (eyebrow → H2 → texto) |
| `style="--motion-stagger: 60ms"` en el grupo | — | Paso propio del grupo |
| `data-motion-off` | Desactivar por componente | El elemento y sus hijos quedan estáticos |
| `<html data-motion-off>` o `?motion=off` | Interruptor global | Nada se oculta ni se anima (incluye hover y FAQ) |

Valores desconocidos de `data-reveal` se ignoran. Un `data-reveal` vacío es el modo heredado (páginas internas actuales) y no cambia.

### Reglas de uso

- Nunca en el H1, en el elemento LCP ni en CTAs principales (el script ya ignora el H1).
- Nunca en formularios, calendarios, horarios, mensajes de error, casillas de consentimiento, avisos legales ni botones de envío.
- No anidar: si un ancestro ya se revela, el hijo se ignora.
- Lo visible al cargar hace una entrada corta desde 0,35 de opacidad, nunca desde 0.
- Bloques más altos que el 80 % de la pantalla se revelan cuando su borde superior pasa el 75 % de la pantalla.
- Si un control recibe foco antes de terminar su entrada, se muestra al instante.

### Ejemplo

```html
<section>
  <div data-reveal-group="sequence">
    <p data-reveal="subtle">Eyebrow</p>
    <h2 data-reveal="editorial">Title</h2>
    <p data-reveal="rise">Description</p>
  </div>
  <div class="grid md:grid-cols-3" data-reveal-group>
    <article data-reveal="rise">…</article>
    <article data-reveal="rise">…</article>
    <article data-reveal="rise">…</article>
  </div>
  <figure class="overflow-hidden rounded-card-lg"><img data-reveal="media" …></figure>
  <div class="h-1 brand-gradient-line" data-reveal="line"></div>
</section>
```

### Convivencia con lo heredado

Los selectores actuales de `motion.js` (portada) y el `data-reveal` vacío (internas) se registran primero y se comportan igual que antes. Una página cambia solo cuando su markup declara variantes. Si el hero declara alguna variante, la animación heredada del hero se desactiva y la página manda.

## Demo

`docs/motion-design-system/demo.html`, servida solo por `checks/motion.e2e.mjs` en `/__motion-demo/`. No está en `dist` y no se publica.
