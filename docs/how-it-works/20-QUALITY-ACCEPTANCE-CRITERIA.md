# 20 · Criterios de calidad y aceptación

La página se da por terminada cuando **todas** las puertas pasan sobre `dist` (nunca sobre `npm run dev`) y se
documenta lo que no se pudo verificar. Esperar a estados, no a milisegundos.

## 1. Puertas automáticas

| Puerta | Comando | Umbral |
|---|---|---|
| Build | `npm run build` → commit → `npm run check` | Sin errores; motion-check igual a HEAD; booking-check (incluido en `check`): un `[data-booking-widget]` por página |
| Header | `npm run e2e:header` | 17/17 |
| Analítica | `npm run e2e:analytics` | 7/7 + caso de la página nueva |
| Página | `npm run e2e:hiw` (script nuevo, HIW-019) | Todo en verde en Chromium |

## 2. Rendimiento (Core Web Vitals, móvil simulado 4G lento)

- LCP ≤ 2,5 s · CLS ≤ 0,05 · INP ≤ 200 ms · TBT ≤ 200 ms.
- Elemento LCP = H1 o panel del hero, **nunca** el recorte de Jessica (entra a ≤ 300 ms; trampa conocida, ver
  gráficos de servicios).
- JS nuevo de la página ≤ 6 KB gzip; imágenes nuevas ≤ 120 KB en total sobre el pliegue.
- Iconos de la ilustración en SVG en línea (no fuente de iconos: causó CLS 0,058).

## 3. Accesibilidad (WCAG 2.2 AA, revisión manual + axe)

- Un H1; jerarquía H2/H3 sin saltos; landmarks; enlace «saltar al contenido».
- Contraste ≥ 4,5:1 en texto y en el aviso de derechos; ≥ 3:1 en bordes de controles.
- Pestañas del proceso con el patrón ARIA tabs (flechas, Inicio/Fin); foco visible en todo.
- Animaciones: botón de pausa (2.2.2); `prefers-reduced-motion` = estado final sin movimiento.
- Objetivos táctiles ≥ 24×24 px (2.5.8), CTA ≥ 44 px de alto.
- Vídeo con título accesible e idioma indicado («In Spanish»).
- Sin JS: todo el contenido legible y el CTA lleva a `/contact-us/#book-consultation`.

## 4. Primera pantalla (método de NOTAS)

| Viewport | Debe verse sin desplazar |
|---|---|
| 1440×900 | H1, lead, CTA principal, ilustración completa |
| 390×844 | H1, lead, CTA principal |
| 375×548 | H1 y CTA principal (la ilustración puede quedar debajo) |

## 5. Contenido y cumplimiento

- Ningún `[APPROVAL]` ni `[NEW]` queda en el HTML.
- No aparece «free», «no cost», «no obligation», «guarantee» (salvo en negación), «fix your credit», «remove
  negative items», cifras de años ni de resultados sin fuente.
- Aviso de resultados junto a reseñas y vídeos; frase de derechos antes del widget.
- NAP idéntico al del footer y al del schema.
- Casillas del widget con el texto literal de 00-CONTEXTO; ninguna premarcada; `marketingOptIn` nunca true.

## 6. Privacidad y analítica

- `dataLayer` revisado en una reserva de prueba: sin nombre, correo, teléfono, nota, elección de Starting point ni
  `event_id`.
- GTM solo carga tras el consentimiento y solo en www.
- YouTube no se contacta antes del clic.

## 7. SEO

- `200`, canonical propio, `index,follow` (el prototipo es `noindex`), en el sitemap.
- Rich Results Test sin errores (BreadcrumbList y FAQPage si aplica).
- Enlace interno desde header, footer y portada.

## 8. Lo que no se puede verificar desde el contenedor (declararlo siempre)

Dispositivos reales (iPhone SE/Safari, Android), lector de pantalla real (VoiceOver/TalkBack), miniaturas de YouTube
(i.ytimg.com bloqueado aquí), comportamiento en producción y previews de Vercel (*.vercel.app no accesible).
