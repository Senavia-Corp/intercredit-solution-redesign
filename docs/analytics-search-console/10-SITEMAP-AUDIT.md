# 10 · Sitemap y robots.txt

## Antes (producción actual)
- `/sitemap.xml` → 404. `/robots.txt` → 404. Sin canonical en ninguna página.

## Ahora (generado por `npm run build`)
- `dist/sitemap.xml`: 16 URL, todas en www, con barra final, solo páginas indexables (sin `noindex`). Sin `lastmod` (el build no conoce fechas reales de edición; mejor sin dato que con uno falso).
- `dist/robots.txt`:
```
User-agent: *
Disallow: /booking/manage/
Disallow: /admin/

Sitemap: https://www.intercreditsolution.com/sitemap.xml
```
- Fuera del sitemap: `/404.html`, `/booking/manage/`, `/admin/`.

## Validación automática (checks/analytics.e2e.mjs)
- Cada `<loc>` existe en dist, no tiene `noindex` y su canonical es idéntico al `<loc>`.
- robots.txt apunta al sitemap y bloquea las rutas privadas.

## Pendiente
- No hay `/es/` todavía: cuando exista, añadir hreflang y las URL en español al sitemap.
- Enviar el sitemap en GSC tras el despliegue (09).
