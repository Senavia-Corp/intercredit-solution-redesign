# 14 · Integración del booking

## Principio

**No hay segundo sistema de reservas.** La página usa `bookingCard()` de `build-pages.mjs` tal cual: el widget del motor
(`booking.intercreditsolution.com/widget/v1/booking-widget.js`, `layout: 'split'`, `mode: 'inline'`) montado por
`site.js` sobre el respaldo de teléfono. Se conservan casillas, textos, consentimiento (`consent_records`), aviso,
confirmación, correos, enlace de gestión y eventos.

## Estado real (20-dic)

- El widget split y el sitio con widget propio (PR #2) **no están en producción**. En www sigue OnceHub.
- Por tanto, **How It Works se publica después del sitio del PR #2** (o en el mismo despliegue). Si se publicara antes, la
  tarjeta mostraría solo el teléfono (respaldo) o habría que poner OnceHub, que no se recomienda.

## Integrado frente a bajo demanda

| Opción | Pros | Contras | Decisión |
|---|---|---|---|
| **Integrado, carga diferida (actual)** | Sin clic extra; `site.js` ya importa el widget solo cuando la tarjeta se acerca; JS ≤ 30 KB gzip | El widget pesa algo al final de la página | **Elegida** |
| Bajo demanda (botón abre modal) | Cero coste hasta el clic | Un paso más; modal + teclado virtual en móvil; foco atrapado; contradice «no modales» | No |
| Enlace a Contact | Nada nuevo | Pierde el contexto de la página (problema actual) | No |

## Layout: desviación del brief

El brief pedía dos columnas (información | widget). El widget split **ya es de dos columnas** (datos+casillas | calendario)
y necesita ≥ 860 px; metido en una columna derecha de ~700 px caería a su versión estrecha y se vería peor que en Contact.
Se apila: cabecera con titular, 3 datos, derechos del consumidor y aviso → tarjeta a 1040 px. Es el mismo patrón de
`bookingSection()` (portada y Contact), con texto propio. Ver 08 §8.

## Cambios necesarios en el sitio (no en el motor)

1. `bookHref(current)`: añadir `/how-it-works/` a las páginas con ancla local (`#book-consultation`).
2. Barra inferior móvil: en esta página, `href="#book-consultation"` (hoy `CALL_BAR_BOOK` apunta a Contact).
3. Aviso: sin asterisco, antes del widget en el DOM, tamaño de cuerpo (17).
4. Frase de derechos (texto del abogado) encima de la tarjeta.

## Cambio opcional en el motor (solo split/InterCredit, con OK de Sebastian)

- Texto de ayuda en la nota: «Don't include Social Security numbers or account numbers.» / «No incluya números de Seguro
  Social ni de cuentas.» Va detrás de `layout 'split'`; CWS y SENAVIA no cambian. Puertas del motor completas.

## Una instancia por página

La página tiene **una** tarjeta (`#book-consultation`). Todos los CTA de la página saltan a ella; `html` ya tiene
`scroll-padding-top` para el header.

## Lo que no se pide

Puntaje, deudas, ingresos, SSN, banco, documentos. El widget no cambia sus campos.

## Pruebas

- `checks/booking-check.mjs` debe incluir `/how-it-works/` (una sola `[data-booking-widget]`, respaldo presente).
- e2e: barra inferior se aparta con la tarjeta en pantalla y no tapa `.bws-dock` ni casillas (375×548, 390×844).
- El preview usa el widget en modo demo (no emite eventos ni crea reservas).
