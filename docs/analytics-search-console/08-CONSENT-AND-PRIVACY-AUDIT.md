# 08 · Consentimiento y privacidad

> **Cambio del 23-dic-2026 (Sebastian): Analytics activo desde que abre el sitio y sin barra al entrar (opt-out).** GTM carga salvo que
> `ic_consent_v1` sea `denied`; el panel solo se abre con «Cookie settings» en el pie, donde se puede desactivar. Quien ya había
> rechazado sigue sin analítica. Los anuncios siguen siempre denegados. Lo de abajo describe el modelo anterior (opt-in).

## Modelo implementado: opt-in (Consent Mode v2, modo básico). Aprobado por Sebastian el 19-dic-2026
- Por defecto todo denegado salvo security_storage. **GTM no se descarga** hasta que el usuario pulsa «Allow analytics».
- Banner fijo abajo («Allow analytics» / «Decline»), enlace a la política de privacidad, botón «Cookie settings» en el footer para cambiar de opinión.
- La elección se guarda en `localStorage.ic_consent_v1` (no es una cookie).
- Al retirar el consentimiento: `gtag('consent','update',{analytics_storage:'denied'})` y se borran las cookies `_ga` y `_ga_*`.
- Anuncios: ad_storage, ad_user_data y ad_personalization **siempre denied**; ads_data_redaction activado.
- Evidencia: `evidence/consent-banner-375.jpg`, `evidence/consent-banner-1440.jpg`.

### Alternativa (no implementada)
Aviso con opt-out (habitual en EE. UU.: cargar GA4 por defecto y permitir rechazar). Mide más tráfico, pero es más débil ante leyes estatales y no cambia lo que dice la política de privacidad. Descartada: Sebastian eligió opt-in el 19-dic-2026.

## Lo que no se envía nunca (§15 de la especificación)
| Dato | Cómo se evita |
|---|---|
| Nombre, correo, celular, nota | El widget no los pone en el dataLayer; analytics.js no lee formularios |
| Id de reserva, token, URL de gestión | GTM no reenvía `event_id`; la página de gestión no carga analítica; redacción de parámetros en GA4 |
| Parámetros de URL sensibles | Redacción de 29 claves en GA4 + `link_path` sin query ni hash |
| Correo en cualquier campo | Redacción de correo de GA4 |
| Texto libre | La lista blanca solo admite valores `[a-z0-9_]` |

## Rutas excluidas
`/booking/manage/` (sin GTM, sin dataLayer, sin banner; `Disallow` en robots), `/admin/` (redirección al motor; `Disallow`).

## BLOCKERS para producción
1. ~~**La política de privacidad no menciona Google Analytics ni cookies.**~~ Resuelto el 20-dic: párrafos «Google Analytics» y «Your choice» en Cookies and Tracking. Hay que añadir un párrafo (qué se mide, proveedor Google, cookies `_ga`, cómo retirar el consentimiento con «Cookie settings», retención). Es texto legal: lo aprueba Sebastian (y el abogado). Aquí no se cambió.
2. ~~Decisión del modelo de consentimiento~~: resuelta (opt-in).

## No verificado
- Solapamiento real del banner con el botón de UserWay en móvil (las pruebas bloquean UserWay).
- Lector de pantalla sobre el banner.
