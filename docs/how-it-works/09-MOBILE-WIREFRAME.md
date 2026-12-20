# 09 · Wireframe móvil (375 / 390)

Experiencia propia, no la de escritorio encogida. Header 56 (se oculta al bajar) + barra superior 28. Barra inferior
57 + safe area (Call · Book Consultation → `#book-consultation`).

```
┌ 375 ───────────────────────────┐
│ Home / How It Works             │
│ ● HOW INTERCREDIT WORKS         │
│ Know where you stand.           │  H1 34/1.1
│ Understand your next step.      │
│ Our credit and debt consulting… │  lead 17
│ [   BOOK A CONSULTATION   ]     │  ancho completo
│ See How It Works ↓              │  enlace 44 de alto
│ [G 5.0 · 76]                    │
│ ┌ ilustración compacta 40:36 ┐  │  panel + Jessica + «Your Next Step»
│ └─────────────────────────────┘  │  (sin side card, sin anillo)
├─────────────────────────────────┤
│ FIND YOUR STARTING POINT        │
│ Where would you like to start?  │
│ 01 Improve My Credit        ▾   │  <details> por objetivo: título visible,
│ 02 Resolve My Debt          ▾   │  al abrir: texto + enlaces de servicio.
│ 03 Protect & Understand     ▾   │  (en móvil la lista entera ocuparía 3 pantallas)
│ 04 Build Credit in the U.S. ▾   │
│ Not sure? Book a consultation → │
├─────────────────────────────────┤
│ THE INTERCREDIT PROCESS         │
│ ①┬ Review                       │  timeline vertical: nodo + línea de ruta
│  │ copy · takeaway              │
│  │ [mini-ilustración 16:9]      │  versión compacta del estado del panel
│ ②┼ Strategy …                   │
│ ③┴ Guidance …                   │
│ [No generic package…]           │
│ [   BOOK A CONSULTATION   ]     │
├─────────────────────────────────┤
│ [vídeo 16:9 fachada] [ES]       │
│ MEET THE FOUNDER · texto        │
├─────────────────────────────────┤
│ What to expect                  │
│ tarjeta «Your next step» ARRIBA │  lo práctico primero
│ How it works 1–4                │
│ Helpful to have ready           │
│ Choosing a length (3 filas)     │
├─────────────────────────────────┤
│ Evidence: carrusel 1,2 tarjetas │  scroll-snap horizontal, con indicador
│ FAQ (acordeón)                  │
│ Booking: título, 3 datos,       │
│ derechos, widget (orden móvil   │
│ del split: datos → calendario)  │
│ Cierre                          │
└─────────────────────────────────┘
```

## Reglas móviles

- **Sin contenedores con scroll interno para leer el proceso.** El único scroll horizontal es el carrusel de evidencias,
  con alternativa (todas enlazan a páginas completas).
- Mini-ilustraciones del proceso: la misma composición en modo `compact` (ya soportado por el sistema), una por paso,
  `loading=lazy`, sin animación continua.
- Tap targets ≥ 44. Enlaces de servicio en Starting point como filas de 48.
- Barra inferior: se aparta cuando `#book-consultation` está en pantalla (comportamiento existente de `site.js`);
  verificar que no tapa el botón fijo del widget (`.bws-dock`) ni las casillas.
- Teclado virtual: el widget gestiona su dock; la página no añade elementos fijos propios.
- 375×548 (iPhone SE con barras de Safari): el H1 y el CTA primario caben sin desplazar (34 px × 2 líneas + lead de 4
  líneas + botón ≈ 430 desde el borde superior del contenido). Medir con el método de NOTAS en la implementación.
- Safe areas: nada nuevo fijo; la barra inferior ya respeta `env(safe-area-inset-bottom)`.
- Reduced motion: todas las ilustraciones en su estado final.
