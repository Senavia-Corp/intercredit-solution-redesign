// How It Works — high-fidelity prototype (planning phase, NOT the implementation).
//   docs/how-it-works/prototype/index.html  (self-contained: CSS, JS and images inlined; noindex)
// It reuses the real header, footer, CSS and the layered artwork system from the built site so the review looks like
// the site, but it lives in docs/ (never deployed), loads no analytics, no UserWay and no booking widget: the booking
// card is a static, disabled mock. Run after `npm run build`:
//   node docs/how-it-works/prototype/build-prototype.mjs
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { artworks, serviceHeroArtwork, decorativeIcon } from '../../../scripts/service-artwork.mjs';

const root = new URL('../../../', import.meta.url);
const here = new URL('./', import.meta.url);
const read = (path, enc = 'utf8') => readFileSync(new URL(path, root), enc);
const mime = { svg: 'image/svg+xml', webp: 'image/webp', jpg: 'image/jpeg', png: 'image/png' };
const dataUri = (url) => `data:${mime[url.pathname.split('.').pop()]};base64,${readFileSync(url).toString('base64')}`;
const inlineAssets = (html) => html
  .replace(/\/proto-assets\/([a-z0-9_.-]+)/g, (m, file) => dataUri(new URL(`assets/${file}`, here)))
  .replace(/\/assets\/([a-z0-9/_.-]+\.(?:svg|webp|jpg|png))(?:\?[^"')\s]*)?/g, (m, file) => {
    const url = new URL(`dist/assets/${file}`, root);
    return existsSync(url) ? dataUri(url) : m;
  });
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const ARROW = '<svg class="ic-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const ico = (name, cls = '') => (name === 'arrow' ? ARROW : decorativeIcon(name, cls));

// ---------- Shell from a real built page ----------
const page = read('dist/services/credit-repair/index.html');
const head = page.slice(0, page.indexOf('<body'));
const fontLinks = [...head.matchAll(/<link href="https:\/\/fonts\.googleapis\.com\/css2[^>]+>/g)].map((m) => m[0]).join('\n');
const bodyOpen = page.slice(page.indexOf('<body'), page.indexOf('<main id="main-content">'));
const footerEtc = page.slice(page.indexOf('</main>') + 7, page.indexOf('<script src="https://cdn.userway.org'))
  .replace('href="#book-consultation">Book Consultation', 'href="#book-consultation">Book Consultation');
// Header: How It Works becomes the current page (the planned navigation change).
const header = bodyOpen
  .replaceAll('href="/#personalized-strategy">How It Works', 'href="#top" aria-current="page">How It Works')
  .replace('nav-item-link site-nav-link" href="#top"', 'nav-item-link site-nav-link is-current" href="#top"')
  .replaceAll('nav-item-link site-nav-link is-current" href="/services/"', 'nav-item-link site-nav-link" href="/services/"')
  .replace(/ aria-current="page"( href="\/services\/")/g, '$1');

// ---------- Shared pieces (same markup as build-pages.mjs) ----------
const eyebrow = (text, dark = false) => `<span class="hiw-eyebrow${dark ? ' is-dark' : ''}"><span></span>${esc(text)}</span>`;
const primary = (label = 'Book a Consultation', href = '#book-consultation') => `<a class="brand-gradient-btn inline-flex items-center justify-center sm:whitespace-nowrap px-8 py-4 rounded-btn text-ink-950 font-bold text-sm tracking-wider uppercase shadow-md" href="${href}">${label}</a>`;
const callBtn = (dark = true) => `<a class="hiw-call${dark ? ' is-dark' : ''}" href="tel:+17862205838">${ico('chat')}<span>Call (786) 220-5838</span></a>`;
const googleBadge = (compact = false) => `<a class="google-badge${compact ? ' google-badge-compact' : ''}" href="/reviews/" aria-label="Rated 5.0 out of 5 on Google, 76 reviews"><img alt="" height="${compact ? 33 : 41}" src="/assets/google-reviews.svg" width="${compact ? 80 : 100}"/><span class="google-badge-text"><strong>5.0</strong><span>76 reviews</span></span></a>`;
const pending = (id) => `<span class="hiw-pending" title="Pending decision ${id} (see 21-DESIGN-APPROVAL-PACKAGE.md)">${id}</span>`;
const route = (cls = '') => `<svg class="hiw-route ${cls}" viewBox="0 0 10 100" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M5 0V100" pathLength="1"/></svg>`;

// ---------- 1 · Hero artwork: «Your Personalized Strategy» ----------
// Same artboard, layers and sequence as the service heroes (strategy layout, side left), with a new panel and the
// real founder instead of a stock person. Built from the debts-negotiation config so the tested geometry is kept.
const base = structuredClone(artworks['debts-negotiation']);
const heroArt = {
  ...base,
  id: 'how-it-works',
  name: 'Your Personalized Strategy',
  description: 'Illustration: a sample personalized strategy that brings together your goals, a review of your credit information, the options that may apply and your next step, beside a photo of Jessica Sotolongo, founder of InterCredit Solution.',
  panel: {
    ...base.panel,
    title: 'Your Personalized Strategy', tag: 'Illustrative', rail: ['user', 'report', 'route', 'calendar'], railActive: 2,
    blocks: [
      { ...base.panel.blocks[0], steps: [
        { icon: 'user', label: 'Your goals', state: 'done' },
        { icon: 'report', label: 'Review', state: 'done' },
        { icon: 'route', label: 'Options', state: 'done' },
        { icon: 'calendar', label: 'Next step', state: 'current' },
      ] },
      { ...base.panel.blocks[1], title: 'Your Goals', icon: 'insight', lines: [82, 60, 72] },
      { ...base.panel.blocks[2], title: 'Questions to Ask', icon: 'chat', lines: [68, 90, 52] },
    ],
  },
  cards: [
    { ...base.cards[0], icon: 'report', title: 'Credit Review', items: [{ label: 'Your reports' }, { label: 'Accounts' }, { label: 'Questions', state: 'open' }] },
    { ...base.cards[1], icon: 'calendar', title: 'Your Next Step', items: [{ label: 'Book a consultation' }, { label: 'Talk it through' }, { label: 'Know your options', state: 'next' }] },
  ],
  human: {
    src: '/proto-assets/how-it-works-jessica-640.webp', srcset: '/proto-assets/how-it-works-jessica-640.webp 640w',
    sizes: '(min-width: 1024px) 240px, 42vw', width: 640, height: 764,
    place: { x: -1.5, y: 24.2, w: 21.5 }, compact: { x: 0, y: 15.5, w: 16 }, at: 4000, motion: 'none', z: 5,
  },
};

const hero = `<section class="relative isolate overflow-hidden bg-ink-950 ic-hero py-12 text-white sm:py-16 lg:py-20" id="top">
<div class="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
<div class="grid grid-cols-1 lg:grid-cols-[minmax(0,45fr)_minmax(0,55fr)] gap-10 lg:gap-10 items-center">
<div class="flex flex-col items-start space-y-6">
<nav aria-label="Breadcrumb" class="text-xs text-white/60"><ol class="flex flex-wrap items-center gap-x-2"><li class="flex items-center gap-2"><a class="inline-block py-3.5 -my-3.5 hover:text-white transition-colors" href="/">Home</a></li><li class="flex items-center gap-2"><span aria-hidden="true">/</span><span aria-current="page" class="text-white/90">How It Works</span></li></ol></nav>
${eyebrow('How InterCredit works', true)}
<h1 class="hiw-h1">Know where you stand. <span class="hiw-h1-accent">Understand your next step.</span></h1>
<p class="max-w-xl text-lg leading-relaxed text-white/85">Our credit and debt consulting process starts with a conversation. We learn about your goals, review the information behind your situation, and explain the options that may apply — so you understand your possible next steps.</p>
<div class="hiw-hero-actions">${primary()}<a class="hiw-textlink is-dark" href="#process">See How It Works ${ico('arrow')}</a></div>
<div class="hiw-proof">${googleBadge()}<span class="hiw-univision"><img alt="Univision" src="/assets/logo-univision.svg" width="88" height="22"/><span>Featured on<br/>Despierta América</span></span></div>
<p class="hiw-meta">${ico('calendar')}<span><strong>First step:</strong> a 15, 30 or 60-minute consultation</span><span class="hiw-meta-sep">·</span><span>Online by Google Meet ${pending('D2')}</span><span class="hiw-meta-sep">·</span><span>Mon–Fri, 9 AM–5 PM ET</span></p>
</div>
<div class="min-w-0">${serviceHeroArtwork(heroArt)}</div>
</div>
</div>
${route('hiw-route-hero')}
</section>`;

// ---------- 2 · Starting point ----------
const goals = [
  ['01', 'Improve My Credit', 'Understand what may be affecting your credit profile and explore a personalized strategy for addressing eligible issues and building stronger habits.', 'credit-repair',
    [['Credit Repair & Consulting', 'credit-repair'], ['Update Personal Information in Credit Bureaus', 'update-personal-information-in-credit-bureaus'], ['Add Existing Credit Cards to Credit History', 'add-existing-credit-cards-to-credit-history']]],
  ['02', 'Resolve My Debt', 'Review debt and collection challenges, understand what may be negotiable, and discuss the options that fit your situation.', 'debts-negotiation',
    [['Debt Negotiation', 'debts-negotiation'], ['Negotiation of Collection Accounts in Court', 'negotiation-of-collection-accounts-in-court'], ['Corporate Credit Counseling', 'corporate-credit-counseling']]],
  ['03', 'Protect & Understand My Credit', 'Get more clarity around your credit report, monitoring, fraud concerns, and the information that can affect your financial profile.', 'credit-monitoring-report',
    [['Credit Monitoring & Report', 'credit-monitoring-report'], ['Fraud Alert Protection', 'fraud-alert-system']]],
  ['04', 'Build Credit in the U.S.', 'Navigate the U.S. credit system with guidance designed for international investors and people establishing a U.S. credit profile.', 'establishing-credit-for-foreign-investors',
    [['Establishing Credit for Foreign Investors', 'establishing-credit-for-foreign-investors']]],
];
const iconFile = (slug) => (slug === 'debts-negotiation' ? 'debts-negotiation' : slug);
const startingPoint = `<section class="hiw-section bg-porcelain-50" id="starting-point" aria-labelledby="sp-title">
<div class="hiw-wrap">
<div class="hiw-intro hiw-intro-row">
<div>${eyebrow('Find your starting point')}
<h2 class="hiw-h2" id="sp-title">Where would you like to start?</h2>
<p class="hiw-lead">You don't need to know the name of the service you need. Choose the goal closest to yours to see the related services — or skip ahead and book a consultation. Sorting that out is part of the conversation.</p></div>
<a class="hiw-textlink" href="#book-consultation">Not sure? That's what the consultation is for ${ico('arrow')}</a>
</div>
<ol class="hiw-goals">
${goals.map(([n, name, blurb, icon, list]) => `<li class="hiw-goal">
<details class="hiw-goal-d" open>
<summary class="hiw-goal-head"><span class="hiw-goal-n" aria-hidden="true">${n}</span><span class="hiw-goal-icon" aria-hidden="true"><span class="svc-icon" style="--icon:url('/assets/icons/${iconFile(icon)}.svg')"></span></span><h3 class="hiw-goal-title">${esc(name)}</h3><span class="hiw-goal-chev" aria-hidden="true">${ico('arrow')}</span></summary>
<div class="hiw-goal-body"><p>${esc(blurb)}</p>
<ul class="hiw-goal-links">${list.map(([label, slug]) => `<li><a href="/services/${slug}/">${esc(label)}${ico('arrow')}</a></li>`).join('')}</ul></div>
</details>
</li>`).join('\n')}
</ol>
</div>
</section>`;

// ---------- 3 · Process (ProcessStatePanel: one component, three states) ----------
const steps = [
  { id: 'review', n: '01', name: 'Review', h: 'We start with your goal and the full picture.',
    copy: 'We talk about what you want to achieve, the context behind it, and the information that may be influencing your credit or debt situation — such as the items on your credit reports.',
    take: "You'll understand which items may be worth reviewing.",
    panel: { title: 'Review', icon: 'report', rows: [['user', 'Your goal'], ['insight', 'Context'], ['report', 'Report items'], ['chat', 'Questions to answer', 'open']] } },
  { id: 'strategy', n: '02', name: 'Strategy', h: 'We explain the options that may apply.',
    copy: "We identify the services or actions that may be relevant to you, explain how they fit together into a realistic plan, and are clear about what applies to your case and what doesn't. Fees and scope are explained before you commit to any service.",
    take: 'A plan built around your situation, not a generic package.',
    panel: { title: 'Strategy', icon: 'route', flow: ['Options', 'Fit', 'Plan'], chips: ['Credit Repair', 'Debt Negotiation', 'Monitoring', 'U.S. Credit'] } },
  { id: 'guidance', n: '03', name: 'Guidance', h: 'You leave knowing your next step.',
    copy: 'You move forward knowing what the next step is, what to expect, and where InterCredit can support you along the way.',
    take: 'Clear expectations — and no promise of a specific score.',
    panel: { title: 'Guidance', icon: 'plan', rows: [['route', 'Your next step'], ['insight', 'What to expect'], ['user', 'Where we support you', 'next']] } },
];
const panelState = (step, i) => {
  const p = step.panel;
  const body = p.flow
    ? `<div class="pp-flow">${p.flow.map((f, k) => `<span class="pp-flow-node" style="--i:${k}"><span>${k + 1}</span>${f}</span>`).join('<span class="pp-flow-line" aria-hidden="true"></span>')}</div>
<p class="pp-sub">Services that may apply</p><div class="pp-chips">${p.chips.map((c, k) => `<span class="pp-chip" style="--i:${k + 3}">${c}</span>`).join('')}</div>
<div class="pp-skel" style="--i:7"><span style="--w:86%"></span><span style="--w:62%"></span></div>`
    : `<ul class="pp-rows">${p.rows.map(([icon, label, state = 'done'], k) => `<li class="pp-row" style="--i:${k}"><span class="pp-row-ico">${ico(icon)}</span><span class="pp-row-label">${label}</span><span class="pp-track"><span style="--f:${state === 'done' ? 1 : 0.55}"></span></span><span class="pp-state pp-${state}">${state === 'done' ? ico('check') : state === 'next' ? '→' : '<span class="ic-pulse"></span>'}</span></li>`).join('')}</ul>`;
  return `<div class="pp-state-wrap" data-pp-state="${step.id}" id="pp-${step.id}" role="tabpanel" aria-labelledby="pp-tab-${step.id}">
<div class="pp-head"><span class="pp-head-ico">${ico(p.icon)}</span><span>Step ${step.n} · ${p.title}</span></div>
${body}
</div>`;
};
const processPanel = (only) => `<div class="pp${only ? ' pp-single' : ''}"${only ? '' : ' data-pp data-active="guidance"'}>
<div class="pp-top"><span class="pp-title">Your Strategy</span><span class="pp-tag">Illustrative</span></div>
${only ? '' : `<div class="pp-tabs" role="tablist" aria-label="Process steps">${steps.map((s) => `<button type="button" role="tab" id="pp-tab-${s.id}" aria-controls="pp-${s.id}" data-pp-tab="${s.id}" aria-selected="${s.id === 'guidance'}" tabindex="${s.id === 'guidance' ? 0 : -1}"><span>${s.n}</span>${s.name}</button>`).join('')}<span class="pp-tabs-bar" aria-hidden="true"></span></div>`}
<div class="pp-stage">${(only ? steps.filter((s) => s.id === only) : steps).map(panelState).join('')}</div>
</div>`;
const process = `<section class="hiw-section bg-white" id="process" aria-labelledby="process-title">
<div class="hiw-wrap">
<div class="hiw-intro">${eyebrow('The InterCredit process')}
<h2 class="hiw-h2" id="process-title">Three steps from questions to a clear plan.</h2>
<p class="hiw-lead">Every situation is different, so the process starts with understanding yours. Here is how it usually unfolds.</p></div>
<div class="hiw-process">
<ol class="hiw-steps">
${steps.map((s) => `<li class="hiw-step" data-step="${s.id}" id="step-${s.id}">
<span class="hiw-step-node" aria-hidden="true">${s.n}</span>
<div class="hiw-step-body">
<p class="hiw-step-kicker">Step ${s.n} · ${s.name}</p>
<h3 class="hiw-h3">${esc(s.h)}</h3>
<p>${esc(s.copy)}</p>
<p class="hiw-take">${ico('check')}<span>${esc(s.take)}</span></p>
<div class="hiw-step-mini">${processPanel(s.id)}</div>
</div>
</li>`).join('\n')}
</ol>
<div class="hiw-process-aside"><div class="hiw-sticky">${processPanel()}</div></div>
</div>
<div class="hiw-process-foot"><p class="hiw-note">No generic package. No promise of a specific score. A clearer strategy based on your situation.</p>${primary()}</div>
</div>
</section>`;

// ---------- 4 · Advisor ----------
const advisor = `<section class="hiw-section hiw-dark" id="advisor" aria-labelledby="advisor-title">
<div class="hiw-wrap hiw-advisor">
<div class="hiw-advisor-media">
<div class="testimonial-player hiw-video" data-youtube="r6fQ2DCBoe8" data-title="Intercredit Solution: Soluciones Financieras a tu Alcance">
<a class="hiw-video-btn" href="https://www.youtube.com/watch?v=r6fQ2DCBoe8" aria-label="Play video: Jessica introduces InterCredit (in Spanish)"><img alt="" src="https://i.ytimg.com/vi/r6fQ2DCBoe8/maxresdefault.jpg" width="1280" height="720" loading="lazy"/><span class="hiw-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span></a>
<span class="hiw-lang">In Spanish · captions ${pending('D5')}</span>
</div>
<div class="hiw-sign"><img alt="" src="/assets/team-jessica-sotolongo.jpg" width="56" height="56"/><span><strong>Jessica Sotolongo</strong><span>Founder &amp; CEO, InterCredit Solution</span></span></div>
</div>
<div class="hiw-advisor-copy">
${eyebrow('Meet the founder', true)}
<h2 class="hiw-h2 is-dark" id="advisor-title">Financial guidance is better when you know who is behind it.</h2>
<p>Jessica Sotolongo leads InterCredit with a focus on helping clients better understand credit, debt, and the decisions that affect their financial profile. Her approach combines personalized guidance with practical financial education.</p>
<p>Having shared credit guidance with national audiences on Univision's Despierta América, Jessica emphasizes that legitimate credit progress comes from understanding federal consumer rights, accurate reporting, and disciplined financial planning.</p>
<p class="hiw-team">Your consultation is with InterCredit's Miami-based team. ${pending('D4')}</p>
<div class="hiw-links"><a class="hiw-textlink is-dark" href="/about-us/">Meet the team ${ico('arrow')}</a><a class="hiw-textlink is-dark" href="#first-consultation">What to expect ${ico('arrow')}</a></div>
</div>
</div>
</section>`;

// ---------- 5 · What to expect ----------
const expect = `<section class="hiw-section bg-paper-100" id="first-consultation" aria-labelledby="expect-title">
<div class="hiw-wrap">
<div class="hiw-intro">${eyebrow('Your first consultation')}
<h2 class="hiw-h2" id="expect-title">What to expect from your first consultation.</h2>
<p class="hiw-lead">A focused conversation to understand your goal and discuss viable next steps.</p></div>
<ol class="hiw-photosteps" aria-label="How it works">
${[
  ['photo-1654', 'An InterCredit team member preparing paperwork at the front desk', 'Pick a length and a time.', 'Choose 15, 30 or 60 minutes, English or Spanish, and a time between 9 AM and 5 PM ET, Monday to Friday.', 'calendar'],
  ['photo-1646', 'InterCredit team members working at laptops at the front desk', 'Get your confirmation.', "You'll receive an email with your appointment details and a link to reschedule or cancel up to 24 hours before.", 'mail'],
  ['photo-1602', 'Jessica Sotolongo talking with two visitors across her desk at the InterCredit office', 'Talk it through.', 'We review your situation, discuss your goals, and explain the possible next steps that may apply.', 'chat'],
  ['photo-1608', 'Jessica Sotolongo explaining printed material across the table during a consultation', 'Leave with a next step.', "You'll understand your options before deciding how to move forward.", 'route'],
].map(([img, alt, t, d, ic], i) => `<li class="hiw-pstep">
<figure class="hiw-pstep-img"><img alt="${esc(alt)}" src="/assets/${img}-800.jpg" width="800" height="450" loading="lazy" decoding="async"/><span class="hiw-pstep-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span></figure>
<div class="hiw-pstep-body"><span class="hiw-pstep-ico">${ico(ic)}</span><h3 class="hiw-pstep-title"><span class="sr-only">Step ${i + 1}: </span>${esc(t)}</h3><p>${esc(d)}</p></div>
</li>`).join('\n')}
</ol>
<p class="hiw-photosteps-note">Photos from the InterCredit office in Miami. ${pending('D2')}</p>
<div class="hiw-expect">
<div class="hiw-expect-main">
<div class="hiw-expect-grid">
<div><h3 class="hiw-h4">Helpful to have ready <span class="hiw-opt">Optional</span> ${pending('D6')}</h3>
<ul class="hiw-checks"><li>${ico('check')}Your main goal and the questions you want to ask.</li><li>${ico('check')}A recent copy of your credit report, if you have one. You can get yours free at AnnualCreditReport.com.</li><li>${ico('check')}Any letters or notices you'd like to ask about.</li></ul>
<p class="hiw-small">Please don't include Social Security numbers or account numbers in the booking form.</p></div>
<div><h3 class="hiw-h4">Topics we can discuss</h3>
<ul class="hiw-tags"><li>Credit reports</li><li>Debt and collections</li><li>Monitoring and fraud concerns</li><li>Building credit in the U.S.</li><li>Business credit</li></ul></div>
</div>
<h3 class="hiw-h4">Choosing a length ${pending('D3')}</h3>
<table class="hiw-lengths"><thead><tr><th scope="col">Length</th><th scope="col">Best for</th></tr></thead><tbody>
<tr><th scope="row">15 minutes</th><td>A first conversation and quick questions.</td></tr>
<tr><th scope="row">30 minutes</th><td>Talking through your situation and your goals.</td></tr>
<tr><th scope="row">60 minutes</th><td>More time for detailed questions or more than one topic.</td></tr></tbody></table>
<h3 class="hiw-h4">After the consultation ${pending('D7')}</h3>
<p class="hiw-p">You decide whether to move forward. If you choose a service, you'll receive a written contract and the disclosures required by law, including your right to cancel, before anything begins.</p>
</div>
<aside class="hiw-ticket-wrap" aria-label="Consultation summary">
<div class="hiw-ticket">
<p class="hiw-ticket-kicker">${ico('calendar')}Your next step</p>
<p class="hiw-ticket-title">Consultation</p>
<p class="hiw-ticket-lengths" aria-label="Available lengths: 15, 30 or 60 minutes"><span>15</span><span>30</span><span>60</span><em>min</em></p>
<ul class="hiw-ticket-list"><li>${ico('chat')}Google Meet ${pending('D2')}</li><li>${ico('globe')}English or Spanish</li><li>${ico('history')}Mon–Fri, 9 AM–5 PM ET</li><li>${ico('mail')}Reschedule from your email</li></ul>
${primary()}
<span class="hiw-ticket-node" aria-hidden="true"></span>
</div>
</aside>
</div>
</div>
</section>`;

// ---------- 6 · Evidence (reviews + video carousels) ----------
// Real Google reviews from src/data/reviews.json (same snapshot the home page uses), shown as written, and the real
// client stories and Despierta América segments already published on the site. Carousels are native scroll-snap rows
// (site.js wires [data-carousel] arrows; prototype.js adds progress, language filter and arrow states).
const reviewsData = JSON.parse(read('src/data/reviews.json'));
const asOf = new Date(`${reviewsData.fetchedAt}T12:00:00`).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
const monthYear = (d) => new Date(`${d}T12:00:00`).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
const STAR = '<svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" fill="#F5A623"><path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.2 1 5.9L10 15l-5.2 2.8 1-5.9L1.5 7.7l5.9-.8z"/></svg>';
const stars = (n) => `<span class="hiw-stars" role="img" aria-label="${n} out of 5 stars">${STAR.repeat(Math.round(n))}</span>`;
const isSpanish = (t) => (t.toLowerCase().match(/\b(que|muy|con|gracias|para|su|mi|tuve|equipo|servicio|excelente|estoy|una|los|las|el)\b/g) || []).length >= 2;
const chev = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="${d === 'prev' ? 'm15 6-6 6 6 6' : 'm9 6 6 6-6 6'}"/></svg>`;
const navBtns = (label, dark = false) => `<div class="hiw-car-nav${dark ? ' is-dark' : ''}"><button type="button" data-carousel-prev aria-label="Previous ${label}">${chev('prev')}</button><button type="button" data-carousel-next aria-label="Next ${label}">${chev('next')}</button></div>`;
const progress = `<div class="hiw-car-progress" aria-hidden="true"><span data-car-bar></span></div>`;
const reviewCards = reviewsData.reviews.map((r) => {
  const text = r.text.replace(/\s*<br\s*\/?>\s*/gi, ' ').replace(/^"|"$/g, '');
  const lang = isSpanish(text) ? 'es' : 'en';
  return `<li class="hiw-rev" data-lang="${lang}"${lang === 'es' ? ' lang="es"' : ''}>
<div class="hiw-rev-top">${stars(r.rating)}<img alt="Google" src="/assets/google-reviews.svg" width="60" height="25" loading="lazy"/></div>
<blockquote class="hiw-rev-text${text.length > 260 ? ' is-long' : ''}"><p>${esc(text)}</p></blockquote>
<div class="hiw-rev-by"><span aria-hidden="true" class="hiw-rev-av">${esc(r.author.trim().charAt(0))}</span><div><p class="hiw-rev-name">${esc(r.author)}</p><p class="hiw-rev-date">${monthYear(r.date)}${lang === 'es' ? ' · <span lang="en">In Spanish</span>' : ''}</p></div>
<a class="hiw-rev-link" href="${esc(r.url)}" rel="noopener" target="_blank" aria-label="Read ${esc(r.author)}'s review on Google">${ico('arrow')}</a></div>
</li>`;
}).join('\n');
const nEs = reviewsData.reviews.filter((r) => isSpanish(r.text)).length;
const videos = [
  { id: '0xNgJalGbg8', kind: 'Client story', title: 'Excellent customer service', who: 'Nataly' },
  { id: 'U_I_pAV_Hlk', kind: 'Client story', title: 'Your trusted financial solutions', who: 'Jerry L' },
  { id: 'ZwkhIzVObus', kind: 'Client story', title: 'Fast and effective solutions', who: 'Sebastian N.' },
  { id: 'ojGcpgtuOIk', kind: 'Despierta América · 2019', title: 'Getting out of debt and improving your credit history', who: 'Univision · In Spanish' },
  { id: 'bWO79Tq7jFk', kind: 'Despierta América · 2017', title: 'Rebuilding your credit score', who: 'Univision · In Spanish' },
  { id: 'ZZSToPOmYUg', kind: 'Despierta América · 2019', title: 'Protecting your credit after the Equifax data breach', who: 'Univision · In Spanish' },
  { id: 'i0i4A3AwMLA', kind: 'Despierta América · 2022', title: 'Teaching children to use credit cards responsibly', who: 'Univision · In Spanish' },
];
const videoCards = videos.map((v) => `<li class="hiw-vid${v.kind.startsWith('Client') ? ' is-client' : ' is-tv'}">
<div class="testimonial-player hiw-vid-player" data-youtube="${v.id}" data-title="${esc(v.title)}"><a class="hiw-video-btn" href="https://www.youtube.com/watch?v=${v.id}" aria-label="Play video: ${esc(v.title)} (${esc(v.who)})"><span class="hiw-vid-poster" aria-hidden="true"><span>${esc(v.title)}</span></span><img alt="" src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" width="480" height="360" loading="lazy"/><span class="hiw-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span></a></div>
<p class="hiw-vid-kind">${esc(v.kind)}</p><p class="hiw-vid-title">${esc(v.title)}</p><p class="hiw-vid-who">${esc(v.who)}</p>
</li>`).join('\n');

const evidence = `<section class="hiw-section bg-white hiw-ev2" id="evidence" aria-labelledby="evidence-title">
<div class="hiw-wrap">
<div class="hiw-ev2-head">
<div>${eyebrow('Experience you can verify')}
<h2 class="hiw-h2" id="evidence-title">Look at the evidence before you book.</h2>
<p class="hiw-lead">Read what clients wrote on Google, watch their stories, and see where we work. Reviews are shown as written, in English or Spanish.</p></div>
<div class="hiw-score">
<img alt="Google Reviews" src="/assets/google-reviews.svg" width="110" height="45"/>
<p class="hiw-score-num">${reviewsData.averageRating.toFixed(1)}</p>
${stars(reviewsData.averageRating)}
<p class="hiw-score-meta">${reviewsData.totalReviews} reviews on Google · as of ${asOf}</p>
<a class="hiw-textlink" href="${esc(reviewsData.profileUrl)}" rel="noopener" target="_blank">See all reviews on Google ${ico('arrow')}</a>
</div>
</div>

<div class="hiw-car" data-carousel data-car>
<div class="hiw-car-bar">
<h3 class="hiw-car-title">What clients wrote</h3>
<div class="hiw-car-filter" role="group" aria-label="Filter reviews by language">
<button type="button" data-filter="all" aria-pressed="true">All <span>${reviewsData.reviews.length}</span></button>
<button type="button" data-filter="en" aria-pressed="false">English <span>${reviewsData.reviews.length - nEs}</span></button>
<button type="button" data-filter="es" aria-pressed="false">Español <span>${nEs}</span></button>
</div>
${navBtns('reviews')}
</div>
<ul class="hiw-car-track" data-carousel-track tabindex="0" aria-label="Google reviews, ${reviewsData.reviews.length} of ${reviewsData.totalReviews}">
${reviewCards}
</ul>
${progress}
</div>

<div class="hiw-car hiw-car-dark" data-carousel data-car>
<div class="hiw-car-bar">
<div><h3 class="hiw-car-title">Watch and listen</h3><p class="hiw-car-sub">Client stories, and Jessica's credit segments on Univision's morning show.</p></div>
${navBtns('videos', true)}
</div>
<ul class="hiw-car-track" data-carousel-track tabindex="0" aria-label="Videos">
${videoCards}
</ul>
${progress}
</div>

<ul class="hiw-ev2-strip">
<li><span class="hiw-ev-ico">${ico('shield')}</span><div><p><strong>CROA &amp; FCRA Alignment</strong></p><p>Guided by federal consumer credit protection laws and professional ethics.</p></div></li>
<li><span class="hiw-ev-ico">${ico('pin')}</span><div><p><strong>Miami office</strong></p><p>13590 SW 134th Ave, Suite 203, Miami, FL 33186.</p><a class="hiw-textlink" href="https://www.google.com/maps/dir/?api=1&amp;destination=13590+SW+134th+Ave+Suite+203+Miami+FL+33186">Get directions ${ico('arrow')}</a></div></li>
<li><img class="hiw-strip-logo" alt="Univision" src="/assets/logo-univision.svg" width="88" height="22"/><div><p><strong>Featured on Despierta América</strong></p><p>Credit education segments, 2017–2022, in Spanish.</p><a class="hiw-textlink" href="/about-us/#media">See all segments ${ico('arrow')}</a></div></li>
</ul>
<p class="hiw-ev2-note">Individual experiences. Results vary and are not guaranteed. Reviews are a selection of ${reviewsData.reviews.length} of ${reviewsData.totalReviews} on Google, shown as written.</p>
</div>
</section>`;

// ---------- 7 · FAQ (same markup as faqSection()) ----------
const faqs = [
  ['What happens during my first consultation?', 'We review your situation, discuss your goals, and explain the possible next steps that may apply. The purpose is to help you understand the process before deciding how to move forward.'],
  ['Do I need to prepare anything?', "No. It helps to know your main goal and the questions you want to ask. If you have a recent copy of your credit report or letters you'd like to ask about, keep them handy. Please don't send Social Security numbers or account numbers through the booking form."],
  ['Can I schedule a consultation remotely?', 'Yes. Consultations booked online take place over Google Meet, Monday to Friday from 9 AM to 5 PM ET.'],
  ['How do I know which service may apply to me?', "You don't need to know before booking. Start with your goal and your situation; the consultation is designed to help clarify which options are relevant."],
  ['What happens after the consultation?', "You'll know the options that may apply and what the next step would be. If you choose a service, you'll receive a written contract and the disclosures required by law, including your right to cancel, before anything begins."],
  ['Are specific credit results guaranteed?', "No. InterCredit does not guarantee any score increase, approval, deletion, settlement, or timeline. Results depend on the facts of each case and on factors outside InterCredit's control. You also have the right to dispute inaccurate information on your credit report directly with the credit bureaus at no cost."],
  ['How long does it take to see results?', 'Timelines vary depending on the service, the complexity of the situation, third parties involved, and other individual factors. InterCredit does not promise a specific credit-score increase or fixed timeline.'],
  ['How much do your services cost?', 'Fees vary depending on the service and the complexity of the situation. All costs are explained thoroughly before you make any commitment to a service.'],
  ['How can I reschedule or cancel my appointment?', 'Use the link in your confirmation email to reschedule or cancel up to 24 hours before your appointment. You can also call (786) 220-5838.'],
];
const faq = `<section class="w-full bg-porcelain-50 py-20 lg:py-28 border-t border-border-light" id="faq">
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
<div class="lg:col-span-4 space-y-4 lg:sticky lg:top-28">
${eyebrow('Before you book')}
<h2 class="hiw-h2">Questions about the process</h2>
<p class="hiw-lead">Straight answers about the consultation and what comes after it.</p>
<a class="hiw-textlink" href="/#faq">See all FAQs ${ico('arrow')}</a>
</div>
<div class="lg:col-span-8 space-y-4">
${faqs.map(([q, a]) => `<details class="group rounded-card bg-white border border-border-light open:shadow-[inset_4px_0_0_#2D8F85] transition-all hiw-faq">
<summary class="flex items-center justify-between gap-4 p-6 rounded-card cursor-pointer font-bold text-sm text-ink-950 list-none"><span>${esc(q)}</span><span class="hiw-faq-chev" aria-hidden="true">${ico('arrow')}</span></summary>
<p class="-mt-3 px-6 pb-6 max-w-prose text-sm text-text-secondary leading-relaxed">${esc(a)}</p>
</details>`).join('\n')}
</div>
</div>
</div>
</section>`;

// ---------- 8 · Booking (static mock: the real widget mounts here in the implementation) ----------
const booking = `<section class="hiw-section bg-paper-100 hiw-booking" id="booking" aria-labelledby="booking-title">
<div class="hiw-wrap">
<div class="hiw-booking-head">
<div>${eyebrow('Book a consultation')}
<h2 class="hiw-h2" id="booking-title">Choose a time that works for you.</h2>
<p class="hiw-lead">Pick 15, 30 or 60 minutes, choose English or Spanish, and select a day and time. You'll receive a confirmation by email.</p></div>
<div class="hiw-booking-aside">${googleBadge(true)}<a class="booking-call" href="tel:+17862205838">Call (786)&nbsp;220-5838</a></div>
</div>
<ul class="hiw-facts"><li>${ico('chat')}Google Meet ${pending('D2')}</li><li>${ico('history')}Monday–Friday, 9 AM–5 PM ET</li><li>${ico('mail')}Reschedule up to 24 hours before</li></ul>
<p class="hiw-rights">${ico('shield')}<span>You have the right to dispute inaccurate information on your credit report directly with the credit bureaus at no cost. No one can legally remove accurate and timely negative information. ${pending('LEGAL')}</span></p>
<p class="hiw-disclaimer">Exact recommendations, timing, fees, and service scope depend on your individual situation.</p>
<div class="booking-card hiw-mock" id="book-consultation">
<div aria-hidden="true" class="h-1 brand-gradient-line"></div>
<p class="hiw-mock-flag">Prototype · static picture of the booking widget (split layout). In the page, the real widget mounts here; this mock is not connected to anything.</p>
<div class="hiw-mock-grid" inert>
<div class="hiw-mock-form">
<p class="hiw-mock-h">Book your consultation</p>
<p class="hiw-mock-seg"><span>15 min</span><span class="on">30 min</span><span>60 min</span><b></b><span class="on">EN</span><span>ES</span></p>
<label>Full name<input disabled/></label><label>Email<input disabled/></label><label>Mobile phone<input disabled placeholder="+1"/></label><label>Note (optional)<textarea disabled rows="2"></textarea></label>
<p class="hiw-mock-check"><span class="box"></span><span><strong>Appointment &amp; Support Texts · Optional.</strong> I agree to receive texts from InterCredit Solution LLC at this number about my appointments and support requests. Message frequency may vary. Message and data rates may apply. Reply STOP to opt out or HELP for help. Consent is not required to book or purchase services.</span></p>
<p class="hiw-mock-check"><span class="box"></span><span><strong>Privacy &amp; Terms · Required.</strong> I have read InterCredit Solution's Privacy Policy and Terms and Conditions.</span></p>
</div>
<div class="hiw-mock-cal"><p class="hiw-mock-h">Select a day</p><div class="hiw-mock-days">${Array.from({ length: 34 }, (_, i) => `<span class="${[1, 2, 3, 8, 9, 10, 11, 15, 16, 17, 18, 22, 23, 24].includes(i) ? 'a' : ''}${i === 9 ? ' s' : ''}">${i < 3 ? '' : i - 2}</span>`).join('')}</div>
<p class="hiw-mock-h">Times (ET)</p><div class="hiw-mock-times"><span>9:00 AM</span><span>10:30 AM</span><span class="s">1:00 PM</span><span>3:30 PM</span></div>
<span class="hiw-mock-btn">Book my consultation</span></div>
</div>
</div>
</div>
</section>`;

// ---------- 9 · Final reassurance ----------
const closing = `<section class="hiw-closing" id="next-step" aria-labelledby="close-title">
<div class="hiw-wrap hiw-closing-row">
<div><h2 class="hiw-h2 is-dark" id="close-title">Prefer to ask a question first?</h2>
<p>Talk to our team at <a href="tel:+17862205838">(786) 220-5838</a> or <a href="tel:+18882242076">1-888-224-2076</a>, Monday–Friday, 9:00 AM–5:00 PM ET.</p>
<ul class="hiw-chips-dark"><li>${ico('check')}Personalized guidance</li><li>${ico('check')}Clear expectations</li><li>${ico('check')}No guaranteed-score promises</li></ul></div>
<div class="hiw-closing-actions">${callBtn(true)}${primary()}</div>
</div>
</section>`;

// ---------- Review bar (prototype only) ----------
const reviewBar = `<div class="hiw-review" role="note"><strong>PROTOTYPE</strong><span>Not published · booking not connected · <span class="hiw-pending">Dx</span> = pending decision</span><button type="button" data-replay>Replay hero</button></div>`;

const protoCss = readFileSync(new URL('prototype.css', here), 'utf8');
const protoJs = readFileSync(new URL('prototype.js', here), 'utf8');
const strip = (s) => s.replace(/\?v=[a-z0-9]+/g, '');
const html = `<!DOCTYPE html>
<html lang="en"><head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<meta name="robots" content="noindex, nofollow"/>
<title>PROTOTYPE · How It Works — InterCredit Solution</title>
<meta name="claude:search" content="Prototipo visual no indexable de la página How It Works de un sitio de consultoría de crédito. Muestra un hero ilustrado por capas, un proceso en tres pasos con panel que cambia, preguntas frecuentes y un área de reserva simulada y desactivada. Maqueta de landing page para aprobación de diseño.">
${fontLinks}
<style>${read('dist/assets/site.css')}</style>
<style>${read('dist/assets/motion.css')}</style>
<style>${read('dist/assets/artwork.css')}</style>
<style>${protoCss}</style>
</head>
${strip(header)}
${reviewBar}
<main id="main-content" class="hiw">
${hero}
${startingPoint}
${process}
${advisor}
${expect}
${evidence}
${faq}
${booking}
${closing}
</main>
${strip(footerEtc)}
<script>${read('dist/assets/motion.js')}</script>
<script>${read('dist/assets/site.js')}</script>
<script>${read('dist/assets/artwork.js')}</script>
<script>${protoJs}</script>
</body></html>`;

writeFileSync(new URL('index.html', here), inlineAssets(html));
console.log('prototype written', Math.round(inlineAssets(html).length / 1024), 'KB');
