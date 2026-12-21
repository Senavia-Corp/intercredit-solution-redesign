# Sistema de movimiento: estado del proyecto

Léase primero. Mantener al día al cerrar cada fase o gate.

| Campo | Valor |
|---|---|
| Fase actual | **Fase 4 terminada, en el Gate 04** (esperando aprobación de Sebastian antes de la Fase 5: Services, About, Reviews, Contact) |
| Base | `main` a7d53a1 (21-dic-2026) |
| Rama de trabajo | `claude/project-thread-7tl9xb` → PR #16 borrador hacia `main` (solo preview; sin merge ni deploy) |
| Reporte de la Fase 1 | Claude Doc «Sistema de animaciones premium: Fase 1, auditoría y plan» |
| Páginas aprobadas | Portada (21-dic). Servicios y How it works en revisión |
| Próxima acción autorizada | Ninguna. Esperar el OK del Gate 04 |

## Gates

| Gate | Alcance | Estado |
|---|---|---|
| 01 | Auditoría y plan | Aprobado el 21-dic (opción «como se propone») |
| 02 | Sistema base (este directorio, `motion.js`, `motion.css`, pruebas) | Aprobado el 21-dic («Ok sigue») |
| 03 | Portada `/` | Aprobado el 21-dic; subido en el PR #16 |
| 04 | Plantilla de servicios (9 rutas) + How it works: solo tokens y visibilidad sin JS | **Pendiente** |
| 05 | Services, About, Reviews, Contact (una a una) | No iniciado |
| 06 | Auditoría final y GO / NO-GO | No iniciado |

Excluidas: `/privacy-policy/`, `/terms-and-conditions/`, `/booking/manage/`, `/404.html`.

## Reglas

- Commit, push, merge y deploy solo con el OK explícito de Sebastian en el hilo, uno por despliegue.
- No cambiar copy, colores, tipografías, espaciados, layouts, URLs, metadatos, schema, formularios, reservas, consentimientos ni analítica.
- Verificar siempre sobre `dist`, nunca con un servidor de desarrollo.

## Archivos de la Fase 2

- `dist/assets/motion.css`: tokens nuevos, variantes `data-reveal`, interruptor global.
- `dist/assets/motion.js`: API `data-reveal`, grupos, observer para bloques altos, entrada de lo visible al cargar, interruptor global, foco que termina entradas en curso.
- `checks/motion-check.mjs`: el stub del DOM conoce `documentElement`, `location` y `getComputedStyle`.
- `checks/motion.e2e.mjs`: 12 pruebas del sistema (nuevo).
- `docs/motion-design-system/`: estos documentos y `demo.html`.

## Archivos de la Fase 3

- `dist/index.html`: solo atributos `data-reveal`, `data-reveal-group` (92). Ni copy, ni clases, ni estructura. Header, barra superior, reservas y footer sin tocar.
- `dist/assets/motion.js`: una página que declara `data-reveal` con valor queda «migrada» y los selectores heredados se apagan; el hero heredado solo actúa si el hero no declara variantes; tolerancia de fila = media altura del elemento.
- `checks/motion-check.mjs`: compara la portada con HEAD ignorando solo los atributos de movimiento.

## Archivos de la Fase 4

- `scripts/service-template/sections.mjs`, `scripts/how-it-works.mjs`: lo que ya se animaba pasa a `data-reveal` con valor (alcance y relacionados en grupo `rise`; vídeo, foto final y FAQ `fade`). Sin coreografía nueva: las cabeceras y el hero siguen igual.
- `dist/assets/artwork.css`, `service-template.css`: `--art-ease` y `--st-ease` leen `--motion-ease` (mismo valor). El interruptor global también deja la ilustración y las escenas en su composición final.
- `dist/assets/artwork.js`, `service-template.js`: con el interruptor, sin bucle ambiental ni espera de escenas.
- `checks/motion.e2e.mjs`: prueba 13.
