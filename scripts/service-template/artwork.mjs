// MASTER SERVICE TEMPLATE — section artwork.
// A2 (situation / scope) reuses the hero's layered engine (scripts/service-artwork.mjs) with its own
// composition and a short, finite sequence (no loop, no pause control needed: under 5 s, WCAG 2.2.2).
// A3 (process micro-videos) lives in scenes.mjs.
// Content rules as in the hero: sample labels only, no scores, amounts, outcomes or personal data.
import { serviceHeroArtwork } from '../service-artwork.mjs';

const esc = (value) => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ---------- A2: per-service configs (keyed by slug) ----------
export const sectionArtworks = {
  'credit-repair': {
    id: 'credit-repair-review',
    name: 'Report Review',
    description: 'Illustration: a sample credit report being reviewed section by section, with two questions marked for review and the questions to explore in a consultation.',
    ratio: '64 / 44',
    compactRatio: '40 / 32',
    ambient: [
      { type: 'glow', tone: 'cyan', place: { x: 18, y: -4, w: 46, h: 40 }, compact: { x: 2, y: -4, w: 38, h: 30 }, at: 0, motion: 'fade-slow' },
      { type: 'glow', tone: 'green', place: { x: -6, y: 20, w: 32, h: 28 }, compact: false, at: 200, motion: 'fade-slow' },
      { type: 'ring', id: 'a2', place: { x: 34, y: 4, w: 30, h: 30 }, compact: false, at: 1800, motion: 'fade-ring' },
      { type: 'dots', place: { x: 1, y: 1, w: 9, h: 4 }, compact: false, at: 2000, motion: 'fade' },
    ],
    panel: {
      place: { x: 1, y: 2, w: 41, h: 34 },
      compact: { x: 1, y: 1, w: 38, h: 24 },
      at: 0,
      motion: 'panel',
      layout: 'overview',
      title: 'Credit Report Review',
      tag: 'Sample',
      rail: ['report', 'search', 'chat'],
      railActive: 1,
      blocks: [
        {
          type: 'events', area: 'factors', title: 'Report Sections', icon: 'report', at: 350, motion: 'fade',
          events: [
            { icon: 'user', label: 'Personal Information', tag: 'Reviewed' },
            { icon: 'accounts', label: 'Account Details', tag: 'To review', state: 'new' },
            { icon: 'calendar', label: 'Reported Dates', tag: 'Reviewed' },
            { icon: 'search', label: 'Inquiries', tag: 'To review', state: 'new', compact: false },
          ],
        },
        { type: 'skeleton', area: 'history', title: 'Payment Records', icon: 'history', lines: [82, 60], at: 900, motion: 'fade', compact: false },
        { type: 'skeleton', area: 'summary', title: 'Your Notes', icon: 'chat', lines: [88, 66, 74], at: 1000, motion: 'fade', compact: false },
      ],
    },
    cards: [
      {
        id: 'review', variant: 'accent', icon: 'search', title: 'Information to Review', z: 6,
        place: { x: 41, y: 9, w: 23 }, compact: { x: 13.5, y: 21.5, w: 26 }, at: 1300, motion: 'slide-left',
        items: [{ label: 'Duplicate entry?', state: 'open' }, { label: 'Unfamiliar detail?', state: 'open' }],
      },
      {
        id: 'questions', variant: 'plain', icon: 'chat', title: 'Questions to Explore', z: 6,
        place: { x: 38, y: 27.5, w: 24 }, compact: false, at: 1700, motion: 'rise',
        items: [{ label: 'What does it mean?', state: 'next' }, { label: 'What can I do next?', state: 'next' }],
      },
    ],
    connectors: [
      { place: { x: 58.5, y: 17.5, w: 4, h: 11 }, compact: false, box: [40, 110], d: 'M2 1 C 40 1, 40 109, 6 109', at: 1500 },
    ],
    badges: [],
  },
};

export const sectionArtwork = (slug) => {
  const config = sectionArtworks[slug];
  if (!config) return '';
  return `<div class="st-canvas">
<span aria-hidden="true" class="st-canvas-wing"></span>
${serviceHeroArtwork(config, { controls: false, eager: false, loop: false, stageRole: true })}
</div>`;
};

export { esc };
