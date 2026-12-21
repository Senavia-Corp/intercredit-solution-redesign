// INTERCREDIT — ANIMATED FINANCIAL EXPERIENCES
// Layered, data-driven artwork for the service heroes. Docs: docs/service-graphics-system/.
//
// One artwork = one config object (see `artworks` below). Components are plain template functions
// (this site is static HTML, no framework): ServiceHeroArtwork > ArtworkStage > layers of
// AmbientShape, MainInterfacePanel, FloatingCard, HumanCutout, AnimatedIndicator and DecorativeIcon.
// MotionSequence is data, not code: every element carries `at` (start, ms) and `motion` (keyframe
// family); CSS plays it (dist/assets/artwork.css) and dist/assets/artwork.js only pauses, replays and
// stops it off screen.
//
// Geometry is in artboard units (1u = 1em of the stage). Wide stage: 64u × 52u. Compact stage
// (container < 480px): 40u × 42u. `place` holds wide coordinates, `compact` the compact ones;
// `compact: false` drops the element from the compact composition.
//
// Content rules (CROA / FTC): the artwork shows a review and a guidance process. No scores, no
// score changes, no approvals, no deletions, no amounts, no personal data. The panel is labelled as
// a sample; it is not a portal that clients can use.

const esc = (text) => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ---------- DecorativeIcon: the artwork's own icon set (24×24, 1.75 stroke, round joins) ----------
const paths = {
  report: '<path d="M7 3.5h7l4 4V19a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 19V5a1.5 1.5 0 0 1 1-1.5Z"/><path d="M14 3.5V8h4"/><path d="M9 12h6M9 15.5h4"/>',
  factors: '<path d="M4 19h16"/><path d="M7 16v-4M12 16V7M17 16v-6"/>',
  history: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l2.5 2"/>',
  gauge: '<path d="M4 15a8 8 0 1 1 16 0"/><path d="M12 15l3-4"/><circle cx="12" cy="15" r="1"/>',
  accounts: '<rect x="3.5" y="6" width="17" height="12" rx="2"/><path d="M3.5 10h17M7 14.5h3"/>',
  search: '<circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/>',
  chat: '<path d="M5 6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5v6a2.5 2.5 0 0 1-2.5 2.5H11l-4 3.5V15h0a2.5 2.5 0 0 1-2-2.5Z"/>',
  calendar: '<rect x="4" y="5.5" width="16" height="14" rx="2"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>',
  plan: '<path d="M9 5.5h9M9 12h9M9 18.5h9"/><path d="m3.5 5.5 1.5 1.5 2.5-3M3.5 12l1.5 1.5 2.5-3"/><circle cx="5.25" cy="18.5" r="1.5"/>',
  route: '<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h5.5a3.5 3.5 0 0 0 0-7h-3a3.5 3.5 0 0 1 0-7H16"/>',
  insight: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.4 1 1.2 1 2.1h5c0-.9.4-1.7 1-2.1A6 6 0 0 0 12 3Z"/>',
  shield: '<path d="M12 3.5 5 6v5.5c0 4.3 2.9 7.8 7 9 4.1-1.2 7-4.7 7-9V6Z"/><path d="m9 12 2 2 4-4"/>',
  user: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  pin: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>',
  dot: '<circle cx="12" cy="12" r="3"/>',
  card: '<rect x="3" y="5.5" width="18" height="13" rx="2.2"/><path d="M3 9.5h18M6.5 15h4"/>',
  bell: '<path d="M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5H5Z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.3 3.6 5.2 3.6 8.5s-1.2 6.2-3.6 8.5c-2.4-2.3-3.6-5.2-3.6-8.5S9.6 5.8 12 3.5Z"/>',
  building: '<path d="M5 20.5V5a1.5 1.5 0 0 1 1.5-1.5h7A1.5 1.5 0 0 1 15 5v15.5M15 9.5h3a1.5 1.5 0 0 1 1.5 1.5v9.5M3.5 20.5h17"/><path d="M8.5 7.5h3M8.5 11h3M8.5 14.5h3"/>',
  folder: '<path d="M3.5 7A1.5 1.5 0 0 1 5 5.5h4l2 2.5h8a1.5 1.5 0 0 1 1.5 1.5v8.5A1.5 1.5 0 0 1 19 19.5H5A1.5 1.5 0 0 1 3.5 18Z"/>',
  home: '<path d="M4 11 12 4.5 20 11"/><path d="M6.5 9.5v10h11v-10"/><path d="M10.5 19.5v-5h3v5"/>',
  mail: '<rect x="3.5" y="6" width="17" height="12" rx="2"/><path d="m4 7 8 6 8-6"/>',
};
export const decorativeIcon = (name, cls = '') => `<svg class="ic-ico ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths[name] || paths.dot}</svg>`;

// ---------- placement helpers ----------
const num = (value) => (typeof value === 'number' ? `${value}em` : value);
// Inline custom properties: wide geometry, compact geometry and the motion slot.
const vars = ({ place = {}, compact, at = 0, motion = 'rise', z }) => {
  const out = [];
  for (const [key, value] of Object.entries(place)) out.push(`--${key}:${num(value)}`);
  if (compact) for (const [key, value] of Object.entries(compact)) out.push(`--c${key}:${num(value)}`);
  out.push(`--at:${at}ms`);
  if (z !== undefined) out.push(`--z:${z}`);
  return { style: out.join(';'), motion };
};
const layerAttrs = (item) => {
  const { style, motion } = vars(item);
  return `style="${style}" data-motion="${motion}"${item.compact === false ? ' data-compact="hide"' : ''}`;
};

