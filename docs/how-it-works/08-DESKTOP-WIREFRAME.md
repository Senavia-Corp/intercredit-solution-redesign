# 08 · Wireframe escritorio y tablet

Agent 04 (Senior UX/UI). Contenedor `max-w-7xl` (1280) con `px-8` → 1216 útiles. Medidas en px a 1440. El prototipo
(`prototype/index.html`) materializa este wireframe.

## 1 · Hero (ink, ~640 de alto visible bajo el header de 28+72)

```
┌──────────────────────────────────────────────────────────────────────────────────────┐
│ Home / How It Works                                                                    │
│ ● HOW INTERCREDIT WORKS                         ┌──── ilustración 55 % ─────────────┐ │
│ Know where you stand.                           │  ┌ Your Personalized Strategy  [Sample]┐
│ Understand your next step.          (H1 56)     │  │ ● Goals ─● Review ─● Options ─◎ Next│
│ Our credit and debt consulting process…  (lead) │  │ ▭ Your goals      ▭ Questions       │
│ [ BOOK A CONSULTATION ]  See How It Works ↓     │  └─────────────────────────────────────┘
│ [G 5.0 · 76 reviews]  [Univision] Despierta Am. │ (Jessica en disco) ┌ Your Next Step ┐   │
│ 📅 15, 30 or 60-min · Google Meet · Mon–Fri ET  │                    │ ✓ Consultation │   │
│                                                 └────────────────────└────────────────┘───┘
└──────────────────────────────────────────────────────────────────────────────────────┘
```
Rejilla 45/55 (la misma de `hero()` con `artwork`). La línea de ruta sale del borde inferior del panel hacia la sección 2.

## 2 · Starting point (porcelana)

```
 FIND YOUR STARTING POINT
 Where would you like to start?                       Not sure? That's what the consultation is for. →
 ─────────────────────────────────────────────────────────────────────────────────────────
 01  [icono] Improve My Credit        Understand what may be affecting…     Credit Repair & Consulting →
                                                                             Update Personal Info…      →
                                                                             Add Existing Cards…        →
 ─────────────────────────────────────────────────────────────────────────────────────────
 02  [icono] Resolve My Debt          …                                      …
 ─────────────────────────────────────────────────────────────────────────────────────────
 03 …   04 …
```
Lista editorial de 4 filas (3 columnas: título 3/12 · texto 5/12 · enlaces 4/12), separadores finos, número grande en
gris. Hover: la fila gana un filo izquierdo degradado y el número se colorea. **No es un selector con estado**: todo
visible, cero JS. Tablet (768–1023): 2 columnas (título+texto | enlaces).

## 3 · Process (blanco)

```
 THE INTERCREDIT PROCESS
 Three steps from questions to a clear plan.
 ┌──────── 5/12 texto ──────────┐   ┌──────────── 7/12 panel sticky (top 96) ─────────────┐
 │ ①─ Review                    │   │ Your Strategy · Sample                              │
 │   We start with your goal…   │   │ [Review]──[Strategy]──[Guidance]   (pestañas)       │
 │   → takeaway                 │   │                                                      │
 │ │                            │   │  contenido del estado activo (filas, chips, plan)   │
 │ ②─ Strategy                  │   │                                                      │
 │ │                            │   └──────────────────────────────────────────────────────┘
 │ ③─ Guidance                  │
 └──────────────────────────────┘
 [ No generic package. No promise of a specific score… ]          [ BOOK A CONSULTATION ]
```
- Cada paso ocupa su altura natural (~360–420), no 100vh: **no hay scroll hijacking**; el panel solo cambia de estado
  cuando el paso cruza el 45 % del viewport (IntersectionObserver).
- Las pestañas del panel también son botones (`aria-controls`, flechas ←→): se puede explorar sin hacer scroll.
- Sin JS: el panel muestra el estado «Guidance» completo (estado final) y los tres pasos se leen en la columna.
- Tablet: panel no sticky, encima de los pasos, con las pestañas.

## 4 · Advisor (ink + ala al 6 %)

```
 ┌──────── vídeo 7/12 (16:9, fachada) ───────┐   MEET THE FOUNDER
 │  ▶  Jessica introduces InterCredit  [ES]   │   Financial guidance is better when you know…
 └────────────────────────────────────────────┘   Jessica Sotolongo leads InterCredit…
  [foto redonda Jessica] Jessica Sotolongo        Having shared credit guidance…
  Founder & CEO                                   Meet the team →   Book a Consultation →
```

## 5 · What to expect (papel)

```
 YOUR FIRST CONSULTATION
 What to expect from your first consultation.
 ┌ 7/12 ─────────────────────────────────────┐  ┌ 5/12 tarjeta «Your next step» (sticky) ┐
 │ How it works   1 ─ 2 ─ 3 ─ 4 (lista)       │  │ Consultation                            │
 │ Helpful to have ready (lista con ✓)        │  │ [15] [30] [60] min  (estático)          │
 │ Topics we can discuss (chips)              │  │ Google Meet · EN/ES · Mon–Fri 9–5 ET    │
 │ Choosing a length (tabla 3 filas) [D3]     │  │ Reschedule from your email              │
 │ After the consultation [D7]                │  │ [ BOOK A CONSULTATION ]                 │
 └────────────────────────────────────────────┘  └─────────────────────────────────────────┘
```
La tarjeta no es interactiva (los chips 15/30/60 no se pueden pulsar: son información). La elección real se hace en el
widget. La línea de ruta termina en el nodo verde de la tarjeta.

## 6 · Evidence (blanco)

Franja de 4 evidencias en una fila (Google · Univision · vídeo de cliente · oficina), cada una con su enlace; debajo,
una línea CROA & FCRA y el aviso «Individual experiences…». Altura ~360. Univision usa `univision-feature-1200.jpg`
recortada 4:3; el vídeo de Nataly con fachada.

## 7 · FAQ

`faqSection()` existente (4/12 intro sticky + 8/12 acordeón), con las 9 preguntas de ámbito «how».

## 8 · Booking

```
 BOOK A CONSULTATION
 Choose a time that works for you.                    [G 5.0] Call (786) 220-5838
 Pick 15, 30 or 60 minutes… · Google Meet · Mon–Fri 9–5 ET · Reschedule up to 24 h before
 You have the right to dispute… (derechos, cuerpo 14 px)
 ┌──────────────────── bookingCard() 1040 máx. ──────────────────────────────┐
 │ widget split: datos + casillas │ calendario día → horas                     │
 └────────────────────────────────────────────────────────────────────────────┘
 Exact recommendations, timing, fees… (aviso)
```
**Desviación del brief (dos columnas info | widget):** el widget split ya es de dos columnas y necesita ≥ 860 px; en una
columna derecha de ~700 px caería a su layout estrecho. Se apila: información arriba, widget a ancho completo. Ver 14.

## 9 · Cierre (ink, ~260)

Una fila: H2 «Prefer to ask a question first?» + texto + [Call] [Book] + 3 chips. Ala de marca al 5 %.

## Breakpoints

| Ancho | Cambios |
|---|---|
| ≥ 1280 | Como arriba |
| 1024–1279 | Hero 45/55 igual; panel del proceso 6/12 |
| 768–1023 | Una columna con 2 subcolumnas en Starting point y What to expect; panel encima de los pasos |
| < 768 | Ver 09 |
