# 09 · Search Console

| Punto | Resultado | Estado |
|---|---|---|
| Propiedad | sc-domain:intercreditsolution.com (dominio, verificada por DNS) | PASS |
| Duplicados | No se creó ninguna propiedad nueva | PASS |
| Registros DNS de verificación | No se tocaron | PASS |
| Permiso de la cuenta de Senavia | Ve la propiedad, **no es propietaria** («Debes tener permisos de propietario») | BLOCKED |
| Resumen | «Procesando datos» (propiedad recién creada) | PENDING |
| Sitemaps enviados | Ninguno | PENDING (tras el despliegue) |
| Vínculo con GA4 | No existe; el selector de GA4 no lista el dominio | BLOCKED |
| Inspección de URL | No hecha (el sitio nuevo no está en producción; inspeccionar el viejo no sirve) | PENDING |

## Dominio canónico
- Canónico: **https://www.intercreditsolution.com/** (con barra final, `trailingSlash` en Vercel).
- El apex redirige a www conservando la ruta (comprobado en producción). Los hosts que no son www reciben `X-Robots-Tag: noindex` (vercel.json).
- Ahora cada página indexable lleva `<link rel="canonical">` y `og:url` a www. Antes no había ninguno.

## Pasos tras el despliegue (en este orden)
1. La clienta añade la cuenta de Senavia como Propietario (o hace ella los pasos 2 y 4).
2. Sitemaps → enviar `https://www.intercreditsolution.com/sitemap.xml`.
3. Inspección de URL de: `/`, `/services/`, `/services/credit-repair/`, `/services/debts-negotiation/`, `/about-us/`, `/contact-us/`. Una sola solicitud de indexación por URL. Nunca `/booking/manage/`.
4. GA4 → Vínculos de productos → Search Console → elegir el flujo web.
5. A los 7–14 días: Páginas (indexación), Rendimiento, Experiencia, Acciones manuales y Seguridad.
