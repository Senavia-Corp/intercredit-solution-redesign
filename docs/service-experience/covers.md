# Portadas de «Related services» — sistema

Estado: **implementado para los 9 servicios** (la portada de cada servicio aparece en las tarjetas relacionadas
de cualquier página que use la plantilla). Código: `cover()` en `scripts/service-template/sections.mjs`, estilos
`.st-cover*` en `dist/assets/service-template.css`, fotos en `dist/assets/covers/` (WebP 480 y 800, 16:10, ~20–60 KB).

## Capas (de atrás hacia delante)
1. **Foto** del banco con licencia conocida (IA de la clienta, Unsplash o Pexels). Nunca las 9 sin procedencia.
2. **Sombra de marca**: degradado tinta abajo y un velo del color del capítulo a la izquierda (azul → verde según el capítulo).
3. **Decoración** por capítulo: anillos (01), arco + punto (02), retícula de puntos + arco (03). Da familia por capítulo.
4. **Capítulo**: píldora «Chapter 0N · Nombre».
5. **Icono del servicio** (el mismo SVG del menú y del hero) en un cuadro con el degradado.
6. **Chip de interfaz**: el título de la tarjeta destacada del hero de ese servicio (p. ej. «We Keep You Informed»).

Interacción: al pasar el ratón la foto se acerca un 4,5 % y el chip sube; sin movimiento con «reducir movimiento».
La portada es decorativa (`aria-hidden`): el nombre del servicio lo da el texto de la tarjeta.

## Fotos por servicio
| Servicio | Archivo del banco | Origen |
|---|---|---|
| Credit Repair & Consulting | `sin-personas/manos-firmando-informe-marmol.jpg` | IA |
| Update Personal Information | `con-personas/asesor-muestra-documento-a-pareja.jpg` | IA |
| Add Existing Credit Cards | `sin-personas/documentos-y-tarjeta-verde-sobre-madera.jpg` | Pexels |
| Debt Negotiation | `sin-personas/apreton-de-manos-sobre-documentos.jpg` | Unsplash |
| Collection Accounts in Court | `con-personas/reunion-tres-personas-vista-bahia.jpg` | IA |
| Corporate Credit Counseling | `con-personas/reunion-tres-personas-oficina.jpg` | Unsplash |
| Credit Monitoring & Report | `con-personas/pareja-sonriendo-portatil-vista-mar.jpg` | IA |
| Fraud Alert Protection | `sin-personas/bodegon-escritorio-oscuro-movil-tarjeta.jpg` | IA |
| Credit for Foreign Investors | `con-personas/asesor-y-pareja-mesa-vista-bahia.jpg` | IA |

Las personas son ilustrativas: ninguna se presenta como cliente, equipo ni autor de un testimonio.

## Pendiente
- Si la clienta confirma la licencia de las 9 fotos «stock», Fraud Alert podría usar `manos-movil-y-tarjeta-credito.jpg`
  (más literal).
- Fotografía real de la oficina, si llega, sustituye a las de IA con personas.
