# 11 — Expansión a los demás servicios

**Implementado el 19-dic-2026** tras la aprobación del diseño por SENAVIA («aprobado el diseño. hacer 1 para
cada pagina de servicio»). Lo construido está en `artworks` de `scripts/service-artwork.mjs` (función
`compose`, dos plantillas en espejo: visual abajo a la izquierda o a la derecha). Fotos y licencias: 04.
La tabla de abajo es el plan original; diferencias con lo construido:

- Fotos: tres personas recortadas (Update Personal Information, Corporate, Fraud Alert) y cinco fotos de
  objetos dentro del círculo (`shape: 'round'`). Las sugeridas `pantalla-credit-check-manos-teclado` y
  `manos-movil-y-tarjeta-credito` no se usaron porque su licencia está sin confirmar.
- Bloque nuevo `events` (lista de actividad con etiqueta de estado, sin fechas ni datos) para Monitoring y Fraud.
- En la plantilla derecha el riel del panel pasa a la derecha, para que la tarjeta lateral tape el riel y no el contenido.
- En móvil, los paneles con pasos (Debt, Corporate, Foreign Investors) muestran solo los pasos y el tablero es más bajo (40×35,5).
- Una foto redonda opaca entra a los 300 ms (con el panel) y no a los 4 s: si no, pasaba a ser el LCP a los ~4,8 s en escritorio.

Plan original: Cada servicio sería un objeto más en
`artworks` (`scripts/service-artwork.mjs`); los componentes, la paleta, la secuencia y la estrategia
responsive no cambian. Fotos: primero el banco; ninguna con licencia sin confirmar.

| Servicio | Concepto | Panel principal | Tarjetas flotantes | Foto sugerida | Historia de animación | Se reutiliza |
|---|---|---|---|---|---|---|
| Update Personal Information in Credit Bureaus | PROFILE DETAILS CHECK | «Personal Information» con nombre, direcciones y contacto en esqueleto; filas con estado «Up to date / To update» | «Address history», «Request sent» (sin plazos) | Manos con documentos (`documentos-y-tarjeta-verde-sobre-madera`, Pexels) en recorte, o persona del banco | Filas → marca «to update» → tarjeta de solicitud | Concept C (informe), `factors` |
| Add Existing Credit Cards to Credit History | CARDS IN YOUR HISTORY | «Credit History» con línea de tiempo de cuentas | «Card on file», «Reported to history» | `contrato-tarjeta-platino` (Pexels) recortado; persona opcional | Las tarjetas se colocan en la línea de tiempo | `history` (puntos), `steps` |
| Debt Negotiation | NEGOTIATION ROADMAP | «Debt Overview» con cuentas en esqueleto, sin cifras | «Talk to creditors», «Payment options» | `apreton-de-manos-sobre-documentos` (Unsplash) como recorte de manos | Cuentas → conversación → opciones | `steps`, conector |
| Negotiation of Collection Accounts in Court | CASE COORDINATION | «Collection Account» con documento y estado del proceso | «Documents ready», «We handle the conversation» | Documentos (sin personas) | Documento → revisión → coordinación | Concept C, `skeleton` |
| Corporate Credit Counseling | BUSINESS CREDIT STRATEGY | «Business Credit Strategy» con la secuencia Review → Identify → Understand → Plan | «Vendor terms», «Advisor notes» | `reunion-tres-personas-oficina` (otra persona del mismo original) | Concept B completo | Concept B |
| Credit Monitoring & Report | MONITORING TIMELINE | «Credit Activity» con eventos por fecha (sin datos) | «Change detected · we let you know», «Monthly review» | `pantalla-credit-check-manos-teclado` recortada a la pantalla | Eventos que llegan → aviso → revisión | `history`, `badge` |
| Fraud Alert Protection | ALERT & RESPOND | «Alerts» con eventos y un escudo | «Unusual inquiry», «You're notified» | `manos-movil-y-tarjeta-credito` recortada | Llega un evento → escudo → aviso | `shield`, `pop` |
| Establishing Credit for Foreign Investors | BUILD CREDIT IN THE U.S. | «Your U.S. Credit Path» con pasos de arranque | «Documents you'll need», «First accounts» | Persona del banco o retrato real del equipo si se aprueba | Pasos del recorrido | `steps` |

## Recursos que ya están

- 16 iconos (`report, factors, history, gauge, accounts, search, chat, calendar, plan, route, insight,
  shield, user, check, pin, dot`); añadir los que falten con el mismo trazo.
- Bloques de panel: `factors`, `history`, `steps`, `skeleton`. Indicadores: `bar`, `dots`, `segments`, `check`.
- Familias de movimiento: `panel, rise, rise-sm, slide-right, slide-left, fade, fade-slow, fade-ring, pop,
  fill, grow, draw, draw-x, disc, rise-photo`.

## Antes de empezar cada uno

1. Reglas de copy (CROA/FTC) de 03 aplicadas al servicio.
2. Foto: banco primero; si hace falta stock nuevo (Unsplash/Pexels), habilitar el acceso de red y
   documentar la URL original.
3. Si se prefiere una persona real del equipo (p. ej. Jessica), elegir una foto sin gesto de celebración.
4. Repetir el QA de 10 en los 11 anchos.
