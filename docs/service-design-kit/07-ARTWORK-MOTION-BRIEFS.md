# Artwork & Motion System — production briefs

## Quality baseline
Use the current Credit Repair hero (user-approved visual direction): navy backdrop, white/light interface panels, corporate gradients, floating cards, stock person cutout over cyan circle, connection line and pause control. This is the design reference, not a request to replicate third-party proprietary interfaces. Use existing component source and assets when authorized. Do not create generic browser mockups that imply a functioning customer portal.

## Asset specification
- Each artwork has independent layers, no overall rectangular background. Main panel and cards are opaque on their own; exterior transparent.
- HTML/CSS for editable text, gradients, progress illustrations and controls. Use existing icon library or official brand shapes. SVG only where appropriate for actual vector assets in code; prefer existing raster photos for people.
- Stock photo cutout: natural business/casual professional adult, no artificial testimony. Use authorized bank first; export alpha WebP/PNG; inspect hair/edges on dark and light. Document licensing.
- Main composition: desktop reference aspect ratio ~4:3 or 5:4, adjust to approved Hero; mobile simplified 1:1/4:3 depending visual content, no tiny interface text. Use normalized positions and breakpoint variants.
- Artboards (design reference): 1440-wide page; artwork approx 540–680px desktop depending container; mobile 320–430px content. Build responsive with reserved aspect-ratio, no fixed canvas overflow.
- Main panel: balanced typography, rounded corners from current tokens, subtle shadow; floating cards 1–3. Use whitespace, consistent icon sizes and minimal labels. Decorative shapes low opacity.
- No actual credit scores, balances, SSN, bureau records, names, account IDs or realistic personal reports. Use sample labels when needed. No real client data.
- If a design uses completion icons, they indicate review/steps, not improved financial outcomes. No upward score graphs, falling debt balances or approval marks. Avoid implying protection guarantees.

## Pilot production brief
### A1 — Hero: Credit Profile Overview
Preserve existing artwork approved by user. Audit layout and animation implementation, fix only if visual or functional regression. Main surface: “Credit Profile Overview” and “Credit Factors.” Cards: “Credit Report Review”, “Personalized Action Plan”. Retain sample/illustrative context. Stock cutout and brand circle remain. Ensure bars appear as illustrative review elements rather than actual performance scores. Pause control remains accessible.
**Fallback:** static final layers.

### A2 — Situation/Scope: Report Review
New original artwork, visually related but clearly different from A1.
- Main white surface: “Credit Report Review” with 3 lines: Account details / Reported dates / Personal information.
- Floating card: “Information to review”, labels “Duplicate entry?” and “Unfamiliar detail?” (illustrative questions, not claims).
- Secondary panel: “Questions to explore” with simple lines.
- Optional stock cutout: adult reviewing document/tablet (not same person as Hero if unrelated). Use one corporate ring.
- Background transparent, cyan connector path or highlighted sample row.
- No fabricated full credit report or numeric score.
**Motion:** one entry, row highlights sequentially (review activity), cards settle. 2–4 sec. In viewport only. Final state visible. No loop needed.

### A3 — Process: Review / Strategy / Guidance
Three compact mini scenes, shared design language:
1. Review: document icon/panel + magnifier, label “Review”.
2. Strategy: three neutral option cards with connection line, label “Strategy”.
3. Guidance: conversation icon + compact plan document, label “Guidance”.
One connected sequence; no visual display of “approved” or “resolved” outcomes.
**Motion:** line draws once, each step enters 150–250ms stagger; content already present and accessible. Reduced motion shows static sequence.

### A4 — Education
Use original verified media poster from current page. No invented photo or altered clip. Light editorial frame, readable caption and accessible button. Background navy with subtle brand-symbol shape. Load external player only on authorized interaction where practical.

### A5 — Journey/Related cards
Use existing stage navigator with active stage indicator only after CMS confirms. Derive related card mini artwork from other service artwork (static reduced composition, no full animation). Do not generate a large new graphic for each card.

## Catalogue art concepts (after pilot approval)
Map IDs to actual services per inventory; no rollout before gate.
| ID | Hero concept | Floating cards / human concept | Secondary graphic |
|---|---|---|---|
| S02 | Account Options Review | Account details, Options to discuss; adult with notebook | Three neutral option paths, no promised savings |
| S03 | Report Activity Overview | Recent update, Report information; adult using tablet | Timeline of generic report updates, no score trend |
| S04 | Unfamiliar Activity Review | Review alert, Protection options; adult reviewing phone | Shield/alert informational checklist, no guarantee |
| S05 | U.S. Credit Foundations | Common requirements, Credit history concepts; professional adult | Simple journey from questions to requirements |
| S06 | Collection Account Context | Account context, Questions for qualified counsel; neutral documents | Communication/referral map; no courthouse success, legal claims or trial outcome |
| S07 | Business Credit Overview | Reporting context, Business questions; small business professional | Business report fields and neutral decision tree |
| S08 | Personal Information Review | Details to verify, Reporting sources; person reviewing document | Abstract comparison of fields with no PII |
| S09 | Existing Account Reporting | Issuer information, Reporting considerations; adult holding generic card silhouette | Issuer → reporting info diagram; no tradeline, score increase or approval claims |

## Motion tokens
- Hero: reuse existing approved sequence and timing; if changed, storyboard ~3–6 seconds, final stable frame. No repeated entrance loop.
- Secondary art: 2–4 seconds, subtle opacity + transforms; no continuous decorative movement by default.
- Timeline: finite 1–2 seconds with stagger. Respect reduced motion, pause motion outside viewport; do not start animations until content is ready.
- If motion automatically runs longer than 5 seconds alongside content, ensure usable pause/stop/hide as applicable; prefer finite short sequences. No strobing or scroll hijacking.
- Use CSS or existing animation tooling. Avoid full animated videos for UI composition, large libraries or duplicate players.
- Prioritize poster/static fallback, avoid invisible content during load, no layout shift. Any animated element must have a reasonable stable frame.

## Asset manifest deliverable per piece
ID, description, service ref, file paths, source/rights, asset dimensions/bytes, responsive variants, motion preset/duration, reduced-motion behavior, alt/decorative status, screenshots and approval status. Existing assets unchanged; new assets editable as layers. Supply BEFORE/AFTER and static desktop/mobile previews for review.
