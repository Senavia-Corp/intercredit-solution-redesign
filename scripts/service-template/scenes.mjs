// MASTER SERVICE TEMPLATE — process micro-videos (A3 v2). See docs/service-experience/process-microvideos.md.
//
// Each step of "How we work" is a short scene built from shared components and played once, the
// first time it is seen. A scene is data: a list of components with a position (em on a 24 × 15
// canvas) and a start time `at` (ms). The base styles are the final frame, so without JavaScript or
// with reduced motion the scene simply shows its end state. Every scene ends before 4.5 s
// (offset by step included), so no pause control is needed (WCAG 2.2.2).
// Content rules as in the hero: sample labels only; no scores, amounts, outcomes or personal data.
import { decorativeIcon as ico } from '../service-artwork.mjs';

const esc = (value) => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const em = (value) => `${value}em`;
const box = ({ x, y, w, h }) => [x != null && `left:${em(x)}`, y != null && `top:${em(y)}`, w != null && `width:${em(w)}`, h != null && `height:${em(h)}`].filter(Boolean).join(';');
const at = (ms) => `--d:${ms}ms`;
const skel = (width, cls = '') => `<span class="st-skel ${cls}" style="--w:${width}%"></span>`;

// ---------- Components ----------
const C = {
  // A document with rows; rows can be marked as reviewed (check) or flagged (highlight + tag).
  doc: ({ x, y, w, title, icon = 'report', rows = [], at: t = 0 }) => `<div class="sc-doc" data-st="rise" style="${box({ x, y, w })};${at(t)}">
<p class="sc-title">${ico(icon)}<span>${esc(title)}</span></p>
<ul class="sc-rows">${rows.map((row) => `<li class="sc-row${row.state === 'flag' ? ' is-flag' : ''}"${row.state === 'flag' ? ` data-st="flag" style="${at(row.at)}"` : ''}>
<span class="sc-row-ico">${ico(row.icon || 'dot')}</span>${skel(row.w || 60)}
${row.state === 'ok' ? `<span class="sc-ok" data-st="pop" style="${at(row.at)}">${ico('check')}</span>` : ''}
${row.state === 'flag' ? `<span class="sc-tag" data-st="pop" style="${at(row.at + 120)}">${esc(row.tag || 'To review')}</span>` : ''}
</li>`).join('')}</ul>
</div>`,

  // A magnifier that travels down a list of stops (em offsets), then rests on the last one.
  lens: ({ stops, at: t = 0, duration = 2000 }) => {
    const last = stops[stops.length - 1];
    const vars = stops.map(([sx, sy], index) => `--s${index}x:${em(+(sx - last[0]).toFixed(2))};--s${index}y:${em(+(sy - last[1]).toFixed(2))}`).join(';');
    return `<span class="sc-lens sc-path-${stops.length}" data-st="path" style="left:${em(last[0])};top:${em(last[1])};${vars};--dur:${duration}ms;${at(t)}">${ico('search')}</span>`;
  },

  // A floating card with a title and short items (open questions, notes).
  note: ({ x, y, w, title, icon = 'chat', items = [], at: t = 0, from = 'right', accent = false }) => `<div class="sc-note${accent ? ' is-accent' : ''}" data-st="${from === 'right' ? 'slide-l' : 'rise'}" style="${box({ x, y, w })};${at(t)}">
<p class="sc-title">${ico(icon)}<span>${esc(title)}</span></p>
<ul>${items.map((item, index) => `<li data-st="rise" style="${at(t + 260 + index * 180)}"><span class="sc-bullet"></span>${esc(item)}</li>`).join('')}</ul>
</div>`,

  // A small pill with an icon.
  chip: ({ x, y, label, icon = 'check', at: t = 0, tone = 'light' }) => `<span class="sc-chip-at" style="${box({ x, y })}"><span class="sc-chip sc-chip-${tone}" data-st="pop" style="${at(t)}">${ico(icon)}<span>${esc(label)}</span></span></span>`,

  // The decision hub with branches drawn towards the options.
  hub: ({ x, y, icon = 'route', at: t = 0, branches = [] }) => `<span class="sc-hub" data-st="pop" style="${box({ x, y })};${at(t)}">${ico(icon)}</span>
<svg class="sc-branches" viewBox="0 0 100 100" preserveAspectRatio="none" focusable="false" aria-hidden="true">${branches.map((d, index) => `<path data-st="draw" pathLength="1" style="${at(t + 250 + index * 120)}" d="${d}"/>`).join('')}</svg>`,

  // Option cards; one is chosen together with the client later in the scene.
  options: ({ x, y, w, items, selected, selectAt, at: t = 0 }) => `<ul class="sc-options" style="${box({ x, y, w })}">${items.map((item, index) => `<li class="sc-option${index === selected ? ' is-selected' : ' is-dim'}" data-st="rise" style="${at(t + index * 140)}">
<span class="sc-option-state" data-st="${index === selected ? 'select' : 'dim'}" style="${at(selectAt)}"></span>
<span class="sc-option-ico">${ico(item.icon || 'dot')}</span><span class="sc-option-text"><span class="sc-option-label">${esc(item.label)}</span>${skel(item.w || 64)}</span>
${index === selected ? `<span class="sc-option-check" data-st="pop" style="${at(selectAt + 120)}">${ico('check')}</span>` : ''}
</li>`).join('')}</ul>`,

  // A pointer that moves in and clicks; it rests where it clicked.
  cursor: ({ x, y, fromX = 22, fromY = 16, at: t = 0, duration = 700 }) => `<span class="sc-cursor" data-st="cursor" style="${box({ x, y })};--fx:${em(fromX - x)};--fy:${em(fromY - y)};--dur:${duration}ms;${at(t)}"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 3l14 8-6.2 1.6L10 19z"/></svg><span class="sc-click" data-st="click" style="${at(t + duration)}"></span></span>`,

  // A chat bubble; with `typing` it shows dots first, then the message lines.
  bubble: ({ x, y, w, side = 'left', typing = false, lines = [70, 48], icon = 'chat', at: t = 0 }) => `<div class="sc-bubble sc-bubble-${side}" data-st="${side === 'left' ? 'rise' : 'slide-l'}" style="${box({ x, y, w })};${at(t)}">
${side === 'left' ? `<span class="sc-bubble-ico">${ico(icon)}</span>` : ''}
<span class="sc-bubble-lines"${typing ? ` data-st="fade" style="${at(t + 900)}"` : ''}>${lines.map((width) => skel(width)).join('')}</span>
${typing ? `<span class="sc-typing" data-st="typing" style="${at(t + 150)}"><i></i><i></i><i></i></span>` : ''}
</div>`,

  // A plan card: items tick one after another and a progress bar fills to the current step.
  plan: ({ x, y, w, title = 'Your plan', icon = 'plan', items, progress, at: t = 0, tickAt, gap = 380 }) => `<div class="sc-plan" data-st="slide-l" style="${box({ x, y, w })};${at(t)}">
<p class="sc-title">${ico(icon)}<span>${esc(title)}</span></p>
<span class="sc-progress"><span data-st="fill" style="--p:${progress}%;${at(tickAt)};--dur:${gap * items.filter((item) => item.state === 'done').length + 300}ms"></span></span>
<ul>${items.map((item, index) => `<li><span class="sc-tick${item.state === 'next' ? ' is-next' : ''}"${item.state === 'done' ? ` data-st="pop" style="${at(tickAt + index * gap)}"` : ''}>${item.state === 'done' ? ico('check') : index + 1}</span>${skel(item.w || 62)}${item.state === 'next' ? `<span class="sc-next" data-st="pop" style="${at(tickAt + index * gap)}">Next</span>` : ''}</li>`).join('')}</ul>
</div>`,

  // Soft background light and a ring, shared by every scene.
  backdrop: ({ ring = { x: 15, y: -6, s: 14 } } = {}) => `<span class="sc-ring" data-st="fade" style="left:${em(ring.x)};top:${em(ring.y)};width:${em(ring.s)};height:${em(ring.s)};${at(0)}"></span>`,
};

