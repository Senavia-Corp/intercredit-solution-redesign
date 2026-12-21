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

// Batch 1 shares the pilot's composition (panel + two cards + connector); only the story changes.
const a2 = ({ id, name, description, title, rail, events, history, notes, review, questions }) => ({
  id, name, description,
  ratio: '64 / 44',
  compactRatio: '40 / 32',
  ambient: sectionArtworks['credit-repair'].ambient,
  panel: {
    place: { x: 1, y: 2, w: 41, h: 34 },
    compact: { x: 1, y: 1, w: 38, h: 24 },
    at: 0, motion: 'panel', layout: 'overview',
    title, tag: 'Sample', rail, railActive: 1,
    blocks: [
      { type: 'events', area: 'factors', title: events.title, icon: events.icon, at: 350, motion: 'fade', events: events.items },
      { type: 'skeleton', area: 'history', title: history.title, icon: history.icon, lines: [82, 60], at: 900, motion: 'fade', compact: false },
      { type: 'skeleton', area: 'summary', title: notes.title, icon: notes.icon, lines: [88, 66, 74], at: 1000, motion: 'fade', compact: false },
    ],
  },
  cards: [
    { id: 'review', variant: 'accent', icon: review.icon, title: review.title, z: 6,
      place: { x: 41, y: 9, w: 23 }, compact: { x: 13.5, y: 21.5, w: 26 }, at: 1300, motion: 'slide-left',
      items: review.items.map((label) => ({ label, state: 'open' })) },
    { id: 'questions', variant: 'plain', icon: questions.icon, title: questions.title, z: 6,
      place: { x: 38, y: 27.5, w: 24 }, compact: false, at: 1700, motion: 'rise',
      items: questions.items.map((label) => ({ label, state: 'next' })) },
  ],
  connectors: sectionArtworks['credit-repair'].connectors,
  badges: [],
});

Object.assign(sectionArtworks, {
  'negotiation-of-collection-accounts-in-court': a2({
    id: 'collection-case-review', name: 'Collection Case Review',
    description: 'Illustration: a sample review of a collection account connected to a court notice, with the deadline marked and the question of when an attorney is needed.',
    title: 'Collection Case Review', rail: ['folder', 'calendar', 'user'],
    events: { title: 'What You Received', icon: 'folder', items: [
      { icon: 'folder', label: 'Collection Account', tag: 'To review', state: 'new' },
      { icon: 'report', label: 'Court Notice', tag: 'Deadline', state: 'new' },
      { icon: 'building', label: 'Collection Agency', tag: 'Noted' },
      { icon: 'calendar', label: 'Key Dates', tag: 'Noted', compact: false },
    ] },
    history: { title: 'Account History', icon: 'history' }, notes: { title: 'Your Notes', icon: 'chat' },
    review: { title: 'Act Promptly', icon: 'calendar', items: ['What is the deadline?', 'Who sent the notice?'] },
    questions: { title: 'Roles', icon: 'user', items: ['Attorney for legal advice', 'Not legal representation'] },
  }),
  'add-existing-credit-cards-to-credit-history': a2({
    id: 'existing-cards-review', name: 'Existing Cards Review',
    description: 'Illustration: a sample review of the cards a person already holds, where one card is missing from a report and is marked to follow up with the issuer.',
    title: 'Your Existing Cards', rail: ['card', 'report', 'user'],
    events: { title: 'Cards You Hold', icon: 'card', items: [
      { icon: 'card', label: 'Card A', tag: 'Reported' },
      { icon: 'card', label: 'Card B', tag: 'Not reported', state: 'new' },
      { icon: 'user', label: 'Authorized User', tag: 'To review', state: 'new' },
      { icon: 'report', label: 'Bureau Reports', tag: 'Reviewed', compact: false },
    ] },
    history: { title: 'Payment History', icon: 'history' }, notes: { title: 'Your Notes', icon: 'chat' },
    review: { title: 'Ask the Issuer', icon: 'card', items: ['Does it report?', 'To which bureaus?'] },
    questions: { title: 'Good to Know', icon: 'shield', items: ['Cards you hold only', 'No tradeline sales'] },
  }),
});