// ---------- AnimatedIndicator ----------
// bar: a review track that fills and ends in a check (reviewed) or a pulsing dot (in review).
// dots: a row of month markers (pattern only, no data). check: a small badge that pops.
export const animatedIndicator = (indicator, at = 0) => {
  if (indicator.type === 'bar') {
    return `<span class="ic-track" style="--fill:${indicator.fill ?? 1};--at:${at}ms"><span class="ic-track-fill" data-motion="fill"></span></span>
<span class="ic-state ic-state-${indicator.done ? 'done' : 'open'}" style="--at:${at + 520}ms" data-motion="pop">${indicator.done ? decorativeIcon('check') : '<span class="ic-pulse"></span>'}</span>`;
  }
  if (indicator.type === 'dots') {
    return `<span class="ic-dots">${indicator.pattern.split('').map((mark, index) => `<span class="ic-dot ic-dot-${mark === 'o' ? 'open' : 'on'}" style="--at:${at + index * 70}ms" data-motion="pop"></span>`).join('')}</span>`;
  }
  if (indicator.type === 'segments') {
    return `<span class="ic-segments">${indicator.parts.map((part, index) => `<span class="ic-seg ic-seg-${index}" style="--w:${part};--at:${at + index * 120}ms" data-motion="grow"></span>`).join('')}</span>`;
  }
  return `<span class="ic-check" style="--at:${at}ms" data-motion="pop">${decorativeIcon('check')}</span>`;
};

// ---------- MainInterfacePanel ----------
const panelBlock = (block) => {
  block = { ...block, place: block.area ? { area: block.area } : {} };
  if (block.type === 'factors') {
    return `<div class="ic-block ic-block-factors" ${layerAttrs(block)}>
<p class="ic-block-title">${decorativeIcon(block.icon || 'factors', 'ic-ico-sm')}<span>${esc(block.title)}</span></p>
<ul class="ic-rows">${block.rows.map((row, index) => `<li class="ic-row"${row.compact === false ? ' data-compact="hide"' : ''} style="--at:${(block.at || 0) + 260 + index * 140}ms" data-motion="rise-sm">
<span class="ic-row-icon">${decorativeIcon(row.icon)}</span><span class="ic-row-label">${esc(row.label)}</span>${animatedIndicator(row.indicator, row.indicatorAt)}</li>`).join('')}</ul>
</div>`;
  }
  if (block.type === 'history') {
    return `<div class="ic-block ic-block-history" ${layerAttrs(block)}>
<p class="ic-block-title">${decorativeIcon('history', 'ic-ico-sm')}<span>${esc(block.title)}</span></p>
${animatedIndicator({ type: 'dots', pattern: block.pattern }, block.dotsAt)}
${block.note ? `<p class="ic-block-note">${esc(block.note)}</p>` : ''}
</div>`;
  }
  if (block.type === 'steps') {
    return `<div class="ic-block ic-block-steps" ${layerAttrs(block)}>
<ol class="ic-steps">${block.steps.map((step, index) => `<li class="ic-step ic-step-${step.state}" style="--at:${(block.at || 0) + 200 + index * 260}ms" data-motion="pop"><span class="ic-step-node">${decorativeIcon(step.icon)}</span><span class="ic-step-label">${esc(step.label)}</span></li>`).join('')}</ol>
<span class="ic-steps-line" style="--at:${(block.at || 0) + 300}ms" data-motion="draw-x"></span>
</div>`;
  }
  if (block.type === 'events') {
    return `<div class="ic-block ic-block-events" ${layerAttrs(block)}>
<p class="ic-block-title">${decorativeIcon(block.icon || 'bell', 'ic-ico-sm')}<span>${esc(block.title)}</span></p>
<ul class="ic-events">${block.events.map((event, index) => `<li class="ic-event"${event.compact === false ? ' data-compact="hide"' : ''} style="--at:${(block.at || 0) + 260 + index * 160}ms" data-motion="rise-sm">
<span class="ic-row-icon">${decorativeIcon(event.icon)}</span><span class="ic-row-label">${esc(event.label)}</span><span class="ic-tag ic-tag-${event.state || 'done'}" style="--at:${(block.at || 0) + 700 + index * 160}ms" data-motion="pop">${event.state === 'new' ? '<span class="ic-pulse"></span>' : decorativeIcon('check')}<span>${esc(event.tag)}</span></span></li>`).join('')}</ul>
</div>`;
  }
  if (block.type === 'skeleton') {
    return `<div class="ic-block ic-block-skeleton" ${layerAttrs(block)}>${block.title ? `<p class="ic-block-title">${decorativeIcon(block.icon || 'report', 'ic-ico-sm')}<span>${esc(block.title)}</span></p>` : ''}
${block.lines.map((width, index) => `<span class="ic-skel" style="--w:${width}%;--at:${(block.at || 0) + 120 + index * 90}ms" data-motion="grow"></span>`).join('')}
</div>`;
  }
  return '';
};

