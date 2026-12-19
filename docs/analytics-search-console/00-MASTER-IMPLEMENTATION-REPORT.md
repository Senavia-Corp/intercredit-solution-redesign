# 00 · Informe maestro: GA4, GTM y Search Console

InterCredit Solution · 19-dic-2026 · Rama `claude/project-thread-7vvhf7` (sobre `feat/booking-propio`, PR #2).

## Recomendación: **CONDITIONAL GO**
El código puede fusionarse y desplegarse con el sitio: es inofensivo sin GTM publicado y no carga nada de Google sin consentimiento. **No publicar GTM** hasta cumplir las 4 condiciones:
1. Párrafo de Google Analytics y cookies en la política de privacidad (FAIL hoy; texto legal).
2. Decisión de Sebastian sobre el modelo de consentimiento (implementado: opt-in).
3. Sitio desplegado en producción (después del motor) y prueba con Vista previa de GTM + DebugView.
4. Acceso de propietario en Search Console (para sitemap y vínculo con GA4).

## Resumen del checklist (16-FINAL-QA-CHECKLIST.md)
PASS 14 · FAIL 1 · PENDING 4 · BLOCKED 1 · NOT APPLICABLE 1 (21 puntos).

## Qué se hizo
**Cuentas (01, 02)**
- GA4 571073499 / G-1G52C47BTK auditado. Contenedor principal: GTM-MPLLV5F6. GTM-PSCDNZ88 (Google tag del flujo) no se instala para no duplicar.

**GA4 (03)**
- Zona horaria → Nueva York. Medición mejorada reducida a páginas vistas, desplazamientos, clics salientes y descargas. Redacción de correo y de 29 parámetros de URL. 6 dimensiones personalizadas. Signals, Ads y datos de usuario siguen apagados.

**Código del sitio (04, 08, 10)**
- `dist/assets/analytics.js`: `trackEvent` con lista blanca, banner opt-in, «Cookie settings» en el footer, eventos de contacto, navegación, menús, FAQ, reseñas y vídeo.
- `scripts/build-pages.mjs`: Consent Mode v2 en el head, carga de GTM solo con consentimiento y solo en www, canonical y og:url, `sitemap.xml` (16 URL) y `robots.txt`.
- `/booking/manage/` sin analítica. Motor y casillas legales sin tocar. Diseño sin cambios salvo el banner.

**GTM (02, 14)**
- Importadas 6 etiquetas, 7 activadores, 13 variables y 8 carpetas en el espacio de trabajo. **Sin publicar.** Backup: la versión 1 vacía.

**Pruebas (13)**
- `npm run e2e:analytics` 7/7 sobre dist.

## Qué falta y quién
| Pendiente | Quién |
|---|---|
| Modelo de consentimiento | Sebastian |
| Texto de la política de privacidad | Sebastian + abogado |
| Propietario en Search Console | Clienta |
| Despliegue motor → sitio | Sebastian (OK explícito) |
| Vista previa GTM, DebugView, publicar GTM | Senavia tras el despliegue, con OK |
| booking_complete como evento clave | Tras la primera reserva |
| Sitemap, inspección de URL, vínculo GA4 | Tras el propietario y el despliegue |

## No verificado
Producción, dispositivos reales, Safari iOS, lector de pantalla, UserWay real junto al banner, GTM Vista previa, DebugView, eventos del widget en vivo.

## Índice
01 cuentas · 02 GTM · 03 GA4 · 04 dataLayer · 05 matriz de eventos · 06 eventos clave · 07 embudo · 08 consentimiento · 09 GSC · 10 sitemap · 11 indexación · 12 GA4↔GSC · 13 pruebas · 14 backup GTM · 15 seguimiento · 16 QA · 17 entrega · `status-dashboard.html` · `evidence/`
