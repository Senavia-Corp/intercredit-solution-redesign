# 07 · Rendimiento antes / después (laboratorio)

**Solo laboratorio**: Chromium headless, servidor local sin limitar red ni CPU, `/about-us/`, 3 pasadas, UserWay y
widget bloqueados. No son datos de usuarios reales (CrUX/RUM) ni de PageSpeed.

| Métrica | 375 antes | 375 después | 1440 antes | 1440 después |
|---|---|---|---|---|
| CLS de carga | 0,009 | 0,013–0,017 | 0,015–0,020 | 0,005–0,023 |
| CLS añadido por bajar y subir 3000 px | **0** | **0** | **0** | **0** |
| LCP (local) | 116–352 ms | 100–200 ms | 168–172 ms | 148–188 ms |
| Clic en menú → siguiente pintado (aprox. INP) | 13–16 ms | 12–25 ms | 4–6 ms | 4–7 ms |

- El cambio de estado del header es solo `transform` (compositor): 0 de CLS al hacer scroll.
- El CLS de carga es de fuentes y ronda el mismo valor antes y después; ningún desplazamiento viene del header.
- JS: un listener pasivo y como mucho una actualización por fotograma. CSS: +~3 KB sin comprimir.
- Objetivos CLS ≤0,1, INP ≤200 ms y LCP ≤2,5 s: se cumplen **en laboratorio local**. Sin medición de campo.
