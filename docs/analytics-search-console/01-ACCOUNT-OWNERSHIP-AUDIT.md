# 01 · Auditoría de cuentas y propiedad

Fecha: 19-dic-2026. Revisado en el navegador con la sesión de Google de Senavia. Sin cambios de permisos.

| Recurso | Identificador | Quién lo ve / es dueño | Estado |
|---|---|---|---|
| Cuenta GA4 | «Intercredit Solution» · 421584505 | Cuenta de Senavia con acceso de edición | PASS |
| Propiedad GA4 | «Intercredit Solution» · 571073499 · sector Finanzas | Ídem | PASS |
| Flujo web | «Intercredit Solution» · https://www.intercreditsolution.com/ · stream 16587089808 | Ídem | PASS |
| Measurement ID | G-1G52C47BTK | — | PASS (aún sin datos recibidos) |
| Google tag del flujo | GTM-PSCDNZ88 (Google tag «actualizada» a contenedor, destino G-1G52C47BTK) | Gestionado desde GA4; no aparece en la lista de cuentas de GTM | NO SE INSTALA (duplicaría page_view) |
| Cuenta GTM | «Intercredit Solution» · 6439227023 | Creada por la cuenta de la clienta | PASS |
| Contenedor GTM | GTM-MPLLV5F6 · 328660111 · «www.intercreditsolution.com» · Web | Versión 1 «Empty Container» publicada el 19-dic por la cuenta de la clienta | CONTENEDOR PRINCIPAL |
| Search Console | sc-domain:intercreditsolution.com (propiedad de dominio) | La cuenta de Senavia la ve, pero **no es propietaria** | BLOCKED para vincular y enviar sitemap |
| Google Ads | — | No auditado ni tocado (fuera de alcance; prohibido activar) | NOT APPLICABLE |

## Decisión: un solo contenedor
- Se usa **GTM-MPLLV5F6** (cuenta de la clienta, vacío, editable).
- **GTM-PSCDNZ88 no se instala**. Es la etiqueta de Google del flujo; cargarla junto a GTM-MPLLV5F6 enviaría dos page_view. No se elimina (lo pide la especificación y no tiene dependencias que lo exijan).
- No se crearon propiedades, flujos ni contenedores nuevos.

## Pendiente de la clienta (BLOCKED)
1. En Search Console (propiedad de dominio) añadir la cuenta de Senavia como **Propietario**, o hacer ella misma el vínculo GA4↔GSC desde GA4 → Administrar → Vínculos de productos → Search Console.
2. Confirmar quién queda como administrador de GA4 y GTM tras la entrega (recomendado: clienta como administradora, Senavia como editor).

## Datos personales
Los correos de las cuentas no se copian en este repositorio.