export const mainInterfacePanel = (panel) => `<div class="ic-panel" data-layout="${panel.layout || 'stack'}"${panel.side === 'right' ? ' data-side="right"' : ''} ${layerAttrs(panel)}>
<div class="ic-panel-rail" aria-hidden="true"><span class="ic-panel-mark"></span>${panel.rail.map((name, index) => `<span class="ic-rail-icon${index === panel.railActive ? ' is-active' : ''}">${decorativeIcon(name)}</span>`).join('')}</div>
<div class="ic-panel-body">
<div class="ic-panel-head"><p class="ic-panel-title">${esc(panel.title)}</p>${panel.tag ? `<span class="ic-panel-tag">${esc(panel.tag)}</span>` : ''}</div>
<div class="ic-panel-grid">${panel.blocks.map(panelBlock).join('')}</div>
</div>
</div>`;

// ---------- FloatingCard ----------
export const floatingCard = (card) => `<div class="ic-card ic-card-${card.variant || 'plain'}" ${layerAttrs(card)}>
<div class="ic-card-head"><span class="ic-card-icon">${decorativeIcon(card.icon)}</span><span class="ic-card-title">${esc(card.title)}</span></div>
${card.items ? `<ul class="ic-card-list">${card.items.map((item, index) => `<li class="ic-card-item ic-item-${item.state || 'done'}" style="--at:${card.at + 260 + index * 160}ms" data-motion="rise-sm"><span class="ic-item-mark">${item.state === 'open' ? '<span class="ic-pulse"></span>' : item.state === 'next' ? `<span class="ic-item-num">${index + 1}</span>` : decorativeIcon('check')}</span><span>${esc(item.label)}</span></li>`).join('')}</ul>` : ''}
${card.indicator ? `<div class="ic-card-indicator">${animatedIndicator(card.indicator, card.at + 300)}</div>` : ''}
${card.note ? `<p class="ic-card-note">${esc(card.note)}</p>` : ''}
</div>`;

// ---------- HumanCutout ----------
// The photo is a transparent WebP whose width equals the circle's diameter; the body is already
// clipped round below the circle's centre, so the head can rise out of the top of the circle.
// shape 'round': a square photo (objects, hands, documents) shown inside the circle instead of a cutout.
export const humanCutout = (human) => `<div class="ic-human${human.shape === 'round' ? ' ic-human-round' : ''}" ${layerAttrs(human)}>
<span class="ic-human-disc" style="--at:${human.at}ms" data-motion="disc"></span>
<img class="ic-human-photo" style="--at:${human.at + 160}ms" data-motion="${human.shape === 'round' ? 'fade' : 'rise-photo'}" alt="" decoding="async" loading="${human.eager ? 'eager' : 'lazy'}" src="${human.src}" srcset="${human.srcset}" sizes="${human.sizes}" width="${human.width}" height="${human.height}"/>
</div>`;

// ---------- AmbientShape ----------
const ambientShape = (shape) => {
  const attrs = layerAttrs({ motion: 'fade', ...shape });
  if (shape.type === 'glow') return `<span class="ic-amb ic-glow ic-glow-${shape.tone}" ${attrs}></span>`;
  if (shape.type === 'ring') return `<span class="ic-amb ic-ring" ${attrs}><svg viewBox="0 0 100 100" aria-hidden="true" focusable="false"><defs><linearGradient id="ic-ring-${shape.id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#20B4E5"/><stop offset="1" stop-color="#9EB342"/></linearGradient></defs><circle cx="50" cy="50" r="49.4" fill="none" stroke="url(#ic-ring-${shape.id})" stroke-width=".5" vector-effect="non-scaling-stroke"/></svg></span>`;
  // Wing: the petal of the InterCredit butterfly, reduced to an outline.
  if (shape.type === 'wing') return `<span class="ic-amb ic-wing" ${attrs}><svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path d="M6 58C6 30 22 8 58 6 56 36 36 56 6 58Z" fill="none" stroke="currentColor" stroke-width="1.2" vector-effect="non-scaling-stroke"/><path d="M6 58 40 22" fill="none" stroke="currentColor" stroke-width="1" vector-effect="non-scaling-stroke" opacity=".6"/></svg></span>`;
  if (shape.type === 'dots') return `<span class="ic-amb ic-dotgrid" ${attrs}></span>`;
  return '';
};

// ---------- Foreground details ----------
const connector = (line) => `<span class="ic-connector" ${layerAttrs({ motion: 'draw', ...line })}><svg viewBox="0 0 ${line.box[0]} ${line.box[1]}" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="${line.d}" pathLength="1"/></svg><span class="ic-node ic-node-a"></span><span class="ic-node ic-node-b"></span></span>`;
const badge = (item) => `<span class="ic-badge" ${layerAttrs({ motion: 'pop', ...item })}>${decorativeIcon(item.icon || 'check')}</span>`;