Object.assign(sectionArtworks, {
  'debts-negotiation': a2({
    id: 'debts-account-review', name: 'Outstanding Accounts Review',
    description: 'Illustration: a sample list of outstanding accounts where two are marked to discuss, next to the terms to understand before any arrangement.',
    title: 'Outstanding Accounts', rail: ['accounts', 'chat', 'route'],
    events: { title: 'Accounts to Discuss', icon: 'accounts', items: [
      { icon: 'card', label: 'Credit Card', tag: 'To discuss', state: 'new' },
      { icon: 'folder', label: 'Collection Account', tag: 'To discuss', state: 'new' },
      { icon: 'accounts', label: 'Personal Loan', tag: 'Current' },
      { icon: 'calendar', label: 'Payment Dates', tag: 'Reviewed', compact: false },
    ] },
    history: { title: 'Account Timeline', icon: 'history' }, notes: { title: 'Your Notes', icon: 'chat' },
    review: { title: 'Terms to Understand', icon: 'route', items: ['What is proposed?', 'What are the trade-offs?'] },
    questions: { title: 'Before Deciding', icon: 'chat', items: ['Effect on credit?', 'Creditor must agree'] },
  }),
  'corporate-credit-counseling': a2({
    id: 'business-credit-profile', name: 'Business Credit Profile',
    description: 'Illustration: a sample business credit profile where reported vendor accounts are reviewed and two items are marked to discuss.',
    title: 'Business Credit Profile', rail: ['building', 'report', 'plan'],
    events: { title: 'Reported Information', icon: 'building', items: [
      { icon: 'building', label: 'Company Details', tag: 'Reviewed' },
      { icon: 'folder', label: 'Vendor Accounts', tag: 'To review', state: 'new' },
      { icon: 'card', label: 'Business Card', tag: 'To review', state: 'new' },
      { icon: 'calendar', label: 'Payment History', tag: 'Reviewed', compact: false },
    ] },
    history: { title: 'Payment Trend', icon: 'factors' }, notes: { title: 'Your Notes', icon: 'chat' },
    review: { title: 'Items to Discuss', icon: 'building', items: ['Vendor terms?', 'Who reports this?'] },
    questions: { title: 'Scope First', icon: 'plan', items: ['Business, not personal', 'Next steps agreed'] },
  }),
  'establishing-credit-for-foreign-investors': a2({
    id: 'us-credit-starting-plan', name: 'U.S. Credit Starting Plan',
    description: 'Illustration: a sample starting plan for U.S. credit where the credit system overview is done and the documentation questions come next.',
    title: 'U.S. Credit Starting Plan', rail: ['globe', 'folder', 'card'],
    events: { title: 'Starting Points', icon: 'globe', items: [
      { icon: 'globe', label: 'Credit System Basics', tag: 'Reviewed' },
      { icon: 'folder', label: 'Documentation', tag: 'To review', state: 'new' },
      { icon: 'card', label: 'First Credit Steps', tag: 'To discuss', state: 'new' },
      { icon: 'calendar', label: 'Your Timeline', tag: 'Reviewed', compact: false },
    ] },
    history: { title: 'Credit History', icon: 'history' }, notes: { title: 'Your Notes', icon: 'chat' },
    review: { title: 'Questions to Ask', icon: 'folder', items: ['What may be requested?', 'Who decides approval?'] },
    questions: { title: 'Good to Know', icon: 'shield', items: ['Not legal advice', 'Secure channel only'] },
  }),
});

Object.assign(sectionArtworks, {
  'credit-monitoring-report': a2({
    id: 'credit-monitoring-activity', name: 'Report Activity',
    description: 'Illustration: a sample credit report activity view where one new inquiry is marked for review among updates already reviewed, with the questions to ask about it.',
    title: 'Credit Report Activity', rail: ['report', 'bell', 'chat'],
    events: { title: 'Recent Updates', icon: 'history', items: [
      { icon: 'search', label: 'New Inquiry', tag: 'To review', state: 'new' },
      { icon: 'home', label: 'Address Update', tag: 'Reviewed' },
      { icon: 'accounts', label: 'Account Status', tag: 'Reviewed' },
      { icon: 'calendar', label: 'Reported Dates', tag: 'Reviewed', compact: false },
    ] },
    history: { title: 'Activity Timeline', icon: 'history' }, notes: { title: 'Your Notes', icon: 'chat' },
    review: { title: 'Change Noticed', icon: 'bell', items: ['Is this inquiry mine?', 'When was it reported?'] },
    questions: { title: 'Questions to Ask', icon: 'chat', items: ['What does it mean?', 'Who do I contact?'] },
  }),
  'update-personal-information-in-credit-bureaus': a2({
    id: 'update-personal-review', name: 'Personal Details Review',
    description: 'Illustration: a sample personal information section of a credit report where two details are marked to update, and the verification a bureau may ask for.',
    title: 'Personal Information', rail: ['user', 'home', 'mail'],
    events: { title: 'Reported Details', icon: 'user', items: [
      { icon: 'user', label: 'Name', tag: 'Reviewed' },
      { icon: 'home', label: 'Current Address', tag: 'To update', state: 'new' },
      { icon: 'pin', label: 'Previous Addresses', tag: 'To review', state: 'new' },
      { icon: 'building', label: 'Employer', tag: 'Reviewed', compact: false },
    ] },
    history: { title: 'Bureau Comparison', icon: 'report' }, notes: { title: 'Your Notes', icon: 'chat' },
    review: { title: 'Details to Update', icon: 'user', items: ['Current address?', 'Name spelling?'] },
    questions: { title: 'Verification', icon: 'shield', items: ['Proof may be requested', 'Through the bureau'] },
  }),
  'fraud-alert-system': a2({
    id: 'fraud-activity-review', name: 'Unfamiliar Activity Review',
    description: 'Illustration: a sample credit activity view where an unknown inquiry and an unknown account are marked to verify, next to the protective options to discuss.',
    title: 'Credit Activity Review', rail: ['shield', 'bell', 'chat'],
    events: { title: 'Recent Activity', icon: 'bell', items: [
      { icon: 'search', label: 'Unrecognized Inquiry', tag: 'To verify', state: 'new' },
      { icon: 'accounts', label: 'New Account', tag: 'To verify', state: 'new' },
      { icon: 'home', label: 'Address on File', tag: 'Reviewed' },
      { icon: 'user', label: 'Contact Details', tag: 'Reviewed', compact: false },
    ] },
    history: { title: 'Inquiry History', icon: 'history' }, notes: { title: 'Your Notes', icon: 'chat' },
    review: { title: 'Possible Fraud?', icon: 'shield', items: ['Unknown inquiry?', 'Unknown account?'] },
    questions: { title: 'Options to Discuss', icon: 'chat', items: ['Fraud alert', 'Credit freeze'] },
  }),
});

export const sectionArtwork = (slug) => {
  const config = sectionArtworks[slug];
  if (!config) return '';
  return `<div class="st-canvas">
<span aria-hidden="true" class="st-canvas-wing"></span>
${serviceHeroArtwork(config, { controls: false, eager: false, loop: false, stageRole: true, pace: 'base' })}
</div>`;
};

export { esc };
