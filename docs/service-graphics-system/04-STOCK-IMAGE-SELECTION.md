# 04 — Selección de fotografía y licencias

## Dónde se buscó

1. Banco del proyecto (`Senavia-Corp/intercredit-solution`, `public/imagenes/`, catálogo `brief/banco-imagenes.json`).
2. Fuera del banco (Unsplash, Pexels): **no se pudo consultar**; ni el contenedor de trabajo ni el equipo
   de Sebastian tenían salida a esos dominios en esta sesión. No se compró nada.

En el banco no hay ninguna persona sola con tablet. Se evaluaron tres opciones (hoja de contacto mirada,
no nombres de fichero):

| # | Archivo | Origen / licencia | A favor | En contra | Veredicto |
|---|---|---|---|---|---|
| 1 | `banco/con-personas/reunion-tres-personas-oficina.jpg` (mujer del centro) | **Unsplash** (uso comercial libre, sin atribución obligatoria) | Foto real, 2400 px, traje gris y camisa blanca neutros con la marca, mira hacia abajo como quien revisa papeles, expresión natural | Otra persona tapa su hombro izquierdo (se reconstruyó, ver abajo); manos cruzadas en vez de tablet | **Elegida** |
| 2 | `banco/con-personas/asesor-y-pareja-mesa-vista-bahia.jpg` (asesor con tablet) | IA (ChatGPT) | Lleva tablet | 1672 px: la persona queda en ~600 px; un asesor con traje se lee como «nuestro equipo», y no lo es | Descartada |
| 3 | `banco/con-personas/pareja-sonriendo-portatil-vista-mar.jpg` (mujer) | IA (ChatGPT) | Cálida, revisa algo | Un portátil le tapa el cuerpo; se lee como clienta; resolución baja | Descartada |

También se consideró `fotos/FOTO-DE-JESSICA-Edit.jpg` (Jessica, real, fondo liso): es la dueña y sería
lo más auténtico, pero su pose de puño en alto se lee como celebración de un resultado. Queda como
alternativa si SENAVIA prefiere una persona real del equipo (ver 11).

Las 9 imágenes de licencia sin confirmar (nombres de Freepik) y los `_Preview` de AdobeStock se excluyeron.

## Uso permitido y restricciones

- Origen Unsplash: licencia de Unsplash (uso comercial, modificación permitida, sin atribución obligatoria;
  no se puede vender la foto sin modificar ni usarla para insinuar respaldo de la persona).
- Regla del proyecto: **nunca** junto a un testimonio, en `/about-us`, ni con un nombre o cita. En la
  ilustración no lleva nada de eso.
- Si se quiere más seguridad documental, pedir a la clienta el enlace original de Unsplash para guardarlo
  (el banco conserva el nombre original en `banco-imagenes.json`).

## Tratamiento

| Paso | Detalle |
|---|---|
| Recorte inicial | (820,120)–(1700,1060) del original 2400×1350 |
| Quitar fondo | `rembg` con **BiRefNet general-lite** (comparado con ISNet: mejor borde de pelo y menos restos) |
| Hombro tapado | Se borra el pelo de la persona vecina por encima de una línea de hombro y se clona la manga de 120 px más abajo, con costura difuminada |
| Restos | Se conserva solo la mancha principal |
| Halos | Descontaminación de color en el borde suave (sin halo claro sobre fondo oscuro) |
| Disco | Por debajo del centro del disco el cuerpo se corta en redondo; por encima, la cabeza sale libre |
| Exportación | WebP con alfa: 640 px (31,8 KB) y 400 px (17,1 KB). Máster PNG 760×908 en `source/` |

Comprobado sobre fondo oscuro, claro, verde y fotográfico (página de revisión, selector «Fondo»).
Defectos que quedan: el borde superior derecho del pelo es algo liso; a tamaño real no se aprecia.