// ---------- ArtworkStage + ServiceHeroArtwork ----------
// stageRole: put role="img" on the stage instead of the figure, so the pause button is not inside an image
// (axe nested-interactive: children of role="img" are presentational and the button would be hidden from screen
// readers). Opt-in for now (Master Service Template); recommended for every artwork in the rollout.
// pace 'brisk' (default, heroes): the whole timeline plays at about a third of its authored length (--art-tempo in
// artwork.css), so the composition is complete ~2.5 s after it is first seen, before most visitors scroll.
// pace 'base' plays the authored times as written (section artwork further down the page).
export const serviceHeroArtwork = (config, { controls = true, eager = true, id = config.id, loop = true, stageRole = false, pace = 'brisk' } = {}) => {
  const human = config.human && { ...config.human, eager };
  return `<figure class="ic-art" data-artwork="${esc(id)}" data-pace="${pace}"${loop ? '' : ' data-loop="off"'}${stageRole ? '' : ` role="img" aria-label="${esc(config.description)}"`}>
<div class="ic-stage" data-art-stage${stageRole ? ` role="img" aria-label="${esc(config.description)}"` : ''}>
<div class="ic-board" style="--ratio:${config.ratio || '64 / 52'};--cratio:${config.compactRatio || '40 / 42'}">
${(config.ambient || []).map(ambientShape).join('\n')}
${mainInterfacePanel(config.panel)}
${(config.cards || []).filter((card) => (card.z ?? 3) < 5).map(floatingCard).join('\n')}
${human?.src ? humanCutout(human) : ''}
${(config.cards || []).filter((card) => (card.z ?? 3) >= 5).map(floatingCard).join('\n')}
${(config.connectors || []).map(connector).join('\n')}
${(config.badges || []).map(badge).join('\n')}
</div>
</div>
${controls ? `<button class="ic-art-toggle" type="button" data-art-toggle aria-pressed="false"><span class="ic-art-toggle-label">Pause animation</span></button>` : ''}
</figure>`;
};

// ---------- Artwork configs ----------
const person = {
  src: '/assets/artwork/credit-repair-person-640.webp',
  srcset: '/assets/artwork/credit-repair-person-400.webp 400w, /assets/artwork/credit-repair-person-640.webp 640w',
  sizes: '(min-width: 1024px) 240px, 42vw',
  width: 640,
  height: 765,
};

export const artworks = {
  // Concept A — CREDIT PROFILE REVIEW (selected).
  'credit-repair': {
    id: 'credit-repair',
    concept: 'A',
    name: 'Credit Profile Review',
    description: 'Illustration: a sample credit profile review with credit factors, a report review checklist and a personalized action plan, beside a professional looking over the information.',
    ambient: [
      { type: 'glow', tone: 'cyan', place: { x: 20, y: -6, w: 48, h: 46 }, compact: { x: 2, y: -4, w: 38, h: 34 }, at: 0, motion: 'fade-slow' },
      { type: 'glow', tone: 'green', place: { x: -8, y: 22, w: 36, h: 32 }, compact: { x: -8, y: 18, w: 30, h: 28 }, at: 300, motion: 'fade-slow' },
      { type: 'ring', id: 'a', place: { x: 30, y: 1, w: 36, h: 36 }, compact: false, at: 6500, motion: 'fade-ring' },
      { type: 'wing', place: { x: 2, y: 2, w: 7, h: 7 }, compact: false, at: 6700, motion: 'fade' },
      { type: 'dots', place: { x: 54, y: -1, w: 9, h: 4 }, compact: false, at: 6800, motion: 'fade' },
    ],
    panel: {
      place: { x: 11, y: 4, w: 51, h: 37 },
      compact: { x: 1, y: 1, w: 38, h: 23 },
      at: 0,
      motion: 'panel',
      layout: 'overview',
      title: 'Credit Profile Overview',
      tag: 'Sample review',
      rail: ['report', 'factors', 'chat', 'calendar'],
      railActive: 1,
      blocks: [
        {
          type: 'factors', area: 'factors', title: 'Credit Factors', icon: 'factors', at: 900, motion: 'fade',
          rows: [
            { icon: 'history', label: 'Payment History', indicator: { type: 'bar', done: true }, indicatorAt: 2500 },
            { icon: 'gauge', label: 'Credit Utilization', indicator: { type: 'bar', done: true }, indicatorAt: 2750 },
            { icon: 'accounts', label: 'Account Information', indicator: { type: 'bar', done: true }, indicatorAt: 3000 },
            { icon: 'search', label: 'Profile Analysis', indicator: { type: 'bar', fill: 0.6, done: false }, indicatorAt: 3250, compact: false },
          ],
        },
        { type: 'history', area: 'history', title: 'Payment History', pattern: 'xxxxxoxxxxxx', dotsAt: 2600, at: 1500, motion: 'fade', compact: false },
        { type: 'skeleton', area: 'summary', title: 'Report Summary', icon: 'report', lines: [86, 64, 74], at: 1700, motion: 'fade', compact: false },
      ],
    },
    cards: [
      {
        id: 'report', variant: 'plain', icon: 'report', title: 'Credit Report Review', z: 4,
        place: { x: 0, y: 8, w: 17 }, compact: false, at: 1000, motion: 'slide-right',
        items: [{ label: 'Personal info' }, { label: 'Accounts' }, { label: 'Inquiries', state: 'open' }],
      },
      {
        id: 'plan', variant: 'accent', icon: 'plan', title: 'Personalized Action Plan', z: 6,
        place: { x: 36, y: 33, w: 27 }, compact: { x: 14.5, y: 25.5, w: 25.5 }, at: 4600, motion: 'rise', float: true,
        items: [{ label: 'Review report items' }, { label: 'Discuss your options' }, { label: 'Follow your plan', state: 'next' }],
      },
    ],
    human: { ...person, place: { x: -1.5, y: 24.2, w: 21.5 }, compact: { x: 0, y: 22, w: 16 }, at: 2600, motion: 'none', z: 5 },
    connectors: [
      { place: { x: 59.5, y: 19, w: 4, h: 15 }, compact: false, box: [40, 150], d: 'M2 1 C 40 1, 40 149, 6 149', at: 3400 },
    ],
    badges: [
      { place: { x: 60.6, y: 31.4, w: 3.2, h: 3.2 }, compact: { x: 36.4, y: 24.2, w: 2.8, h: 2.8 }, icon: 'check', at: 5900 },
    ],
  },
};

