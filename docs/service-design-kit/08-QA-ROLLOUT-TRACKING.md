# Implementation, QA and rollout acceptance

## Implementation backlog
| ID | Priority | Deliverable | Depends | Acceptance |
|---|---|---|---|---|
| D01 | P0 | Audit repo, branch, routes, CMS and preview | none | real inventory + BEFORE evidence |
| D02 | P0 | Claims, ads policy, scope, media audit | D01 | blocked/non-blocked service list |
| D03 | P0 | Design direction and sectional wireframes | D01 | 2 concepts compared; selected rationale |
| D04 | P0 | CMS variant/adaptor | D01,D03 | pilot opt-in; legacy unchanged |
| D05 | P0 | Pilot content + metadata | D02,D04 | unique verified copy, existing legal preserved |
| D06 | P0 | Pilot art A2/A3 + existing Hero | D03 | responsive transparent assets; reduced motion |
| D07 | P0 | Pilot page and conversion route | D04–06 | coherent layout, working single booking |
| D08 | P0 | Booking and consent regression | D07 | sandbox/mock success, no PII analytics |
| D09 | P0 | SEO & accessibility | D07 | canonical/H1/links/focus tests |
| D10 | P0 | Responsive QA and fixes | D07 | no crop/overflow/hidden actions |
| D11 | P1 | Performance comparison | D07 | measurable before/after, no unjustified regression |
| D12 | P0 | Preview and approval package | D08–11 | ready for review, no prod changes |
| D13 | P0 | Rollout after approval | D12+explicit approval | service-by-service QA |

## UX test matrix
- 320×568, 360×800, 375×667, 390×844, 400×750, 430×932; tablet 768/820/1024; desktops 1280/1440/1920/2560. Test landscape and zoom (incl 200%).
- Screenshot full page and key areas at actual native layout size. Compare Home design tokens and current Hero.
- No overflow, cutouts, overlap, tiny text, clipped controls, incorrect focus, decorative interference or unexpected layout jumps.
- Menu opens/closes, Smart Header, sticky bottom bar, safe areas, virtual keyboard. Booking focus and submit visible. Sticky header not hiding anchor targets.
- Verify keyboard nav, focus-visible, accordion aria and video controls, reduced motion, contrast, meaningful alt for photos, decorative illustrations hidden appropriately.
- Inspect actual screenshots, not just test passing. Correct all unintended overlap/clip and rerun.

## Functional tests
1. Hero CTA opens/sends to verified booking, secondary phone uses verified global number; all repeated CTA consistent.
2. Calendar opens with existing duration/availability options, exactly one functional instance.
3. Consent checkboxes/disclaimers intact; no duplicated event handler.
4. Complete booking only in mock/sandbox, test success/failure/retry; no real notices or appointments.
5. FAQ open/close via keyboard; video play/pause, error fallback; related services route to live canonical.
6. No console errors, hydration issues, multiple network loads of same heavy asset.
7. Service variant opt-in tested; legacy pages unchanged; optional missing media no empty container.

## Analytics
Use existing event conventions and authorized GTM/GA4 property; do not install second tag/container. Map, don't duplicate.
| Action | Candidate event | Safe dimension | Conversion |
|---|---|---|---|
| Page visit | page_view | page_type=service, public canonical | no |
| CTA | booking_cta_click | cta_location=hero/scope/process/final/mobile_bar | no |
| Booking opens | booking_open | cta_location | no |
| Start | booking_start | generic booking_step | no |
| Calendar submit | booking_submit | generic step | no |
| Confirmed | booking_complete | non-sensitive boolean context only | yes if approved |
| Contact valid submission | generate_lead | form_type=contact | yes if distinct |
| Phone link | phone_click | cta_location | no |
| FAQ expands | faq_expand | generic location only | no |
| Video engagement | media_video_start/complete | media_type=education | no |
Do not log which private problem, financial situation, actual user information, answers, report content, score, debt, booking token or URL query fields. Evaluate public route/title and refine redaction/route exclusions if necessary. Conversions represent confirmed outcomes; no duplicate counting with lead event. Consent system authorizes measurement; no remarketing/advertising or user-data signals without explicit authorization and eligibility. Test actual network payload and DebugView with synthetic data in test environment. No configuration changes to Google Ads.

## SEO and performance
- Unique H1/title/description per service, existing canonical and routes preserved; sitemap contains correct public links (production rollout only).
- Validate status codes, noindex preview, metadata SSR/indexability, internal links, no fake rich results.
- Measure LCP/CLS and responsiveness before/after with same environment and viewport; record actual values. General targets LCP <=2.5s, CLS <=0.1, INP <=200ms as field targets; don't equate lab data with field data or promise scores. Consider poster, asset sizes, request duplication.
- No additional dependency if existing CSS suffices. Report JS, image payload changes, third-party player usage and why. Prefer lazy loading lower media without delaying critical Hero content.
- Provide manual browser/device QA status: emulation is not real iOS/Android testing. Mark untested environments correctly.

## Release gate
P0 blockers: wrong content, unresolved claims/licensing, incorrect booking/consent, sensitive analytics, broken navigation, major responsive/accessibility failures, incorrect indexing, unauthorized deployment or advertising. Require a documented PASS for relevant tests; classify others NOT APPLICABLE/NOT TESTED with reason. No fake percentage.

## After pilot approval
1. Confirm real catalogue and service owners; retire historical entries not found.
2. Approve service-specific copy, metadata, graphics and restrictions.
3. Rollout by small batches (2–3 services), validate each desktop/mobile, links, booking and semantics.
4. Maintain stable URLs; test rollback per service.
5. Launch only after explicit production approval.
6. Observe organic and eligible channel traffic, confirmed bookings, booking start→complete, CTA locations, device type, page engagement and page indexing at 7/30/60/90 days. Compare periods based on real traffic and confounding changes, never claim causal uplift without evidence.

## Report template
Branch/commit:
Preview:
Scope:
Design decisions:
Claims verified / outstanding:
CMS changes:
Media licences:
Tests PASS/FAIL/NOT TESTED:
Performance lab results and limitations:
Privacy and consent:
Existing services unaffected:
Screenshots:
Rollback:
Outstanding decisions:
Recommendation: GO / CONDITIONAL GO / NO-GO for next phase (not automatic production approval).
