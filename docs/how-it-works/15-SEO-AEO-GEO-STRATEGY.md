# 15 · SEO, AEO y GEO

Agent 07. **Ahrefs no tenía unidades el 20-dic** (`API units limit reached`): volúmenes y dificultad son **estimaciones**
razonadas a partir de las SERP, no datos. Repetir con Ahrefs o con Search Console cuando haya acceso (la cuenta de
Senavia no es propietaria en GSC, ver memoria de analítica).

## Intención y diferenciación

- Servicios = **qué ofrece** InterCredit (intención comercial: «credit repair Miami»).
- How It Works = **cómo empieza y se desarrolla** (intención informativa/comercial de proceso: «credit repair process»,
  «what to expect in a credit consultation»).

## Mapa de palabras clave (estimado)

| Palabra clave | Vol. est. | Dificultad est. | Intención | Página |
|---|---|---|---|---|
| credit repair process | Media | Media-alta | Informativa/comercial | **/how-it-works/ (principal)** |
| how does credit repair work | Media-alta | Alta | Informativa | /how-it-works/ (secundaria; difícil) |
| credit repair consultation | Baja | Baja-media | Comercial | /how-it-works/ |
| what to expect credit consultation | Muy baja | Baja | Informativa | /how-it-works/ (H2 + FAQ) |
| credit repair steps | Baja-media | Media | Informativa | /how-it-works/ |
| how long does credit repair take | Media | Media | Informativa | /how-it-works/ FAQ |
| credit consultation miami | Muy baja | Baja | Local | /how-it-works/ (mención) |
| credit repair miami | Baja-media | Media (local pack) | Local comercial | /services/credit-repair/ + portada |
| credit counseling consultation | Baja | Media (NFCC) | Informativa | **No** apuntar: sugiere asesoría sin ánimo de lucro (17) |
| cómo funciona la reparación de crédito | Baja | Baja-media | Informativa ES | futuro `/es/como-funciona/` |

## On-page

| Elemento | Valor |
|---|---|
| Title | How Credit Repair Consulting Works \| InterCredit Solution (57) |
| Meta description | How InterCredit works: book a 15, 30 or 60-minute consultation, review your situation with our Miami team, and leave with a clear next step. (147) |
| H1 | Know where you stand. Understand your next step. (el eyebrow «How InterCredit works» y el lead llevan las palabras clave) |
| H2 | Where would you like to start? · Three steps from questions to a clear plan. · Financial guidance is better when you know who is behind it. · What to expect from your first consultation. · Look at the evidence before you book. · Questions about the process · Choose a time that works for you. · Prefer to ask a question first? |
| H3 | Pasos Review / Strategy / Guidance; objetivos; subapartados de la consulta |
| Canonical | `https://www.intercreditsolution.com/how-it-works/` (lo pone `withAnalytics`) |
| Robots | index, follow (solo en www; fuera, noindex como el resto) |
| Open Graph | og:title, og:description, og:url, og:type=website, og:image = captura del hero 1200×630 (nueva) — **el sitio no tiene OG en ninguna página**: proponer añadirlo a `page()` para todas |
| Breadcrumb visible | Home / How It Works |

## Datos estructurados (el sitio hoy no tiene ninguno)

JSON-LD en `@graph`, solo con hechos verificables:

- `WebPage` (name, description, url, `inLanguage: en`, `breadcrumb`, `about` → `#organization`).
- `BreadcrumbList` (Home → How It Works).
- `FAQPage` con las 9 preguntas **visibles** de la página (Google ya no muestra rich results de FAQ a casi nadie desde
  2023, pero el marcado sigue ayudando a motores de respuesta; no inventar preguntas que no estén en pantalla).
- Referencia a una entidad `FinancialService` / `LocalBusiness` con `@id` `https://www.intercreditsolution.com/#organization`
  y NAP idéntico (13590 SW 134th Ave, Suite 203, Miami, FL 33186 · (786) 220-5838) — **se define una vez en la portada**
  (tarea aparte del backlog, beneficia a todo el sitio).
- **No** usar `HowTo` (Google lo retiró de los resultados) ni `Review`/`AggregateRating` propios (autorreseñas no
  elegibles y riesgo de parecer selectivo).

## AEO / GEO (motores de respuesta y generativos)

- Respuestas directas en la primera frase de cada FAQ («No. InterCredit does not guarantee…», «Yes. Consultations booked
  online take place over Google Meet…»): citables tal cual.
- Hechos concretos y estables en texto plano (duraciones, formato, horario, NAP, 24 h para reprogramar) — los LLM citan
  datos, no adjetivos.
- Lista ordenada real (`<ol>`) para los 3 pasos y los 4 pasos de la consulta.
- Entidad clara: «InterCredit Solution LLC», «Jessica Sotolongo, Founder & CEO», «Miami, FL», «Despierta América
  (Univision)» con enlace a `/about-us/#media`.
- Coherencia EN/ES cuando exista `/es/` (`hreflang` recíproco).

## Enlazado interno

Ver 05. Desde servicios con «how the process works»; desde How It Works a cada servicio por su nombre; portada
`#personalized-strategy` → «See the full process».

## Benchmark (agente de investigación, 20-dic; páginas no abiertas una a una)

| Referencia | Qué tomar | Qué evitar |
|---|---|---|
| NFCC «What to expect when you schedule a credit report review session» | Explicar duración, qué preparar y resultado | Solo FAQ, sin secuencia visual |
| GreenPath «Navigating the credit counseling process» | Tono sin juicio, fases | Proceso enterrado en un blog |
| MMI «What to expect in your credit counseling session» | Lista «documents to have ready» | Texto largo con un solo CTA |
| InCharge «How it works and what it costs» | Proceso y coste juntos (transparencia) | Maquetación saturada |
| Facet «Membership / how it works» | 3–4 pasos y un único «Book a call»; asesores con nombre | Jerga fintech |
| Edward Jones «Meeting a financial advisor» | «Escuchamos primero»; qué le preguntaremos | Stock genérico |
| Nova Credit (crédito internacional) | Explicar por qué el historial extranjero no se transfiere | Prometer importar historial |
| Lexington Law «How does credit repair work» | Solo los pasos llanos de disputa | Su modelo comercial (acción del CFPB) |