// ---------- The other eight services (approved 19 Dec 2026 after phase 01) ----------
// Same artboard, palette, layers and sequence as Credit Repair. Two mirrored templates keep the
// geometry tested: side 'left' (visual bottom-left, as Credit Repair) and side 'right' (mirrored).
// The compact composition is the same for both. `visual` is either a person cutout or a square
// photo shown in the circle (shape 'round').
const W = 64;
const flip = (place, side) => (side === 'right' ? { ...place, x: W - place.x - place.w } : place);
const cutout = (slug) => ({
  src: `/assets/artwork/${slug}-person-640.webp`,
  srcset: `/assets/artwork/${slug}-person-400.webp 400w, /assets/artwork/${slug}-person-640.webp 640w`,
  sizes: person.sizes, width: 640, height: 765,
});
const roundPhoto = (slug) => ({
  shape: 'round',
  src: `/assets/artwork/${slug}-photo-560.webp`,
  srcset: `/assets/artwork/${slug}-photo-360.webp 360w, /assets/artwork/${slug}-photo-560.webp 560w`,
  sizes: person.sizes, width: 560, height: 560,
});
const compose = ({ id, name, description, side, panel, sideCard, planCard, visual }) => {
  const f = (place) => flip(place, side);
  const round = visual.shape === 'round';
  // Compact: a strategy panel shows only its steps, so it is shorter and everything below moves up.
  const lift = panel.layout === 'strategy' ? 6.5 : 0;
  const up = (place) => ({ ...place, y: place.y - lift });
  if (lift) panel = { ...panel, blocks: panel.blocks.map((block) => (block.type === 'skeleton' ? { ...block, compact: false } : block)) };
  return {
    id, name, description,
    ...(lift ? { compactRatio: `40 / ${42 - lift}` } : {}),
    ambient: [
      { type: 'glow', tone: 'cyan', place: f({ x: 20, y: -6, w: 48, h: 46 }), compact: { x: 2, y: -4, w: 38, h: 34 }, at: 0, motion: 'fade-slow' },
      { type: 'glow', tone: 'green', place: f({ x: -8, y: 22, w: 36, h: 32 }), compact: { x: -8, y: 18, w: 30, h: 28 }, at: 300, motion: 'fade-slow' },
      { type: 'ring', id, place: f({ x: 30, y: 1, w: 36, h: 36 }), compact: false, at: 6500, motion: 'fade-ring' },
      { type: 'wing', place: f({ x: 2, y: 2, w: 7, h: 7 }), compact: false, at: 6700, motion: 'fade' },
      { type: 'dots', place: f({ x: 54, y: -1, w: 9, h: 4 }), compact: false, at: 6800, motion: 'fade' },
    ],
    panel: { place: f({ x: 11, y: 4, w: 51, h: 37 }), compact: { x: 1, y: 1, w: 38, h: 23 - lift }, at: 0, motion: 'panel', side, ...panel },
    cards: [
      { id: 'side', variant: 'plain', z: 4, place: f({ x: 0, y: 8, w: 17 }), compact: false, at: 1000, motion: side === 'right' ? 'slide-left' : 'slide-right', ...sideCard },
      { id: 'plan', variant: 'accent', z: 6, place: f({ x: 36, y: 33, w: 27 }), compact: up({ x: 14.5, y: 25.5, w: 25.5 }), at: 4600, motion: 'rise', ...planCard },
    ],
    human: {
      ...visual,
      place: round ? f({ x: -1.5, y: 28.4, w: 21.5 }) : f({ x: -1.5, y: 24.2, w: 21.5 }),
      compact: up(round ? { x: 0, y: 25.1, w: 16 } : { x: 0, y: 22, w: 16 }),
      // A solid round photo is the largest paint in the hero: it arrives with the panel so it does not
      // become a late LCP. A cutout (transparent, irregular) follows the first panel blocks.
      at: round ? 300 : 2600, motion: 'none', z: 5,
    },
    connectors: [side === 'right'
      ? { place: { x: 0.5, y: 19, w: 4, h: 15 }, compact: false, box: [40, 150], d: 'M38 1 C 0 1, 0 149, 34 149', at: 3400 }
      : { place: { x: 59.5, y: 19, w: 4, h: 15 }, compact: false, box: [40, 150], d: 'M2 1 C 40 1, 40 149, 6 149', at: 3400 }],
    badges: [{ place: f({ x: 60.6, y: 31.4, w: 3.2, h: 3.2 }), compact: up({ x: 36.4, y: 24.2, w: 2.8, h: 2.8 }), icon: 'check', at: 5900 }],
  };
};
const bar = (done = true, fill = done ? 1 : 0.6) => ({ type: 'bar', done, fill });
const rows = (list, start = 2500) => list.map(([icon, label, done = true], index) => ({
  icon, label, indicator: bar(done), indicatorAt: start + index * 250, ...(index === 3 ? { compact: false } : {}),
}));
const events = (list) => list.map(([icon, label, tag, state = 'done'], index) => ({ icon, label, tag, state, ...(index === 3 ? { compact: false } : {}) }));
const skeleton = (area, title, icon, lines, at) => ({ type: 'skeleton', area, title, icon, lines, at, motion: 'fade', compact: false });
const steps = (list) => ({ type: 'steps', at: 900, motion: 'fade', steps: list.map(([icon, label, state = 'done']) => ({ icon, label, state })) });
const items = (labels) => labels.map((label, index) => (typeof label === 'string' ? { label } : label));