const render = (parts) => parts.map(([type, props]) => C[type](props)).join('\n');

// ---------- Scenes per service (keyed by slug, then by step key) ----------
export const sceneConfigs = {
  'credit-repair': {
    review: {
      label: 'A sample credit report is checked section by section; two sections are marked for review and the questions to discuss are noted.',
      parts: [
        ['backdrop', { ring: { x: 14, y: -7, s: 15 } }],
        ['doc', { x: 1.6, y: 1.6, w: 13.2, title: 'Credit Report', at: 0, rows: [
          { icon: 'user', w: 58, state: 'ok', at: 900 },
          { icon: 'accounts', w: 66, state: 'flag', tag: 'Review', at: 1350 },
          { icon: 'calendar', w: 50, state: 'ok', at: 1800 },
          { icon: 'search', w: 62, state: 'flag', tag: 'Review', at: 2250 },
        ] }],
        ['lens', { stops: [[6.2, 3.4], [6.2, 5.9], [6.2, 8.4], [6.2, 10.9]], at: 600, duration: 1900 }],
        ['note', { x: 14.6, y: 7.4, w: 8.4, title: 'Questions', items: ['What does it mean?', 'What can I do?'], at: 2700 }],
        ['chip', { x: 15.2, y: 3.4, label: '2 items to review', icon: 'search', at: 3300, tone: 'accent' }],
      ],
    },
    strategy: {
      label: 'Three possible options branch out from your situation; one is chosen together, with fees and timing explained.',
      parts: [
        ['backdrop', { ring: { x: -5, y: 5, s: 13 } }],
        ['hub', { x: 1.6, y: 5.6, at: 0, branches: ['M10 51 C 50 51, 50 12, 100 12', 'M10 51 C 50 51, 50 44, 100 44', 'M10 51 C 50 51, 50 76, 100 76'] }],
        ['options', { x: 9.4, y: 1.4, w: 13.2, at: 700, selected: 1, selectAt: 2600, items: [
          { icon: 'report', label: 'Option A', w: 70 },
          { icon: 'route', label: 'Option B', w: 56 },
          { icon: 'insight', label: 'Option C', w: 64 },
        ] }],
        ['cursor', { x: 19.4, y: 8.2, fromX: 24, fromY: 15, at: 1800, duration: 800 }],
        ['chip', { x: 1.2, y: 12.2, label: 'Fees & timing explained', icon: 'check', at: 3200 }],
      ],
    },
    guidance: {
      label: 'A conversation turns into a written plan: steps are checked off, progress fills and the next check-in is set.',
      parts: [
        ['backdrop', { ring: { x: 13, y: 6, s: 15 } }],
        ['bubble', { x: 1.4, y: 1.4, w: 10.6, side: 'left', typing: true, lines: [78, 52], at: 0 }],
        ['bubble', { x: 4.6, y: 5.4, w: 7.6, side: 'right', lines: [70], at: 1400 }],
        ['plan', { x: 12.6, y: 1.6, w: 10, at: 1700, tickAt: 2300, gap: 420, progress: 66, items: [
          { state: 'done', w: 70 }, { state: 'done', w: 56 }, { state: 'next', w: 48 },
        ] }],
        ['chip', { x: 1.4, y: 11.4, label: 'Next check-in', icon: 'calendar', at: 3400, tone: 'accent' }],
      ],
    },
  },
};

export const hasScenes = (slug) => Boolean(sceneConfigs[slug]);

export const processScene = (slug, key, offset = 0) => {
  const scene = sceneConfigs[slug]?.[key];
  if (!scene) return '';
  return `<div class="st-scene sc-${key}" role="img" aria-label="${esc(scene.label)}" style="--o:${offset}ms">
${render(scene.parts)}
</div>`;
};
