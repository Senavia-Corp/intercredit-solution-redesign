# 17 · Entrega a producción

Nada de esto se ha desplegado ni publicado. Cada paso de producción necesita el OK explícito de Sebastian.

## Antes de desplegar
1. Sebastian decide el modelo de consentimiento (recomendado: opt-in, ya implementado).
2. Sebastian (y el abogado) aprueban el párrafo de Google Analytics y cookies para la política de privacidad; se añade en `scripts/content/privacy-policy.html` y se regenera dist.
3. Fusionar PR #2 (feat/booking-propio) y esta PR sobre él; el motor va antes que el sitio (regla del proyecto).

## Despliegue (orden)
1. Motor de citas en producción (runbook del motor).
2. Sitio: workflow «Deploy to production» desde main (`npm run check` + `vercel deploy --prod`).
3. Comprobar en www: `/robots.txt`, `/sitemap.xml`, canonical, banner.

## GTM (después del despliegue)
1. GTM → GTM-MPLLV5F6 → Vista previa con `https://www.intercreditsolution.com/`; aceptar el banner.
2. Ver: Google tag una vez, eventos de contacto, sin etiquetas antes de aceptar.
3. GA4 DebugView: page_view con page_type y language; sin parámetros extraños.
4. Si todo pasa: **Enviar → Publicar** con nombre «v2 GA4 base + eventos» (con OK de Sebastian).
5. Revertir: volver a publicar la versión 1 «Empty Container».

## Search Console (después del despliegue)
Ver 09 y 12: propietario, sitemap, inspección de 6 URL, vínculo GA4.

## GA4
- Marcar booking_complete como evento clave cuando llegue.
- Decidir retención de eventos (2 → 14 meses recomendado).

## Previews
Los previews de Vercel no cargan GTM. Para probar en un preview: añadir `?ic_analytics=preview` (queda en la pestaña con sessionStorage) y usar Vista previa de GTM; el Google tag no dispara porque site_env=preview.