Object.assign(artworks, {
  'update-personal-information-in-credit-bureaus': compose({
    id: 'update-personal-information-in-credit-bureaus', name: 'Profile Details Check', side: 'left',
    description: 'Illustration: a sample review of the personal information on a credit file, the three credit bureaus to update and the steps of an update request, beside a professional reviewing the details.',
    visual: cutout('update-personal-information-in-credit-bureaus'),
    panel: {
      layout: 'overview', title: 'Personal Information', tag: 'Sample review', rail: ['user', 'home', 'report', 'calendar'], railActive: 0,
      blocks: [
        { type: 'factors', area: 'factors', title: 'Details on File', icon: 'user', at: 900, motion: 'fade',
          rows: rows([['user', 'Full Name'], ['home', 'Current Address'], ['mail', 'Contact Details'], ['pin', 'Previous Addresses', false]]) },
        skeleton('history', 'Employment', 'building', [78, 58], 1500),
        skeleton('summary', 'Report Header', 'report', [86, 64, 72], 1700),
      ],
    },
    sideCard: { icon: 'report', title: 'Bureaus to Update', items: items(['Equifax', 'Experian', { label: 'TransUnion', state: 'open' }]) },
    planCard: { icon: 'plan', title: 'Your Update Request', items: items(['Verify your details', 'Prepare the request', { label: 'Send to each bureau', state: 'next' }]) },
  }),
  'add-existing-credit-cards-to-credit-history': compose({
    id: 'add-existing-credit-cards-to-credit-history', name: 'Cards in Your History', side: 'right',
    description: 'Illustration: a sample credit history with existing cards and their reporting being reviewed, and the next steps, beside a photo of a credit card on paperwork.',
    visual: roundPhoto('add-existing-credit-cards-to-credit-history'),
    panel: {
      layout: 'overview', title: 'Credit History', tag: 'Sample review', rail: ['card', 'history', 'report', 'calendar'], railActive: 0,
      blocks: [
        { type: 'factors', area: 'factors', title: 'Your Cards', icon: 'card', at: 900, motion: 'fade',
          rows: rows([['card', 'Card on File'], ['accounts', 'Account Details'], ['history', 'Payment Record'], ['search', 'Reporting Status', false]]) },
        { type: 'history', area: 'history', title: 'Monthly Activity', pattern: 'xxxxxxxxxxxo', dotsAt: 2600, at: 1500, motion: 'fade', compact: false },
        skeleton('summary', 'Account Summary', 'accounts', [86, 64, 74], 1700),
      ],
    },
    sideCard: { icon: 'card', title: 'Cards to Review', items: items(['Card details', 'Account owner', { label: 'Reporting', state: 'open' }]) },
    planCard: { icon: 'plan', title: 'Next Steps', items: items(['Confirm your cards', 'Check how they report', { label: 'Follow up on your file', state: 'next' }]) },
  }),
  'debts-negotiation': compose({
    id: 'debts-negotiation', name: 'Negotiation Roadmap', side: 'left',
    description: 'Illustration: a sample debt overview with the steps of a negotiation, the accounts to discuss and how we talk to creditors, beside a photo of a handshake over documents.',
    visual: roundPhoto('debts-negotiation'),
    panel: {
      layout: 'strategy', title: 'Debt Overview', tag: 'Sample plan', rail: ['accounts', 'chat', 'route', 'calendar'], railActive: 1,
      blocks: [
        steps([['report', 'Review'], ['chat', 'Contact'], ['insight', 'Discuss'], ['route', 'Options', 'current']]),
        { type: 'skeleton', title: 'Accounts', icon: 'accounts', lines: [88, 64, 76], at: 1500, motion: 'fade', compact: false },
        { type: 'skeleton', title: 'Creditor Notes', icon: 'chat', lines: [70, 92, 54], at: 1700, motion: 'fade' },
      ],
    },
    sideCard: { icon: 'accounts', title: 'Accounts to Discuss', items: items(['Credit cards', 'Medical bills', { label: 'Personal loans', state: 'open' }]) },
    planCard: { icon: 'chat', title: 'We Talk to Creditors', items: items(['Explain your situation', 'Review payment options', { label: 'Choose your path', state: 'next' }]) },
  }),
  'negotiation-of-collection-accounts-in-court': compose({
    id: 'negotiation-of-collection-accounts-in-court', name: 'Case Coordination', side: 'right',
    description: 'Illustration: a sample collection account under review with its documents and the steps we take with the collector, beside a photo of hands reviewing paperwork.',
    visual: roundPhoto('negotiation-of-collection-accounts-in-court'),
    panel: {
      layout: 'overview', title: 'Collection Account', tag: 'Sample case', rail: ['folder', 'report', 'chat', 'calendar'], railActive: 0,
      blocks: [
        { type: 'factors', area: 'factors', title: 'Case Review', icon: 'folder', at: 900, motion: 'fade',
          rows: rows([['accounts', 'Account Details'], ['report', 'Documents'], ['folder', 'Court Notices'], ['route', 'Next Steps', false]]) },
        skeleton('history', 'Collector Info', 'building', [80, 56], 1500),
        skeleton('summary', 'Case Notes', 'chat', [86, 64, 72], 1700),
      ],
    },
    sideCard: { icon: 'folder', title: 'Documents Ready', items: items(['Statements', 'Notices', { label: 'Your notes', state: 'open' }]) },
    planCard: { icon: 'chat', title: 'We Handle the Conversation', items: items(['Review the case', 'Contact the collector', { label: 'Keep you informed', state: 'next' }]) },
  }),
  'corporate-credit-counseling': compose({
    id: 'corporate-credit-counseling', name: 'Business Credit Strategy', side: 'right',
    description: 'Illustration: a sample business credit strategy from review to plan, with the business profile and the steps of the plan, beside a professional explaining it.',
    visual: cutout('corporate-credit-counseling'),
    panel: {
      layout: 'strategy', title: 'Business Credit Strategy', tag: 'Sample plan', rail: ['building', 'route', 'chat', 'calendar'], railActive: 1,
      blocks: [
        steps([['report', 'Review'], ['search', 'Identify'], ['insight', 'Understand'], ['route', 'Plan', 'current']]),
        { type: 'skeleton', title: 'Vendor Terms', icon: 'building', lines: [88, 64, 76], at: 1500, motion: 'fade', compact: false },
        { type: 'skeleton', title: 'Advisor Notes', icon: 'chat', lines: [70, 92, 54], at: 1700, motion: 'fade' },
      ],
    },
    sideCard: { icon: 'building', title: 'Business Profile', items: items(['Company details', 'Trade lines', { label: 'Vendor accounts', state: 'open' }]) },
    planCard: { icon: 'plan', title: 'Your Business Plan', items: items(['Review your profile', 'Discuss creditor terms', { label: 'Set your strategy', state: 'next' }]) },
  }),
  'credit-monitoring-report': compose({
    id: 'credit-monitoring-report', name: 'Monitoring Timeline', side: 'left',
    description: 'Illustration: a sample feed of credit activity being watched, what we watch for and how we keep you informed, beside a photo of a phone on a desk.',
    visual: roundPhoto('credit-monitoring-report'),
    panel: {
      layout: 'overview', title: 'Credit Activity', tag: 'Sample', rail: ['history', 'bell', 'report', 'calendar'], railActive: 0,
      blocks: [
        { type: 'events', area: 'factors', title: 'Recent Activity', icon: 'history', at: 900, motion: 'fade',
          events: events([['search', 'New Inquiry', 'To review', 'new'], ['home', 'Address Update', 'Seen'], ['accounts', 'Account Update', 'Seen'], ['report', 'Monthly Report', 'Ready']]) },
        { type: 'history', area: 'history', title: 'Monthly Check-ins', pattern: 'xxxxxxxxxxxo', dotsAt: 2600, at: 1500, motion: 'fade', compact: false },
        skeleton('summary', 'Report Summary', 'report', [86, 64, 74], 1700),
      ],
    },
    sideCard: { icon: 'search', title: 'Watching For', items: items(['New inquiries', 'New accounts', { label: 'Address changes', state: 'open' }]) },
    planCard: { icon: 'bell', title: 'We Keep You Informed', items: items(['A change is noticed', 'We let you know', { label: 'Review it together', state: 'next' }]) },
  }),
  'fraud-alert-system': compose({
    id: 'fraud-alert-system', name: 'Alert & Respond', side: 'right',
    description: 'Illustration: a sample security alert feed with one unusual inquiry flagged and the steps after an alert, beside a person checking the information.',
    visual: cutout('fraud-alert-system'),
    panel: {
      layout: 'overview', title: 'Security Alerts', tag: 'Sample', rail: ['shield', 'bell', 'user', 'calendar'], railActive: 1,
      blocks: [
        { type: 'events', area: 'factors', title: 'Activity Watch', icon: 'shield', at: 900, motion: 'fade',
          events: events([['search', 'Unusual Inquiry', 'New', 'new'], ['user', 'Personal Info', 'Checked'], ['accounts', 'Accounts', 'Checked'], ['mail', 'Contact Changes', 'Checked']]) },
        skeleton('history', 'Alert Settings', 'bell', [80, 56], 1500),
        skeleton('summary', 'Report Summary', 'report', [86, 64, 72], 1700),
      ],
    },
    sideCard: { icon: 'bell', title: 'Unusual Inquiry', note: 'Is this yours? We help you check it.' },
    planCard: { icon: 'shield', title: 'You Are Notified', items: items(['Alert received', 'Verify the activity', { label: 'Protect your information', state: 'next' }]) },
  }),
  'establishing-credit-for-foreign-investors': compose({
    id: 'establishing-credit-for-foreign-investors', name: 'Build Credit in the U.S.', side: 'left',
    description: 'Illustration: a sample path to start a U.S. credit history, the documents to gather and the first steps, beside a photo of a credit card agreement.',
    visual: roundPhoto('establishing-credit-for-foreign-investors'),
    panel: {
      layout: 'strategy', title: 'Your U.S. Credit Path', tag: 'Sample plan', rail: ['globe', 'route', 'report', 'calendar'], railActive: 1,
      blocks: [
        steps([['folder', 'Documents'], ['user', 'Identity'], ['card', 'Accounts', 'current'], ['history', 'History', 'next']]),
        { type: 'skeleton', title: "Documents You'll Need", icon: 'report', lines: [88, 64, 76], at: 1500, motion: 'fade', compact: false },
        { type: 'skeleton', title: 'Advisor Notes', icon: 'chat', lines: [70, 92, 54], at: 1700, motion: 'fade' },
      ],
    },
    sideCard: { icon: 'globe', title: 'Getting Started', items: items(['Passport & visa', 'U.S. address', { label: 'ITIN or SSN', state: 'open' }]) },
    planCard: { icon: 'route', title: 'Build Your Foundation', items: items(['Gather your documents', 'Explore first accounts', { label: 'Use credit responsibly', state: 'next' }]) },
  }),
});

