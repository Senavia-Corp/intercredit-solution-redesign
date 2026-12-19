# 05 — Matriz responsive

`tests/hero-matrix.mjs` sobre `dist` (http-server con rangos), Chromium de Playwright, escala 1, táctil bajo 1024 px.
Espera estados (fuentes listas, animaciones terminadas, evento `playing`), no milisegundos. **Resultado: 22/22 en
verde**, sin errores de consola ni de página (UserWay, YouTube y el motor de reservas se bloquean en la prueba).

Comprobaciones por tamaño: un solo H1; sin desplazamiento horizontal; botón de pausa ≥ 44 px, dentro del video y bajo
el header. Bajo 1024 px además: el video empieza justo bajo el header (0 px), el texto empieza bajo el video (con los
20 px de la hoja), el botón no pisa la hoja, contenido sobre blanco, H1 tinta y se carga el video móvil. Desde 1024 px:
el video llena la sección detrás del texto y se carga el video de escritorio.

| Tamaño | Video (px) | H1 arriba | Líneas H1 / tamaño | Fin del CTA | Barra fija arriba | CTA libre de la barra |
|---|---|---|---|---|---|---|
| 320×568 | 320×180 | 361 | 2 / 30 px | 631 | 495 | no |
| 360×640 | 360×203 | 368 | 2 / 32,5 px | 619 | 567 | no |
| 375×667 | 375×211 | 360 | 2 / 33,5 px | 614 | 594 | no |
| 390×844 | 390×219 | 369 | 2 / 34,5 px | 639 | 771 | sí |
| 393×852 | 393×221 | 370 | 2 / 34,7 px | 640 | 779 | sí |
| 400×750 | 400×225 | 374 | 2 / 35,1 px | 645 | 677 | sí |
| 414×896 | 414×233 | 382 | 2 / 36 px | 656 | 823 | sí |
| 430×932 | 430×242 | 391 | 2 / 37 px | 667 | 859 | sí |
| 480×854 | 480×270 | 419 | 2 / 40 px | 676 | 781 | sí |
| 600×960 | 600×338 | 471 | 2 / 40 px | 733 | 887 | sí |
| 768×1024 | 768×384 (2:1) | 549 | 2 / 42,9 px | 817 | — | sí |
| 820×1180 | 820×410 (2:1) | 575 | 2 / 44 px | 847 | — | sí |
| 1024×768 | fondo | 263 | 3 / 58 px | 646 | — | sí (escritorio, igual que antes) |
| 1024×1366 | fondo | 263 | 3 / 58 px | 646 | — | sí |
| 1280×800 · 1366×768 · 1440×900 · 1920×1080 · 2560×1440 | fondo | 267 | 2 / 58 px | 584 | — | sí |
| 844×390 (horizontal) | 388×218, a la izquierda | 169 | 2 / 30 px | 398 | — | — |
| 667×375 (horizontal) | 307×173, a la izquierda | 161 | 2 / 30 px | 414 | — | — |
| 932×430 (horizontal) | 429×241, a la izquierda | 169 | 2 / 30 px | 398 | — | — |

## Primera pantalla y barra inferior

- **Con el header de esta base** (barra de utilidad de 48–64 px + header de 81 px) el H1 se ve entero en todos los
  móviles; el botón «Book a Consultation» del hero queda entero sobre la barra fija desde 390×844, y en 320, 360 y 375
  la barra (que lleva su propio «Book Consultation») lo tapa en parte hasta el primer desplazamiento.
- **Con el header nuevo del otro hilo** (28 + 57 px, barra de 57 px; proyección con `tests/header-projection.mjs`, que
  fuerza esas alturas por CSS):

| Tamaño | Header abajo | H1 abajo | Fin del CTA | Barra arriba | H1 visible | CTA libre |
|---|---|---|---|---|---|---|
| 320×568 | 85 | 372 | 571 | 511 | sí | no |
| 360×640 | 85 | 400 | 575 | 583 | sí | sí |
| 375×667 | 85 | 395 | 570 | 610 | sí | sí |
| 375×548 | 85 | 395 | 570 | 491 | sí | no |
| 390×844 | 85 | 406 | 595 | 787 | sí | sí |
| 400×750 | 85 | 412 | 601 | 693 | sí | sí |
| 430×932 | 85 | 434 | 623 | 875 | sí | sí |

  Solo en 320×568 y 375×548 el CTA del hero necesita un desplazamiento; la reserva sigue a un toque en la barra. No se
  bajó la tipografía más para forzarlo. **Repetir esta tabla cuando el header nuevo esté en la rama.**

## Orientación horizontal

En móviles horizontales (≤ 540 px de alto, < 1024 px de ancho) el video va a la izquierda (46 %, 16:9 sin recorte) y
el texto a la derecha, para que el titular esté en la primera pantalla. Se cambió tras ver que, apilado, el H1 quedaba
fuera de la pantalla (407 px con 390 de alto).

## No probado

- **WebKit y Firefox:** no están instalados en el contenedor (solo Chromium) y no se instalan otras versiones. Falta
  Safari iOS y Chrome Android en **dispositivos reales**: autoplay en modo de bajo consumo de iOS, `<source media>`,
  barras de Safari.
- El header «inteligente» (oculto al bajar) no existe todavía en esta base: el comportamiento con él no se probó.
