# 01 — Análisis de referencias

Tres imágenes de referencia (19-dic): dos paneles «Accounting» con persona en círculo y un panel «Messages».
Se usan como guía de calidad y composición; **no** se copian interfaces ni se insertan en el sitio.

## Lo que hace que funcionen

| Rasgo | Observación | Cómo se traslada |
|---|---|---|
| Panel principal | Ventana gris muy clara con barra lateral de iconos; contenido en tarjetas blancas | `MainInterfacePanel`: superficie `#EEF2F2`, carril `#E4EAEA`, bloques blancos |
| Tarjetas superpuestas | 1–3 tarjetas blancas que salen del borde del panel y pisan su contenido | `FloatingCard`: 2 tarjetas (izquierda arriba y derecha abajo), en diagonal |
| Profundidad | Tres planos: panel atrás, tarjetas, persona delante | Orden z: ambiente 0–1 · panel 2 · tarjeta de informe 4 · persona 5 · plan 6 · insignia 7 |
| Escala | El panel ocupa ~75 % del ancho; tarjetas ~25–35 %; persona ~20 % | Panel 51/64 u, tarjetas 17 y 27 u, persona 21,5 u |
| Persona recortada | Medio cuerpo, sonrisa natural, la cabeza sale del círculo por arriba | El recorte se corta en redondo solo por debajo del centro del disco |
| Círculo de color | Azul o amarillo plano detrás de la persona | Disco con degradado cyan → teal de la marca |
| Sombras | Sombra amplia y suave alrededor del panel; las tarjetas, más cortas | Dos sombras por elemento: ambiental difusa + de contacto corta |
| Bordes | Radios grandes (≈20–28 px), sin trazos visibles | Radios 1,8 em panel, 1,4 em tarjetas, 1,1 em bloques |
| Espacio negativo | Mucho aire dentro de las tarjetas; poco texto | Máx. 3 elementos por tarjeta; etiquetas de 1–3 palabras |
| Tipografía | Sans geométrica, títulos pesados, cifras grandes | Manrope 800 en títulos; **sin cifras** (no se muestran importes ni puntajes) |
| Iconografía | Lineal, simple, en cuadrados redondeados de color | Set propio de 16 iconos SVG (24 px, trazo 1,75) |
| Contraste entre planos | Gris del panel frente al blanco de las tarjetas | Igual; y en hero oscuro el conjunto se separa por la sombra |

## Lo que no se traslada

- Cifras grandes (`$50,000.15`, porcentajes): en crédito leerían como resultado prometido.
- Cursor y tooltip de un producto: sugieren software real.
- La sombra con ruido de las referencias (es el borde de un PNG mal exportado).
- Personas con auriculares o al teléfono: aquí la historia es revisar información.