// Concepts kept for the creative review (preview page only; not published).
export const concepts = {
  A: artworks['credit-repair'],
  B: {
    id: 'concept-b',
    concept: 'B',
    name: 'Personalized Credit Strategy',
    description: 'Illustration: a guidance sequence from review to a personalized plan.',
    ambient: [
      { type: 'glow', tone: 'cyan', place: { x: 14, y: -2, w: 50, h: 44 }, compact: { x: 2, y: 0, w: 36, h: 32 } },
      { type: 'glow', tone: 'green', place: { x: 30, y: 26, w: 34, h: 28 }, compact: false },
      { type: 'ring', id: 'b', place: { x: 40, y: 22, w: 26, h: 26 }, compact: false },
    ],
    panel: {
      place: { x: 2, y: 5, w: 50, h: 34 }, compact: { x: 2, y: 1, w: 36, h: 26 }, motion: 'panel',
      layout: 'strategy', title: 'Your Credit Strategy', tag: 'Sample plan', rail: ['route', 'report', 'chat', 'calendar'], railActive: 0,
      blocks: [
        { type: 'steps', steps: [
          { icon: 'report', label: 'Review', state: 'done' }, { icon: 'search', label: 'Identify', state: 'done' },
          { icon: 'insight', label: 'Understand', state: 'done' }, { icon: 'route', label: 'Plan', state: 'current' }] },
        { type: 'skeleton', title: 'Focus areas', icon: 'factors', lines: [88, 64, 76], compact: false },
        { type: 'skeleton', title: 'Advisor notes', icon: 'chat', lines: [70, 92, 54] },
      ],
    },
    cards: [
      { id: 'next', variant: 'accent', icon: 'calendar', title: 'Next step: your consultation', place: { x: 6, y: 38, w: 30 }, compact: { x: 2, y: 30, w: 30 }, z: 6,
        note: '15, 30 or 60 minutes, in person or remote' },
    ],
    human: { ...person, place: { x: 41, y: 24, w: 22 }, compact: false, z: 5 },
  },
  C: {
    id: 'concept-c',
    concept: 'C',
    name: 'Credit Report Intelligence',
    description: 'Illustration: a sample credit report being read line by line, with items marked for review.',
    ambient: [
      { type: 'glow', tone: 'cyan', place: { x: 8, y: -4, w: 56, h: 50 }, compact: { x: 2, y: 0, w: 36, h: 32 } },
      { type: 'dots', place: { x: 2, y: 4, w: 10, h: 8 }, compact: false },
      { type: 'ring', id: 'c', place: { x: 6, y: 8, w: 36, h: 36 }, compact: false },
    ],
    panel: {
      place: { x: 12, y: 2, w: 40, h: 44 }, compact: { x: 4, y: 1, w: 32, h: 30 }, motion: 'panel',
      title: 'Credit Report', tag: 'Sample', rail: ['report', 'search', 'shield'], railActive: 1,
      blocks: [
        { type: 'skeleton', title: 'Personal information', icon: 'user', lines: [80, 56] },
        { type: 'skeleton', title: 'Accounts', icon: 'accounts', lines: [92, 74, 86, 60] },
        { type: 'skeleton', title: 'Inquiries', icon: 'search', lines: [66, 48], compact: false },
      ],
    },
    cards: [
      { id: 'flag', variant: 'plain', icon: 'search', title: 'Items to verify', place: { x: 42, y: 10, w: 21 }, compact: { x: 16, y: 18, w: 22 }, z: 6,
        items: [{ label: 'Duplicate account?', state: 'open' }, { label: 'Outdated address', state: 'open' }, { label: 'Name spelling' }] },
      { id: 'scan', variant: 'accent', icon: 'shield', title: 'Explained line by line', place: { x: 40, y: 34, w: 22 }, compact: false, z: 6 },
    ],
    human: { ...person, place: { x: 0, y: 28, w: 19 }, compact: { x: -1, y: 26, w: 15 }, z: 5 },
  },
};
