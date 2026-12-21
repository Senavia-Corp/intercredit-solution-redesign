# Microvideos de «How we work» — análisis y sistema

Estado: **Credit Repair implementado** (`scripts/service-template/scenes.mjs`). Los otros 8 servicios
quedan analizados abajo y se construyen con los mismos componentes, sin código nuevo por servicio.

## Por qué microvideos en HTML/CSS y no MP4/Lottie
| Opción | Peso | Nitidez | Texto accesible | Reduced motion | Edición |
|---|---|---|---|---|---|
| MP4/WebM | 300 KB–1 MB por escena | se pixela en retina | no | requiere póster aparte | volver a renderizar |
| Lottie | +60 KB del reproductor + JSON | vectorial | no | manual | After Effects |
| **HTML/CSS (elegido)** | ~0 KB extra (comparte CSS) | vectorial | `role="img"` + `aria-label` | estado final automático | una línea de config |

## Reglas del sistema
- Lienzo 24 × 15 em (escala con la tarjeta). Posiciones en em; tiempos `at` en ms.
- Cada escena termina antes de 4,5 s, con un desfase de 300 ms por paso → no necesita pausa (WCAG 2.2.2).
- Se reproduce una vez, cuando la sección entra al 25 % en pantalla. Sin JS o con «reducir movimiento» se
  ve el fotograma final.
- Solo etiquetas de muestra: sin puntajes, montos, resultados, nombres ni datos personales.

## Componentes (biblioteca compartida)
| Componente | Movimiento | Uso típico |
|---|---|---|
| `doc` | entra; filas se marcan (check) o se resaltan con etiqueta | informe, formulario, contrato |
| `lens` | lupa que recorre 3–4 paradas | revisar |
| `note` | tarjeta que entra por la derecha; ítems escalonados | preguntas, notas |
| `chip` | píldora que aparece con rebote | resumen del momento |
| `hub` + ramas | nodo central y ramas que se dibujan | opciones |
| `options` | 3 tarjetas; una se elige (anillo + check) y las otras se atenúan | estrategia |
| `cursor` | puntero que entra y hace clic | elección conjunta |
| `bubble` | burbuja con «escribiendo…» y luego texto | conversación |
| `plan` | checklist que se marca + barra de progreso | guía |
| `backdrop` | anillo decorativo | todas |

Componentes previstos para el rollout (mismo patrón): `card` (tarjeta de crédito que gira), `shield`
(escudo que se llena), `bell` (alerta que vibra), `calendar` (día que se marca), `globe` (ruta entre
países), `stack` (documentos que se ordenan), `timeline` (hitos que avanzan).

## Credit Repair (implementado)
| Paso | Escena (≈4 s) |
|---|---|
| Review | Informe de muestra entra → la lupa baja fila por fila → 2 filas «Reviewed» (check) y 2 «Review» (resaltado) → tarjeta «Questions» → chip «2 items to review». |
| Strategy | Nodo central → 3 ramas → Opción A/B/C → el puntero elige B (anillo + check), las demás se atenúan → chip «Fees & timing explained». |
| Guidance | Burbuja con «escribiendo…» → respuesta del cliente → «Your plan»: 2 pasos marcados, barra al 66 %, paso 3 «Next» → chip «Next check-in». |

## Los otros 8 servicios (a construir tras la aprobación)
| Servicio | Review | Strategy | Guidance |
|---|---|---|---|
| Update Personal Information | `doc` «Personal details» con lupa; nombre/dirección/empleo marcados | `options`: qué actualizar y con qué documento | `plan` + `chip` «Request sent to bureaus» (sin prometer resultado) |
| Add Existing Credit Cards ⚠️ legal | `stack` de tarjetas que se ordenan | `options` por tarjeta | `timeline` de reporte |
| Debt Negotiation | `doc` «Debts overview» con filas por acreedor (sin montos) | `hub` con 3 enfoques | `bubble` + `plan` «Agreement in writing» |
| Collection Accounts in Court ⚠️ legal | `doc` «Notice» + `calendar` con fecha marcada | `options` revisadas con el cliente | `timeline` de pasos procesales (sin resultados) |
| Corporate Credit Counseling | `doc` «Business profile» | `hub` con áreas (registro, crédito comercial, proveedores) | `plan` por trimestre |
| Credit Monitoring & Report | `doc` «Report sections» con `bell` en un cambio | `options` de frecuencia | `timeline` de revisiones + `chip` «Next review» |
| Fraud Alert Protection | `shield` que se llena + `bell` | `options`: alerta inicial / extendida / congelamiento | `plan` con pasos de contacto a burós |
| Credit for Foreign Investors | `globe` con ruta | `options` de primeros productos | `timeline` de historial en EE. UU. |

⚠️ Add Existing Cards y Collection in Court siguen bloqueados hasta la revisión legal (rollout.md).

## Cómo añadir un servicio
1. En `sceneConfigs` de `scenes.mjs`, la clave del slug con `review`, `strategy`, `guidance`: `label` (texto del
   `aria-label`) y `parts` (lista de componentes con posición y `at`).
2. `npm run build` y revisar fotogramas a 1,3 s, 2,7 s y 5,2 s (script de evidencias `scenes.mjs`).

## Estado
- Credit Repair: implementado (piloto).
- Lote 1 (Credit Monitoring & Report, Update Personal Information, Fraud Alert System): implementado el 20-dic con las
  fábricas `reviewScene`, `strategyScene` y `guidanceScene` de `scenes.mjs`, adaptando las ideas de la tabla a los
  componentes existentes (`doc`, `lens`, `options`, `cursor`, `plan`, `chip`).
- Lote 2 (Debt Negotiation, Corporate Credit Counseling, Foreign Investors): implementado el 21-dic con las mismas fábricas.
- Lote 3: pendiente (revisión legal).
