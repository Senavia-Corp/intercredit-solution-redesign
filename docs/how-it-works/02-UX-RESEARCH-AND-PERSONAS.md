# 02 · Investigación UX y perfiles de visitante

Agent 01 (UX Researcher). Fuentes: brief de negocio (04-brief-01), copy y servicios reales (`build-pages.mjs`),
reseñas de Google (`src/data/reviews.json`), búsqueda de patrones en páginas de proceso de asesoría (ver 15) y la
investigación de palabras clave (Ahrefs sin unidades el 20-dic: volúmenes **estimados**, no medidos).

**Límite ético:** los perfiles describen **intenciones y necesidades de información**, no dificultades financieras
personales. No se usan para segmentar publicidad ni para personalizar mensajes por situación económica. La página no
pregunta ni infiere nada sobre la situación de nadie.

## Perfiles por intención

### P1 · «Quiero entender mi crédito»
- **Necesidad:** saber qué mira un informe y qué puede estar afectándolo.
- **Conocimiento:** bajo-medio; mezcla puntaje e informe.
- **Búsqueda:** informativa («how does credit repair work», «credit repair process»).
- **Objeciones:** «¿me van a vender algo?», «¿esto lo puedo hacer yo?».
- **Barreras de confianza:** miedo a estafas (las FTC alerts las describe), promesas de «borrar todo».
- **Antes de reservar necesita:** ver el proceso en 3 pasos, saber que no hay promesas de puntaje y que la primera
  conversación sirve para orientar.
- **CTA adecuado:** «See How It Works» → luego «Book a Consultation».

### P2 · «Me preocupa algo concreto de mi informe»
- **Necesidad:** que alguien revise con ella algo que no entiende o cree incorrecto.
- **Conocimiento:** medio; ya vio su informe.
- **Búsqueda:** comercial («credit repair consultation», «credit repair Miami»).
- **Objeciones:** coste, tiempo, si funciona en su caso.
- **Antes de reservar:** qué pasa en la consulta, qué conviene tener a mano, que nadie garantiza eliminaciones.
- **CTA:** «Book a Consultation» directo (alta intención).

### P3 · «Tengo dudas sobre deudas o cobros»
- **Necesidad:** entender opciones (negociación, cuentas en cobro).
- **Conocimiento:** variable; tono sensible.
- **Objeciones:** vergüenza, miedo a empeorar, desconfianza hacia «debt relief».
- **Antes de reservar:** que la conversación es confidencial y sin juicio, que se explican opciones antes de decidir,
  que el coste se explica antes de comprometerse (FAQ real: «All costs are explained… before you make any commitment»).
- **CTA:** «Book a Consultation» o llamar (prefiere voz).

### P4 · «Quiero entender mis opciones antes de decidir»
- Comparadora. Lee FAQ, reseñas y quién está detrás. Busca transparencia.
- **CTA:** tras la sección de confianza y la de «What to expect».

### P5 · «Necesito orientación personalizada» (incluye inversores extranjeros y negocios)
- Construir crédito en EE. UU., crédito corporativo. Conocimiento del sistema de EE. UU. bajo.
- **Antes de reservar:** que la consulta es remota (Google Meet), horario ET, que existe el servicio específico.
- **CTA:** Starting point → servicio → consulta.

### P6 · «Ya conozco InterCredit pero no he reservado»
- Viene de Univision, de una recomendación o de la portada. Confía en Jessica; le falta el «cómo».
- **Necesita:** duraciones, formato, cómo reprogramar, y un botón visible.
- **CTA:** «Book a Consultation» en el hero y área de reserva en la misma página (sin saltar a Contact).

## Preguntas que el visitante trae (para FAQ y «What to expect»)

1. ¿Qué pasa en la primera consulta? 2. ¿Tengo que preparar algo? 3. ¿Es por videollamada o en la oficina?
4. ¿Cuánto dura y cuál elijo? 5. ¿Cuánto cuesta y cuándo pago? 6. ¿Garantizan resultados? 7. ¿Cuánto tarda?
8. ¿Puedo reprogramar o cancelar? 9. ¿Qué pasa después? 10. ¿Atienden en español? 11. ¿Necesito saber qué servicio
quiero? 12. ¿Revisar mi informe baja mi puntaje? (no: consultar el propio informe no lo afecta — afirmación general del
sistema de EE. UU.; verificar redacción con abogado).

## Fricciones detectadas en el recorrido actual

| Fricción | Evidencia | Respuesta en la página nueva |
|---|---|---|
| «How It Works» salta a media portada | `navLinks` | Página propia |
| No se sabe qué pasa en la consulta | Solo 3 chips («Tell us your goal…») | Sección 5 completa |
| No se sabe qué duración elegir | Duración se elige dentro del widget sin contexto | Tabla de duraciones (pendiente de la clienta) |
| Remoto vs. presencial confuso | Hero «In person & remote» vs. Google Meet | Decisión D2 (ver 21) |
| Coste/gratuidad incierta | Sin dato | Decisión D1; FAQ honesta |
| Vídeo en español sin aviso | Título del vídeo | Etiqueta «In Spanish» y subtítulos |
| Hay que salir a Contact para reservar | `bookHref` | Widget en la propia página |

## Qué no se hará

- Ningún cuestionario que pida puntaje, deudas, ingresos, SSN ni documentos.
- Ninguna «recomendación» automática presentada como asesoría.
- Ningún mensaje de miedo, urgencia o escasez.
