# 15 · Plan de seguimiento

## Primera semana tras publicar GTM
- Día 0: Vista previa de GTM en producción + DebugView: page_view único, eventos de contacto, consentimiento.
- Día 1: GA4 Tiempo real: tráfico solo de www (site_env=production). Si aparece tráfico de *.vercel.app, revisar.
- Día 1–3: primera reserva real → marcar booking_complete como evento clave.
- Día 7: Search Console (Páginas, Sitemaps) y GA4 (Adquisición, Eventos).

## Mensual
| Qué | Dónde | Alarma |
|---|---|---|
| page_view duplicados | GA4, vistas por sesión | > 2× lo normal |
| Datos personales en URL | GA4 Explorar, page_location con «@» o dígitos largos | cualquiera |
| booking_complete vs reservas del motor | GA4 vs panel del motor | diferencia > 20 % (parte es consentimiento rechazado) |
| Tasa de aceptación del banner | consent_update en Vista previa / proporción de sesiones | < 30 % → revisar texto |
| Cobertura de indexación | GSC Páginas | páginas del sitemap no indexadas |
| Errores 404 | GSC + GA4 page_type=not_found | aumento |

## Exploraciones a crear con datos reales
1. Embudo de reservas (07) por dispositivo y cta_location.
2. Contacto por canal (phone/email/booking) y page_type.
3. Páginas de servicio: vistas → booking_cta_click.

## Alertas personalizadas GA4 (después de 2 semanas con datos)
- booking_complete = 0 en 3 días laborables.
