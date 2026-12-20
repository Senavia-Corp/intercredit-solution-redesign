# 17 · Revisión de privacidad y cumplimiento

Agent 09 (Privacy & Compliance Reviewer), revisión **independiente** del copy de 10 hecha por un agente aparte que no
vio mis conclusiones (20-dic). **No es asesoría legal**: es una criba de riesgos para el abogado. Citas de normas sin
verificar marcadas como tales.

## A. Bloqueantes antes de publicar (decisiones en 21)

| # | Tema | Riesgo | Qué hace falta |
|---|---|---|---|
| C1 | **¿La consulta es de pago?** (D1: gratis, decidido 20-dic; falta texto del abogado) | **Alto** | CROA 15 U.S.C. §1679b(b) prohíbe cobrar antes de prestar por completo el servicio de reparación de crédito; Florida (Fla. Stat. 817.7005) igual salvo fianza de 10 000 USD + cuenta fiduciaria. La TSR (16 CFR 310.4(a)(2) y (a)(5)) prohíbe cobros por adelantado en reparación de crédito y alivio de deudas vendidos por teléfono, y la excepción de medios generales **no** aplica a esos servicios (310.6(b)(5)). Si «credit counseling» cae en la Parte IV de Florida (817.801+), la tarifa de consulta inicial tiene tope (817.802). **La página no dice «free», «no cost» ni «no obligation» hasta que la clienta y el abogado lo confirmen.** Si es de pago, el precio debe verse antes del botón. |
| C2 | Contrato y derecho de cancelación (D7) | **Alto** | «Explained before you commit» no basta: CROA exige declaración escrita (§1679c), contrato escrito y 3 días hábiles de cancelación (§1679d); Florida 5 días (817.704, no verificado aquí). El copy nuevo lo dice así, pero solo se publica si es lo que InterCredit hace. |
| C3 | Nombres de servicio | Alto / medio | «Negotiation of Collection Accounts **in Court**» puede sugerir representación legal (práctica no autorizada del derecho en Florida si no hay abogado). «Corporate Credit **Counseling**» puede caer en la Parte IV. «Add Existing Credit Cards…» y «Foreign Investors» deben excluir cualquier lectura de venta de tradelines o CPN. **Son nombres ya publicados: no se cambian sin Sebastian y el abogado;** la página los enlaza tal cual. |
| C4 | Presencial vs. remoto (D2) | Medio | Dos afirmaciones contradictorias de formato. Elegir una y alinear el hero de servicios (`build-pages.mjs` `heroMeta`) y la portada. |
| C5 | ¿Quién atiende? (D4) | Medio | Foto de Jessica junto al CTA sugiere que atiende ella. Si no es así: «with a member of our team». |

## B. Cambios aplicados al copy (10) tras la revisión

| Antes | Después | Motivo |
|---|---|---|
| «so you know **exactly** what comes next» | «so you understand your possible next steps» | Certeza excesiva |
| «You'll know what is worth looking at, and what isn't.» | «You'll understand which items may be worth reviewing.» | Sugería que la revisión decide qué es eliminable |
| FAQ 6 «should ever be guaranteed» (pasiva) | «InterCredit does not guarantee any…» + derecho a disputar gratis | Compromiso explícito |
| «…explained before it begins» | contrato escrito + divulgaciones legales + derecho a cancelar (texto del abogado) | CROA §1679c–d |
| «9:00 AM–5:00 PM EST» | «ET» | EST es incorrecto en horario de verano |
| — | «Individual experiences. Results vary and are not guaranteed.» bajo evidencias | Guías de endosos (16 CFR 255.2, no verificado) |
| — | Derechos del consumidor visibles antes del widget | §1679c / guía FTC |
| Aviso con asterisco huérfano | Sin asterisco, antes del widget en el DOM, tamaño de cuerpo, contraste ≥ 4,5:1 | Accesibilidad del aviso |

Se mantienen (aprobados por Sebastian), pero quedan en la lista del abogado: «No promise of a specific score» (el
revisor propone «No guaranteed results») y «CROA & FCRA Alignment» (en esta página como texto, no como sello).

## C. No se reutiliza

- «Every tradeline, balance ratio, and inquiry audited prior to drafting actions» (portada): absoluta y sin fuente.
- «consistent progress reporting»: servicio continuo no documentado.
- Cualquier cifra de años («17 years», «Decades»): sin confirmar.

## D. Datos sensibles y analítica

- La página **no recoge datos**. El único formulario es el widget del motor, sin cambios (nombre, correo, celular
  obligatorio con país, nota opcional, 2 casillas). El celular obligatorio es decisión de Sebastian; el revisor sugiere
  declarar su finalidad: va a la lista del abogado, no se reabre aquí.
- Texto de ayuda propuesto para la nota del widget: «Don't include Social Security numbers or account numbers.» Es un
  cambio del motor (layout split, solo InterCredit) → tarea opcional en el backlog, con OK de Sebastian.
- **Starting point no envía la elección a GA4** como objetivo («Resolve My Debt» = inferencia de dificultad financiera,
  categoría sensible en políticas de anuncios). Solo `navigation_click` con `link_path` al pulsar un enlace de servicio,
  igual que el menú, y `navigation_location: how_it_works`. Ver 16.
- Nada del widget sale al `dataLayer` salvo los eventos de la lista blanca; sin `event_id`. Opt-in intacto.
- El vídeo de YouTube va con fachada: no carga youtube.com hasta el clic (sin cookies de terceros antes).

## E. Patrones de diseño (no manipulativos)

- Sin urgencia, contadores, escasez, pop-ups de salida ni casillas premarcadas.
- Barra móvil fija: sin texto de urgencia; se aparta cuando la tarjeta de reserva está en pantalla y no tapa avisos,
  enlaces legales ni el banner de consentimiento.
- Starting point: solo enlaces; no parece un test de elegibilidad; nada se «recomienda».
- La reserva no se bloquea detrás de ningún paso.

## F. Para el abogado (además de lo pendiente en 00-CONTEXTO §7)

1. C1–C3. 2. Texto final del bloque «After the consultation» y FAQ 5. 3. Frase de derechos antes del widget.
4. «CROA & FCRA Alignment» y «No promise of a specific score». 5. Aviso de resultados en reseñas/vídeos y consentimiento
escrito del vídeo de Nataly. 6. GLBA (Privacy/Safeguards) y si la Política de privacidad cubre reserva, Google Meet y SMS.
7. Si hay alivio de deudas vendido por teléfono: divulgaciones de la TSR 310.3(a)(1)(viii). 8. Avisos de riesgo de la
negociación de deudas (puede afectar al crédito, los acreedores pueden seguir cobrando o demandar, la deuda condonada
puede tributar) bajo «Resolve My Debt».

Fuentes citadas por el revisor: flsenate.gov 817.7005, 817.704, 817.802; law.cornell.edu 16 CFR 310.6; govinfo TSR 2010;
consumer.ftc.gov (alerta 2026 «Spot scams when fixing your credit»); consumerfinance.gov (derecho a cancelar).
