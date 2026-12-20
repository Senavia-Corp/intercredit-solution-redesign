# 03 · Sistema gráfico derivado del logo

## Origen
`dist/assets/intercredit-logo.svg` (oficial). El símbolo es una **mariposa**: un ala de contorno azul con **cuatro
frondas verdes** curvas dentro. De ahí salen las curvas orgánicas de la sección.

## Recurso nuevo: `dist/assets/authority-mark.svg`
- Contiene **solo** el contorno del ala (path de relleno `#15afe2` del logo) y las cuatro frondas (`#9eb342`), copiados
  tal cual del SVG oficial con un script (sin redibujar ni deformar). Sin logotipo, sin cuerpo, sin puntos.
- Es un **recurso decorativo**: se usa como `mask` y se pinta con `--ic-grad-primary` (#20B4E5 → #9EB342). Lleva un
  comentario dentro que prohíbe usarlo como identificación de marca. El logo oficial del header no cambia.
- 8 KB sin comprimir; una sola petición, compartida por las dos instancias.

## Capas del fondo (`.ax-bg`, `aria-hidden`, `z-index:-1`, `pointer-events:none`)
1. **Base:** `ink-950` (#0B1720) → #0A1822 con una luz radial de `ink-900` arriba a la derecha. Nada de negro plano.
2. **Luz ambiental:** dos `radial-gradient` (cian 17 % arriba-izquierda, verde 13 % abajo-derecha). Sustituyen a los
   `filter: blur(130px)` anteriores: mismo efecto, sin coste de pintado.
3. **Identidad:** ala ampliada (hasta 780 px), parcialmente fuera del lienzo arriba a la derecha, **6,5 %** de
   opacidad (6 % en móvil). Un eco espejado al 4 % solo desde 1536 px y colocado en el margen lateral, para que nunca
   quede debajo de texto.
4. **Textura:** grano `feTurbulence` en un SVG de datos de 160 px al 5 %, más una trama de columnas de 1 px cada 96 px
   al 3,5 % que se desvanece desde el centro (oculta en móvil).
5. **Detalles:** una línea de gradiente que sale de la placa de Univision y cruza la fila multimedia; un raíl con punto
   de color bajo cada pieza (azul bajo el vídeo, verde bajo la foto); esquinas en L (azul arriba-izquierda del vídeo,
   verde abajo-derecha de la foto) que encuadran las dos piezas como una sola composición.

Ningún decorado se pinta encima de caras, textos o controles: todo va en la capa de fondo o fuera del marco.

## Iconos
Cuatro iconos lineales nuevos de 24 px, trazo 1,6, puntas redondeadas (`dist/assets/icons/authority-line-*.svg`):
maletín (trayectoria asesora), micrófono (educación pública/televisión), pin (sede en Miami), balanza (leyes de crédito).
Se pintan con el gradiente de marca por máscara (`.svc-icon`), a 30 px, sin caja. Se evitó un escudo con check en
«Standards» para no sugerir una certificación. Los SVG anteriores (`authority-*.svg`) se conservan en el repo.
