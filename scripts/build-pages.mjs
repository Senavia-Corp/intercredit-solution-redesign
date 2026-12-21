// Generates the internal pages into dist/. Layouts follow the Stitch project
// "InterCredit Solution Homepage Redesign"; content comes only from verified sources
// (current site copy, exported CMS, literal legal text, real photos). Run: npm run build:pages
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { artworks, decorativeIcon, serviceHeroArtwork } from './service-artwork.mjs';
import { serviceContent, serviceContentEs, hasSpanish, renderMasterService } from './service-template/index.mjs';
import { howItWorksBody, howItWorksFaqs, howItWorksHero } from './how-it-works.mjs';
import { ICONS_3D, icon3d } from './icons-3d.mjs';
import { pathIn, alternatesOf } from './i18n/routes.mjs';
import { toSpanish } from './i18n/localize.mjs';
import { HOME_ES } from './i18n/home-es.mjs';
import { PAGES_ES } from './i18n/pages-es.mjs';
import { CHAPTERS_ES } from './i18n/ui.mjs';

const PHONE = '(786) 220-5838';
const PHONE_HREF = 'tel:+17862205838';
const TOLL_FREE = '1-888-224-2076';
const TOLL_FREE_HREF = 'tel:+18882242076';
const EMAIL = 'intercreditsolutions@gmail.com';
const ADDRESS = '13590 SW 134th Ave, Suite 203, Miami, FL 33186';
const MAP_HREF = 'https://www.google.com/maps/search/?api=1&query=13590+SW+134th+Ave+Suite+203+Miami+FL+33186';
// Google Maps. This is a browser key: it is visible to every visitor by design, so it must be restricted in
// Google Cloud to this site's domains (HTTP referrers) and to the Maps Embed API only.
const MAPS_KEY = 'AIzaSyCxwsW4Z0-822FOReEvxm4PgooiI_je4l4';
const PLACE_ID = 'ChIJI1GYFL-52YgRWzvybUaloZg';
const DIRECTIONS_HREF = `https://www.google.com/maps/dir/?api=1&destination=13590+SW+134th+Ave+Suite+203+Miami+FL+33186&destination_place_id=${PLACE_ID}`;
const officeMap = () => `<div data-reveal="fade" class="relative overflow-hidden rounded-card-lg border border-border-light bg-white shadow-xl">
<div class="h-1 brand-gradient-line"></div>
<iframe class="block w-full h-[360px] sm:h-[440px]" title="Map showing the InterCredit Solution office at ${ADDRESS}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen src="https://www.google.com/maps/embed/v1/place?key=${MAPS_KEY}&amp;q=place_id:${PLACE_ID}&amp;zoom=15"></iframe>
<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 sm:p-6">
<p class="flex items-start gap-3 text-sm text-text-secondary"><span aria-hidden="true" class="material-symbols-outlined text-[20px] text-teal-600">location_on</span><span><strong class="block text-ink-950">InterCredit Solution</strong>${ADDRESS}</span></p>
<a class="brand-gradient-btn inline-flex shrink-0 min-h-[48px] items-center justify-center gap-2 px-6 rounded-btn text-ink-950 font-bold text-xs uppercase tracking-wider shadow-sm" href="${DIRECTIONS_HREF}" rel="noopener" target="_blank"><span>Get directions</span><span aria-hidden="true" class="material-symbols-outlined icon-nudge text-[16px]">arrow_forward</span></a>
</div>
</div>`;
const HOURS = 'Monday–Friday, 9:00 AM–5:00 PM EST';

const esc = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const icon = (name, classes = '') => `<span aria-hidden="true" class="material-symbols-outlined ${classes}">${name}</span>`;
const arrow = icon('arrow_forward', 'icon-nudge text-[16px]');
// Service pictogram (the client's own icon set), coloured by CSS; see .svc-icon.
const svcIcon = (slug, classes = '') => `<span aria-hidden="true" class="svc-icon ${classes}" style="--icon:url('/assets/icons/${slug === 'debts-negotiation' ? 'debts-negotiation' : slug}.svg')"></span>`;
const svcTile = (slug) => (ICONS_3D.has(slug)
  ? `<span class="service-icon service-icon-3d" aria-hidden="true">${icon3d(slug)}</span>`
  : `<span class="service-icon" aria-hidden="true">${svcIcon(slug)}</span>`);

// ---------- Content ----------

const chapters = [
  { n: '01', id: 'improve-my-credit', name: 'Improve My Credit', blurb: 'Understand what may be affecting your credit profile and explore a personalized strategy for addressing eligible issues and building stronger habits.' },
  { n: '02', id: 'resolve-my-debt', name: 'Resolve My Debt', blurb: 'Review debt and collection challenges, understand what may be negotiable, and discuss the options that fit your situation.' },
  { n: '03', id: 'protect-and-understand', name: 'Protect & Understand My Credit', blurb: 'Get more clarity around your credit report, monitoring, fraud concerns, and the information that can affect your financial profile.' },
  { n: '04', id: 'build-credit-in-the-us', name: 'Build Credit in the U.S.', blurb: 'Navigate the U.S. credit system with guidance designed for international investors and people establishing a U.S. credit profile.' },
];

const stages = ['Understand', 'Correct', 'Resolve', 'Protect', 'Grow'];

// Descriptions are the current site's own service descriptions with outcome promises removed.
const services = [
  { slug: 'credit-repair', name: 'Credit Repair & Consulting', chapter: 0, stage: 1, icon: 'fact_check',
    intro: 'Personalized advice for your situation, starting with a careful look at what is affecting your credit profile.',
    body: 'Our advisors work closely with you to review your credit situation and develop a customized plan around it. You get dedicated support at each step, with a clear explanation of what applies to your case and what does not.',
    scenarios: ['Disputed charge-offs', 'Late marks', 'Duplicate files'] },
  { slug: 'update-personal-information-in-credit-bureaus', name: 'Update Personal Information in Credit Bureaus', chapter: 0, stage: 1, icon: 'manage_accounts',
    intro: 'Outdated personal information on your credit report can cause unnecessary headaches.',
    body: 'We help you update details such as your name, address, or contact information with the major credit bureaus. Keeping this information current helps you avoid report errors and miscommunication with lenders, and keeps your credit report reflective of your current status.',
    scenarios: ['Name misspellings', 'Multiple residential histories', 'Outdated contact details'] },
  { slug: 'add-existing-credit-cards-to-credit-history', name: 'Add Existing Credit Cards to Credit History', chapter: 0, stage: 4, icon: 'history',
    intro: 'Do you have credit cards that are not contributing to your credit history?',
    body: 'We help make sure your existing credit cards are properly reflected in your credit profile, so that responsible use becomes part of the history lenders see.',
    scenarios: ['Thin files', 'New borrower files', 'Cards missing from a report'] },
  { slug: 'debts-negotiation', name: 'Debt Negotiation', chapter: 1, stage: 2, icon: 'handshake',
    intro: 'Leave the tough conversations to us.',
    body: 'Our team negotiates with creditors on your behalf, working toward better interest rates on credit cards and loans, more manageable monthly payments, and relief from past-due fees where it is possible.',
    scenarios: ['Delinquent credit cards', 'Medical accounts', 'Personal balances'] },
  { slug: 'negotiation-of-collection-accounts-in-court', name: 'Negotiation of Collection Accounts in Court', chapter: 1, stage: 2, icon: 'assignment_turned_in',
    intro: 'Stuck in a debt dispute? Let us handle the negotiation.',
    body: 'We take on collection accounts and negotiate on your behalf, so you can focus on moving forward while we handle the difficult conversations.',
    scenarios: ['Third-party collection agency demands', 'Assigned debt'] },
  { slug: 'corporate-credit-counseling', name: 'Corporate Credit Counseling', chapter: 1, stage: 2, icon: 'business_center',
    intro: 'Managing corporate credit effectively is crucial for maintaining financial stability and business growth.',
    body: 'Our Corporate Credit Counseling service is designed to help your company improve its credit profile, negotiate with creditors, and develop effective strategies for handling debt. Whether you are facing financial challenges or looking to strengthen your business credit, our team provides tailored solutions to support your goals.',
    scenarios: ['Commercial entities', 'LLC restructuring', 'Vendor terms'] },
  { slug: 'credit-monitoring-report', name: 'Credit Monitoring & Report', chapter: 2, stage: 3, icon: 'reviews',
    intro: 'Let us keep a close eye on your credit.',
    body: 'Our team monitors your credit report and the activity that could affect it, and keeps you informed so that you can act early when something changes.',
    scenarios: ['Unexpected report changes', 'Preparing for a credit application'] },
  { slug: 'fraud-alert-system', name: 'Fraud Alert Protection', chapter: 2, stage: 3, icon: 'shield',
    intro: 'Stay ahead of suspicious activity.',
    body: 'Our alert system watches for suspicious activity or potential threats involving your credit information and notifies you when something unusual appears, so you can safeguard your financial information.',
    scenarios: ['Suspicious inquiries', 'Compromised personal information'] },
  { slug: 'establishing-credit-for-foreign-investors', name: 'Establishing Credit for Foreign Investors', chapter: 3, stage: 4, icon: 'public',
    intro: 'At InterCredit, we help international investors navigate the U.S. credit system with tailored solutions.',
    body: 'We understand the unique challenges that international investors face when seeking to establish credit in the United States. Our tailored solutions and personalized support help you build a financial foundation while we help you handle the complexities of the U.S. credit system.',
    scenarios: ['International real estate buyers', 'Visa holders', 'Cross-border businesses'] },
];

const approach = [
  ['Review', 'We start with your goal, the context behind it, and the information that may be influencing your credit or debt situation.'],
  ['Strategy', 'We identify the services or actions that may apply and explain how they fit together into an actionable, realistic plan.'],
  ['Guidance', 'You move forward knowing what the next step is, what to expect, and where InterCredit can support you.'],
];

const faqs = [
  ['What happens during the initial consultation?', 'We review your situation, discuss your goals, and explain the possible next steps that may apply. The purpose is to help you understand the process before deciding how to move forward.'],
  ['How long does it take to see results?', 'Timelines vary depending on the service, complexity of the situation, third parties involved, and other individual factors. InterCredit does not promise a specific credit-score increase or fixed timeline.'],
  ['How much do your services cost?', 'Fees vary depending on the service and complexity of the situation. All costs are explained thoroughly before you make any commitment to a service.'],
  ['Do you offer payment plans?', 'Payment plan options may be available depending on the service program. You can confirm current terms and eligibility directly with an advisor during your initial consultation.'],
  ['Do I need to know which service I need before booking?', 'No. Start with your goal and situation. The consultation is specifically designed to help clarify which options are relevant.'],
];

const team = [
  ['Jessica Sotolongo', 'CEO', 'jessica-sotolongo'],
  ['Ashley Sotolongo', 'President', 'ashley-sotolongo'],
  ['Angie Sotolongo', 'Vice President', 'angie-sotolongo'],
  ['Gabriel Murga', 'Negotiation Department', 'gabriel-murga'],
  ['Roxana Murga', 'Dispute Department', 'roxana-murga-sorrondegui'],
  ['Laura Delgado', 'Personal Credit Specialist', 'laura-delgado'],
];

// Names and headlines exactly as published in the current site's video reviews.
const stories = [
  ['Nataly', 'Excellent customer service', '0xNgJalGbg8'],
  ['Jerry L', 'Your trusted financial solutions', 'U_I_pAV_Hlk'],
  ['Sebastian N.', 'Fast and effective solutions', 'ZwkhIzVObus'],
];

// Real photography only: frames of the office video and the client's own gallery.
const servicePhotos = {
  'credit-repair': ['photo-1610', 'Jessica Sotolongo talking through a case during a consultation at her desk'],
  'update-personal-information-in-credit-bureaus': ['photo-1652', 'InterCredit team members filling in paperwork together at the front desk'],
  'add-existing-credit-cards-to-credit-history': ['photo-1615', 'Jessica Sotolongo in a consultation at the InterCredit office'],
  'debts-negotiation': ['photo-1643', 'An InterCredit advisor in conversation across the table during a consultation'],
  'negotiation-of-collection-accounts-in-court': ['photo-1636', 'An InterCredit advisor reviewing a case with a visitor at her desk'],
  'corporate-credit-counseling': ['photo-1633', 'An InterCredit advisor meeting with a visitor in a private office'],
  'credit-monitoring-report': ['photo-1646', 'InterCredit team members working at laptops at the front desk'],
  'fraud-alert-system': ['photo-1653', 'Two InterCredit team members checking documents together'],
  'establishing-credit-for-foreign-investors': ['gallery-2', 'Jessica Sotolongo beside an aircraft with the InterCredit Solution logo', 850, 638],
};

// `photo-NNNN` files come from the professional office shoot and ship in two sizes.
const photo = (file, alt, { width = 1280, height = 720, classes = '', eager = false } = {}) => {
  const pro = file.startsWith('photo-');
  const responsive = pro ? ` sizes="(min-width: 1024px) 50vw, 100vw" srcset="/assets/${file}-800.jpg 800w, /assets/${file}.jpg 1600w"` : '';
  return `<img alt="${alt}" class="w-full h-full object-cover ${classes}" ${eager ? 'fetchpriority="high"' : 'decoding="async" loading="lazy"'} height="${pro ? 900 : height}"${responsive} src="/assets/${file}.jpg" width="${pro ? 1600 : width}"/>`;
};

const framed = (file, alt, options = {}) => `<figure ${options.reveal === false ? '' : 'data-reveal="fade" '}class="rounded-card-lg overflow-hidden border border-border-light bg-white shadow-xl ${options.aspect || 'aspect-video'}">${photo(file, alt, options)}</figure>`;

// The office walkthrough video, framed like a photo. It plays muted while on screen (see site.js),
// never for visitors who prefer reduced motion, and keeps native controls so it can be paused.
const officeVideo = (label) => `<figure data-reveal="fade" class="rounded-card-lg overflow-hidden border border-border-light bg-ink-950 shadow-xl aspect-video"><video aria-label="${label}" class="w-full h-full object-cover" controls data-ambient-video loop muted playsinline poster="/assets/hero-background-poster.jpg" preload="none"><source src="/assets/hero-background.mp4" type="video/mp4"/><source src="/assets/hero-background.webm" type="video/webm"/></video></figure>`;

const heroPhoto = (file, alt, options = {}) => `<figure class="rounded-card-lg overflow-hidden border border-white/20 bg-ink-900 shadow-2xl ${options.aspect || 'aspect-video'}">${photo(file, alt, { ...options, eager: true })}</figure>`;

// Segments published on the official Despierta América YouTube channel (titles and years as published).
const segments = [
  { id: 'ojGcpgtuOIk', year: 2019, title: 'Consejos para salir de deudas y mejorar tu historial crediticio', topic: 'Getting out of debt and improving your credit history' },
  { id: 'bWO79Tq7jFk', year: 2017, title: 'Cómo reconstruir fácilmente tu puntaje de crédito', topic: 'Rebuilding your credit score' },
  { id: 'ZZSToPOmYUg', year: 2019, title: 'Cómo proteger tu crédito si fuiste afectado por el ciberataque a Equifax', topic: 'Protecting your credit after the Equifax data breach' },
  { id: 'i0i4A3AwMLA', year: 2022, title: 'Tarjetas de crédito: tips para enseñar a los hijos un manejo responsable', topic: 'Teaching children to use credit cards responsibly' },
];
const segmentMeta = (segment) => `Despierta América (Univision) · ${segment.year} · In Spanish`;
// The segment whose topic matches a service is shown on that service page.
const serviceSegments = { 'debts-negotiation': 0, 'credit-repair': 1, 'fraud-alert-system': 2, 'add-existing-credit-cards-to-credit-history': 3 };

// ---------- Shared pieces ----------

const eyebrow = (text, dark = false) => `<span class="text-xs font-bold uppercase tracking-widest ${dark ? 'text-green-400' : 'text-teal-600'} flex items-center gap-1.5"><span class="w-1.5 h-1.5 rounded-full bg-green-500"></span>${text}</span>`;

const primaryButton = (label, href = '/contact-us/#book-consultation') => `<a class="brand-gradient-btn inline-flex items-center justify-center sm:whitespace-nowrap px-8 py-4 rounded-btn text-ink-950 font-bold text-sm tracking-wider uppercase shadow-md" href="${href}">${label}</a>`;

const callButton = (dark) => `<a class="inline-flex items-center justify-center gap-2 whitespace-nowrap px-6 py-4 rounded-btn ${dark ? 'bg-white/10 hover:bg-white/20 text-white border border-border-dark' : 'bg-white hover:bg-mist-100 text-text-primary border border-border-light shadow-sm'} font-bold text-sm transition-colors" href="${PHONE_HREF}">${icon('call', 'text-[18px]')}<span>Call ${PHONE}</span></a>`;

// Motion (docs/motion-design-system/): adds a data-reveal variant to the first tag of a fragment.
const reveal = (html, variant) => html.replace(/^(\s*<[a-z0-9]+)/i, `$1 data-reveal="${variant}"`);
const textLink = (label, href) => `<a class="inline-flex items-center gap-1.5 font-bold text-xs uppercase tracking-wider text-teal-600 hover:text-green-600 transition-colors py-3.5 -my-3.5" href="${href}"><span>${label}</span>${arrow}</a>`;

const breadcrumb = (trail) => `<nav aria-label="Breadcrumb" class="text-xs text-white/60"><ol class="flex flex-wrap items-center gap-x-2">${trail.map(([label, href], index) => `<li class="flex items-center gap-2">${index ? '<span aria-hidden="true">/</span>' : ''}${href ? `<a class="inline-block py-3.5 -my-3.5 hover:text-white transition-colors" href="${href}">${label}</a>` : `<span aria-current="page" class="text-white/90">${label}</span>`}</li>`).join('')}</ol></nav>`;

// Dark page hero. `aside` is the optional right-hand column; `background` an optional photo,
// kept behind an ink wash so the text contrast never depends on the picture. `artwork`: a layered
// hero artwork (scripts/service-artwork.mjs) that takes the right column at about 55%, with no photo
// behind it; `meta` is a short line under the actions.
const hero = ({ trail, label, title, lead, actions = '', aside = '', background = '', artwork = '', meta = '', motion = false }) => `
<section class="relative isolate overflow-hidden bg-ink-950 ${artwork ? 'ic-hero py-12 text-white sm:py-16 lg:py-20' : 'py-14 text-white sm:py-20'}">
${background && !artwork ? `<img alt="" class="absolute inset-0 -z-20 h-full w-full object-cover" fetchpriority="high" height="624" src="${background}" width="1920"/>
<div aria-hidden="true" class="absolute inset-0 -z-10 bg-ink-950/80 lg:bg-transparent lg:bg-gradient-to-r lg:from-ink-950/90 lg:via-ink-950/65 lg:to-ink-950/30"></div>` : ''}
<div class="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
<div class="grid grid-cols-1 ${artwork ? 'lg:grid-cols-[minmax(0,45fr)_minmax(0,55fr)] gap-10 lg:gap-10' : 'lg:grid-cols-12 gap-12 lg:gap-8'} items-center">
<div${motion ? ' data-reveal-group="sequence"' : ''} class="${artwork ? '' : aside ? 'lg:col-span-7' : 'lg:col-span-9'} flex flex-col items-start space-y-6">
${breadcrumb(trail)}
${motion ? reveal(eyebrow(label, true), 'subtle') : eyebrow(label, true)}
<h1 class="text-4xl sm:text-5xl leading-[1.08] font-bold text-white tracking-tight">${title}</h1>
<p${motion ? ' data-reveal="subtle"' : ''} class="max-w-xl text-lg leading-relaxed text-white/85">${lead}</p>
${actions ? `<div class="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-4 pt-2 w-full sm:w-auto">${actions}</div>
<div${motion ? ' data-reveal="subtle"' : ''}>${googleBadge()}</div>` : ''}${meta ? `\n${motion ? reveal(meta, 'subtle') : meta}` : ''}
</div>
${artwork ? `<div class="min-w-0">${artwork}</div>` : aside ? `<div${motion ? ' data-reveal="fade"' : ''} class="lg:col-span-5">${aside}</div>` : ''}
</div>
</div>
</section>`;

const sectionIntro = (label, title, lead = '', dark = false) => `<div data-reveal-group="sequence" class="max-w-2xl space-y-3">
${reveal(eyebrow(label, dark), 'subtle')}
<h2 data-reveal="editorial" class="text-3xl sm:text-4xl font-bold ${dark ? 'text-white' : 'text-ink-950'} leading-tight">${title}</h2>
${lead ? `<p data-reveal="rise" class="text-sm ${dark ? 'text-white/70' : 'text-text-secondary'} leading-relaxed">${lead}</p>` : ''}
</div>`;

const approachSection = (background = 'bg-paper-100', image = null) => `
<section class="w-full ${background} py-20 lg:py-28">
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
${image ? '<div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"><div class="lg:col-span-6">' : ''}${sectionIntro('HOW WE WORK', 'A strategy built around your situation.', 'Credit and debt challenges rarely come from one isolated issue. InterCredit starts by understanding your goals, reviewing the situation, and identifying the options that are most relevant to you.')}${image ? `</div><div class="lg:col-span-6">${framed(image[0], image[1])}</div></div>` : ''}
<ol data-reveal-group class="grid grid-cols-1 md:grid-cols-3 gap-6">
${approach.map(([name, text], index) => `<li data-reveal="rise" class="group relative overflow-hidden p-8 rounded-card bg-white border border-border-light shadow-sm hover:shadow-md transition-shadow space-y-4">
<span aria-hidden="true" class="absolute inset-x-0 top-0 h-1 brand-gradient-line"></span>
<div class="flex items-start justify-between gap-4">
<span class="service-icon" aria-hidden="true"><span class="svc-icon" style="--icon:url('/assets/icons/approach-${name.toLowerCase()}.svg')"></span></span>
<span aria-hidden="true" class="text-4xl font-extrabold leading-none text-mist-200">0${index + 1}</span>
</div>
<div class="space-y-2">
<p class="text-[10px] font-bold uppercase tracking-wider text-teal-600">Step 0${index + 1}</p>
<h3 class="font-bold text-lg text-ink-950">${name}</h3>
<p class="text-sm text-text-secondary leading-relaxed">${text}</p>
</div>
</li>`).join('\n')}
</ol>
<div class="p-4 rounded-btn bg-white border-l-4 border-l-teal-500 border border-border-light shadow-sm max-w-2xl">
<p class="text-xs font-semibold text-text-primary">No generic package. No promise of a specific score. A clearer strategy based on your situation.</p>
</div>
</div>
</section>`;

const faqSection = (items = faqs) => `
<section class="w-full bg-white py-20 lg:py-28 border-t border-border-light" id="faq">
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
<div data-reveal-group="sequence" class="lg:col-span-4 space-y-4 lg:sticky lg:top-28">
${reveal(eyebrow('CLARITY BEFORE COMMITMENT'), 'subtle')}
<h2 data-reveal="editorial" class="text-3xl sm:text-4xl font-bold text-ink-950 leading-tight">Frequently Asked Questions</h2>
<p data-reveal="rise" class="text-sm text-text-secondary leading-relaxed">Have questions about working with InterCredit? We believe in transparency before you decide on any next step.</p>
${textLink('Speak with an Advisor', '/contact-us/')}
</div>
<div data-reveal="fade" class="lg:col-span-8 space-y-4">
${items.map(([question, answer]) => `<details class="group rounded-card bg-porcelain-50 border border-border-light open:bg-white open:shadow-[inset_4px_0_0_#2D8F85] transition-all">
<summary class="flex items-center justify-between gap-4 p-6 rounded-card cursor-pointer font-bold text-sm text-ink-950 list-none"><span>${question}</span>${icon('expand_more', 'text-text-muted group-open:rotate-180 transition-transform')}</summary>
<p class="-mt-3 px-6 pb-6 max-w-prose text-sm text-text-secondary leading-relaxed">${esc(answer)}</p>
</details>`).join('\n')}
</div>
</div>
</div>
</section>`;

// Online booking: SENAVIA's own booking engine. site.js imports its widget when the card nears the screen.
const bookHref = (current) => (current === '/' || current === '/contact-us/' ? '#book-consultation' : '/contact-us/#book-consultation');
// [icon, name in the closing CTA chips, one-line name in the «What to expect» strip above the card]
const bookingSteps = [
  ['goal', 'Tell us your goal', 'Tell us your goal'],
  ['review', 'Review the situation', 'We review it'],
  ['options', 'Understand your options', 'Know your options'],
];
// Booking provider. 'oncehub' = the live OnceHub (ScheduleOnce) page, used while SENAVIA's own engine is finished
// (Sebastian, 20-dic). 'native' = the engine's two-column widget (PR #2). site.js loads whichever the card carries.
const BOOKING_PROVIDER = 'oncehub';
const BOOKING_URL = 'https://go.oncehub.com/InterCreditSolution';
// Native: site.js mounts the widget into [data-booking-widget], replacing the phone fallback inside, which is what
// shows without JavaScript or when the widget cannot load. The card carries the anchor (no scroll-margin: html's
// scroll-padding-top places it) and clips instead of hiding overflow, so the widget's docked bar can stay sticky.
// OnceHub: one scheduler per page, keyed by a fixed element id; site.js loads its script when the card nears the
// screen. The link and the phone under it cover a calendar that does not load.
const bookingCard = () => BOOKING_PROVIDER === 'oncehub' ? `<div class="booking-card" id="book-consultation">
<div aria-hidden="true" class="h-1 brand-gradient-line"></div>
<div class="p-4 sm:p-6 space-y-4">
<div class="min-h-[550px]">
<!-- ScheduleOnce embed START -->
<div id="SOIDIV_InterCreditSolution" data-so-page="InterCreditSolution" data-height="550" data-style="border: 1px solid #d8d8d8; min-width: 290px; max-width: 900px;" data-psz="00"></div>
<!-- ScheduleOnce embed END -->
</div>
<p class="text-xs text-text-muted">If the calendar does not load, <a class="font-bold text-teal-600 underline underline-offset-4 hover:text-green-600" href="${BOOKING_URL}" rel="noopener" target="_blank">open the booking page<span class="sr-only"> (opens in a new tab)</span></a> or call <a class="font-bold text-teal-600 underline underline-offset-4 hover:text-green-600" href="${PHONE_HREF}">${PHONE}</a>.</p>
</div>
</div>` : `<div class="booking-card" id="book-consultation">
<div aria-hidden="true" class="h-1 brand-gradient-line"></div>
<div class="booking-mount booking-mount-fallback" data-booking-widget>
<div class="booking-fallback">
<span class="booking-fallback-icon">${icon('call', 'text-[26px] text-teal-600')}</span>
<p class="text-sm text-text-secondary">Prefer to talk first? <a class="inline-flex min-h-[44px] items-center font-bold text-teal-600 hover:text-green-600 transition-colors" href="${PHONE_HREF}">Call ${PHONE}</a></p>
</div>
</div>
</div>`;

// The same three steps, condensed for the closing CTA on dark backgrounds.
const bookingStepChips = () => `<ol class="booking-chips">
${bookingSteps.map(([slug, name], index) => `<li><span aria-hidden="true" class="svc-icon" style="--icon:url('/assets/icons/booking-${slug}.svg')"></span><span><span class="sr-only">Step ${index + 1}: </span>${name}</span></li>`).join('\n')}
</ol>`;

// Home and Contact: a condensed «What to expect» strip, the card at full width (max 1040) and, under it, the
// disclaimer. The disclaimer stays outside the widget so it shows even if the widget does not load (CROA).
const bookingSection = () => `<section aria-labelledby="booking-expect-title" class="w-full bg-paper-100 booking-section">
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div class="booking-wrap">
<div class="booking-expect">
<div>
<p class="booking-eyebrow">What to expect</p>
<h2 class="booking-expect-title" id="booking-expect-title">A conversation can help clarify your next move.</h2>
</div>
<div class="booking-expect-row">
<ol class="booking-strip">
${bookingSteps.map(([slug, , short]) => `<li><span aria-hidden="true" class="svc-icon booking-strip-icon" style="--icon:url('/assets/icons/booking-${slug}.svg')"></span>${short}</li>`).join('\n')}
</ol>
<div class="booking-expect-aside">
${googleBadge({ compact: true })}
<a class="booking-call" href="${PHONE_HREF}">Call ${PHONE.replace(' ', '&nbsp;')}</a>
</div>
</div>
</div>
${bookingCard()}
<p class="booking-disclaimer">*Exact recommendations, timing, fees, and service scope depend on your individual situation.</p>
</div>
</div>
</section>`;

// ---------- Reviews component ----------
// Rendered at build time from local data, so it needs no third-party script and works without JavaScript.
// To feed it from an API later: replace this one read with a fetch that returns the same shape
// ({ profileUrl, averageRating, totalReviews, fetchedAt, reviews: [{ id, author, rating, text, date, url }] }).
const reviewsData = JSON.parse(readFileSync(new URL('../src/data/reviews.json', import.meta.url), 'utf8'));

const starIcon = '<svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" fill="#F5A623"><path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.2 1 5.9L10 15l-5.2 2.8 1-5.9L1.5 7.7l5.9-.8z"/></svg>';
const stars = (rating) => `<span class="inline-flex gap-0.5" role="img" aria-label="${rating} out of 5 stars">${starIcon.repeat(Math.round(rating))}</span>`;
const monthYear = (isoDate) => new Date(`${isoDate}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
const asOf = monthYear(reviewsData.fetchedAt);

// Google rating badge: the one trust signal repeated at each decision point. Numbers come from the reviews data.
const googleBadge = ({ href = '/reviews/', compact = false } = {}) => {
  const external = href.startsWith('http');
  return `<a class="google-badge${compact ? ' google-badge-compact' : ''}" href="${esc(href)}"${external ? ' rel="noopener" target="_blank"' : ''} aria-label="Rated ${reviewsData.averageRating.toFixed(1)} out of 5 on Google, ${reviewsData.totalReviews} reviews${external ? ' (opens Google)' : ''}"><img alt="" height="${compact ? 33 : 41}" loading="lazy" src="/assets/google-reviews.svg" width="${compact ? 80 : 100}"/><span class="google-badge-text"><strong>${reviewsData.averageRating.toFixed(1)}</strong><span>${reviewsData.totalReviews} reviews</span></span></a>`;
};

const reviewCard = (review, extra = '') => `<li class="flex flex-col gap-4 p-6 rounded-card bg-white border border-border-light shadow-sm ${extra}">
<div class="flex items-center gap-3">
<span aria-hidden="true" class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full brand-gradient-line text-sm font-extrabold uppercase text-ink-950">${esc(review.author.charAt(0))}</span>
<div class="min-w-0"><p class="truncate font-bold text-sm text-ink-950">${esc(review.author)}</p><p class="text-xs text-text-muted">${monthYear(review.date)}</p></div>
</div>
${stars(review.rating)}
<p class="text-sm text-text-secondary leading-relaxed line-clamp-6">${esc(review.text.replace(/\s*<br\s*\/?>\s*/gi, ' '))}</p>
<a class="mt-auto inline-flex min-h-[44px] items-center gap-1.5 self-start text-xs font-bold uppercase tracking-wider text-teal-600 hover:text-green-600 transition-colors" href="${esc(review.url)}" rel="noopener" target="_blank"><span>Read on Google</span>${arrow}</a>
</li>`;

// layout: 'carousel' (scroll-snap row with arrows) or 'grid' (every review).
const reviewsSummaryBody = (data = reviewsData) => `<img alt="Google Reviews" height="49" loading="lazy" src="/assets/google-reviews.svg" width="120"/>
<h3 class="text-2xl sm:text-3xl font-bold text-ink-950 leading-tight">What clients have written on Google.</h3>
<p class="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-text-secondary"><span class="text-2xl font-extrabold text-ink-950">${data.averageRating.toFixed(1)}</span>${stars(data.averageRating)}<span>${data.totalReviews} reviews on Google · as of ${asOf}</span></p>`;
// Standalone summary card, for layouts that show the rating beside other content and the reviews below.
const reviewsSummaryCard = () => `<div class="relative overflow-hidden rounded-card bg-white border border-border-light shadow-sm p-6 space-y-3 lg:mt-auto">
<span aria-hidden="true" class="absolute inset-x-0 top-0 h-1 brand-gradient-line"></span>
${reviewsSummaryBody()}
</div>`;

// summary: false leaves only the controls above the reviews (the summary card is placed elsewhere).
const reviewsComponent = ({ layout = 'carousel', data = reviewsData, summary = true, reveal = '' } = {}) => `<div${reveal ? ` data-reveal="${reveal}"` : ''} class="${summary ? 'space-y-8' : 'space-y-4'}" id="google-reviews"${layout === 'carousel' ? ' data-carousel' : ''}>
<div class="flex flex-col lg:flex-row lg:items-end ${summary ? 'justify-between' : 'justify-end'} gap-6">
${summary ? `<div class="space-y-3">
${reviewsSummaryBody(data)}
</div>` : ''}
<div class="flex items-center justify-between gap-3">
<a class="inline-flex min-h-[44px] items-center gap-1.5 font-bold text-xs uppercase tracking-wider text-teal-600 hover:text-green-600 transition-colors" href="${esc(data.profileUrl)}" rel="noopener" target="_blank"><span>See all reviews on Google</span>${arrow}</a>
${layout === 'carousel' ? `<button type="button" data-carousel-prev aria-label="Previous reviews" class="flex h-11 w-11 items-center justify-center rounded-full border border-border-light bg-white text-ink-950 shadow-sm hover:bg-mist-100 transition-colors">${icon('chevron_left')}</button>
<button type="button" data-carousel-next aria-label="Next reviews" class="flex h-11 w-11 items-center justify-center rounded-full border border-border-light bg-white text-ink-950 shadow-sm hover:bg-mist-100 transition-colors">${icon('chevron_right')}</button>` : ''}
</div>
</div>
${layout === 'carousel'
    ? `<ul data-carousel-track tabindex="0" aria-label="Google reviews" class="reviews-track flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4 sm:mx-0 sm:px-0">
${data.reviews.map((review) => reviewCard(review, 'snap-start shrink-0 w-[85%] sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)]')).join('\n')}
</ul>`
    : `<ul class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
${data.reviews.map((review) => reviewCard(review)).join('\n')}
</ul>`}
</div>`;

const closingCta = (title = 'Start with a conversation about where you are and what comes next.') => `
<section class="w-full bg-ink-950 text-white relative overflow-hidden">
<div class="absolute top-0 left-0 right-0 z-20 h-1 brand-gradient-line"></div>
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
<div class="lg:w-1/2 lg:pr-12 py-20 lg:py-28 space-y-6">
<span class="text-xs font-bold uppercase tracking-widest text-green-400">YOUR NEXT STEP DOES NOT HAVE TO BE COMPLICATED</span>
<h2 class="text-3xl sm:text-4xl font-bold text-white leading-tight text-balance">${title}</h2>
<p class="text-sm sm:text-base text-white/75 leading-relaxed max-w-xl">You do not need to diagnose your own credit situation or choose a service before you call. Tell us your goal, ask your questions, and understand the options that may fit your situation.</p>
${bookingStepChips()}
<div class="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center lg:items-stretch xl:items-center gap-4 pt-4">
${primaryButton('Book a Consultation')}
${callButton(true)}
</div>
<ul class="flex flex-col sm:flex-row sm:flex-wrap gap-x-6 gap-y-2 pt-2 text-xs text-white/70">
<li class="flex items-center gap-2"><span aria-hidden="true" class="material-symbols-outlined text-[16px] text-green-400">check_circle</span>Personalized guidance</li>
<li class="flex items-center gap-2"><span aria-hidden="true" class="material-symbols-outlined text-[16px] text-green-400">check_circle</span>Clear expectations</li>
<li class="flex items-center gap-2"><span aria-hidden="true" class="material-symbols-outlined text-[16px] text-green-400">check_circle</span>No guaranteed-score promises</li>
</ul>
</div>
</div>
<figure class="relative aspect-[4/3] sm:aspect-video lg:aspect-auto lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2"><img alt="A person reviewing a printed credit report beside a laptop" class="absolute inset-0 w-full h-full object-cover" decoding="async" height="900" loading="lazy" sizes="(min-width: 1024px) 50vw, 100vw" src="/assets/cta-credit-report-1200.jpg" srcset="/assets/cta-credit-report-720.jpg 720w, /assets/cta-credit-report-1200.jpg 1200w" width="1200"/><div aria-hidden="true" class="hidden lg:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink-950 to-transparent"></div></figure>
</section>`;

const youtubeCard = (id, title, label) => `<div class="testimonial-player rounded-card-lg shadow-xl border border-border-light" data-youtube="${id}" data-title="${title}"><a aria-label="${label}" href="https://www.youtube.com/watch?v=${id}"><img alt="" decoding="async" height="720" loading="lazy" src="https://i.ytimg.com/vi/${id}/maxresdefault.jpg" width="1280"/><span class="testimonial-play-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span></a></div>`;

const officeCard = `<div class="p-8 rounded-card-lg bg-white border border-border-light shadow-sm space-y-5">
<h3 class="font-bold text-lg text-ink-950">Miami office</h3>
<ul class="space-y-1 text-sm text-text-secondary">
<li class="flex items-start gap-3">${icon('location_on', 'text-[20px] text-teal-600 mt-3')}<a class="inline-flex min-h-[44px] items-center hover:text-teal-600 transition-colors" href="${MAP_HREF}" rel="noopener" target="_blank">${ADDRESS}</a></li>
<li class="flex items-start gap-3">${icon('call', 'text-[20px] text-teal-600 mt-3')}<span><a class="inline-flex min-h-[44px] items-center font-bold text-ink-950 hover:text-teal-600 transition-colors" href="${PHONE_HREF}">${PHONE}</a> <span aria-hidden="true">•</span> <a class="inline-flex min-h-[44px] items-center font-bold text-ink-950 hover:text-teal-600 transition-colors" href="${TOLL_FREE_HREF}">${TOLL_FREE}</a></span></li>
<li class="flex items-start gap-3">${icon('mail', 'text-[20px] text-teal-600 mt-3')}<a class="inline-flex min-h-[44px] items-center break-all hover:text-teal-600 transition-colors" href="mailto:${EMAIL}">${EMAIL}</a></li>
<li class="flex items-start gap-3">${icon('schedule', 'text-[20px] text-teal-600 mt-3')}<span class="inline-flex min-h-[44px] items-center">${HOURS}</span></li>
</ul>
</div>`;

const navLinks = [
  ['How It Works', '/how-it-works/'],
  ['About', '/about-us/'],
];
// Resources groups the proof and answers pages; Contact stands on its own beside the logo.
const resourceLinks = [
  ['Reviews', '/reviews/'],
  ['FAQ', '/#faq'],
];
const contactLink = ['Contact', '/contact-us/'];

// Language switch: designed and wired, but only rendered once the Spanish pages exist (/es/…). A switch that leads
// nowhere costs trust, and a link to a missing /es/ page would be crawled. Turn on with SITE_LANG_SWITCH=1.
const LANG_SWITCH = process.env.SITE_LANG_SWITCH === '1' || process.env.SITE_ES === '1';
const langs = [['en', 'EN', 'English'], ['es', 'ES', 'Español']];
// The same page in the other language (scripts/i18n/routes.mjs); pages without a pair go to that language's home.
const langHref = (code, current) => pathIn(code, current);
const globe = '<svg aria-hidden="true" class="lang-globe" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18"/></svg>';
const langMenu = (current, lang = 'en') => !LANG_SWITCH ? '' : `<div class="nav-dd lang-dd hidden lg:block" data-dd>
<button type="button" class="lang-pill" id="lang-toggle" aria-expanded="false" aria-controls="lang-menu" aria-label="Change language / Cambiar idioma">${globe}<span>${lang.toUpperCase()}</span>${icon('expand_more', 'nav-dd-chevron text-[16px]')}</button>
<ul class="nav-dd-panel nav-dd-panel-end" id="lang-menu">
${langs.map(([code, short, name]) => `<li><a class="nav-dd-link" href="${langHref(code, current)}" hreflang="${code}" lang="${code}"${code === lang ? ' aria-current="true"' : ''}><span class="lang-code">${short}</span><span>${name}</span>${code === lang ? icon('check', 'nav-dd-check text-[18px]') : ''}</a></li>`).join('\n')}
</ul>
</div>`;
const langSegmented = (current, lang = 'en') => !LANG_SWITCH ? '' : `<div class="mnav-lang" role="group" aria-label="Language / Idioma">
${langs.map(([code, , name]) => `<a class="mnav-lang-opt" href="${langHref(code, current)}" hreflang="${code}" lang="${code}"${code === lang ? ' aria-current="true"' : ''}>${name}</a>`).join('')}
</div>`;

const navLink = (current) => ([label, href]) => `<a class="nav-item-link site-nav-link${href === current ? ' is-current' : ''}" href="${href}"${href === current ? ' aria-current="page"' : ''}>${label}</a>`;
const inResources = (current) => resourceLinks.some(([, href]) => href === current);
const resourcesMenu = (current) => `<div class="nav-dd" data-dd>
<button type="button" id="resources-toggle" aria-expanded="false" aria-controls="resources-menu" class="nav-item-link site-nav-link${inResources(current) ? ' is-current' : ''}">Resources${icon('expand_more', 'nav-dd-chevron text-[16px] text-text-muted')}</button>
<ul class="nav-dd-panel nav-dd-panel-end" id="resources-menu">
${resourceLinks.map(([label, href]) => `<li><a class="nav-dd-link" href="${href}"${href === current ? ' aria-current="page"' : ''}>${label}</a></li>`).join('\n')}
</ul>
</div>`;

// Services mega menu. Geometry is anchored to the header (centred, content width), not to the trigger.
// Left: the four goals as vertical tabs. Right: only the active goal's services. Behaviour lives in site.js.
const megaMenu = (current) => `<div id="solutions-dropdown" hidden class="mega" role="region" aria-label="Services">
<div class="mega-top"><span class="mega-eyebrow">Services</span><a class="mega-quiet" href="/services/"><span>View all services</span>${arrow}</a></div>
<div class="mega-body">
<div class="mega-goals" role="tablist" aria-orientation="vertical" aria-label="Choose a goal">
${chapters.map((chapter, index) => {
    const count = services.filter((service) => service.chapter === index).length;
    return `<button type="button" role="tab" id="mega-tab-${index}" aria-controls="mega-panel-${index}" aria-selected="${index === 0}" tabindex="${index === 0 ? 0 : -1}" class="mega-goal"><span class="mega-goal-n">${chapter.n} /</span><span class="mega-goal-text"><span class="mega-goal-name">${esc(chapter.name)}</span><span class="mega-goal-meta">${count} ${count === 1 ? 'service' : 'services'}</span></span>${icon('chevron_right', 'mega-goal-arrow text-[18px]')}</button>`;
  }).join('\n')}
</div>
<div class="mega-detail">
${chapters.map((chapter, index) => `<div role="tabpanel" id="mega-panel-${index}" aria-labelledby="mega-tab-${index}" class="mega-panel"${index === 0 ? '' : ' hidden'}>
<p class="mega-eyebrow">Path ${chapter.n}</p>
<p class="mega-title">${esc(chapter.name)}</p>
<p class="mega-blurb">${esc(chapter.blurb)}</p>
<ul class="mega-services">
${services.filter((service) => service.chapter === index).map((service) => `<li><a class="mega-service" href="/services/${service.slug}/"><span class="service-icon" aria-hidden="true">${svcIcon(service.slug)}</span><span class="mega-service-name">${esc(service.name)}</span>${icon('arrow_forward', 'mega-service-arrow text-[16px]')}</a></li>`).join('\n')}
</ul>
<a class="mega-quiet" href="/services/#${chapter.id}"><span>Explore this path</span>${arrow}</a>
</div>`).join('\n')}
</div>
</div>
<div class="mega-rail"><span>Not sure which path fits your situation?</span><a class="mega-rail-link" href="${bookHref(current)}"><span>Book a Consultation</span>${arrow}</a></div>
</div>`;

// Utility bar: a ticker of differentiators, service keywords and calls to action (plan of 21-dic). The HTML carries
// one copy only; site.js clones it for the loop (aria-hidden, inert) and starts it only when motion is welcome, so
// without JavaScript, with reduced motion (system or the accessibility panel) the bar shows the three `key` items,
// still and centred, as before. Copy is CROA/FTC-safe: no score promises, no guarantees, no "free" until the lawyer
// signs off. `es` is ready for /es/ and not used yet.
const tickerItems = (current) => [
  { id: 'univision', icon: 'live_tv', href: current === '/' ? '#authority-proof' : '/#authority-proof', en: 'As seen on Univision’s <em>Despierta América</em>', es: 'Como en <em>Despierta América</em> de Univision' },
  { id: 'experience', icon: 'workspace_premium', en: '17+ years in credit &amp; financial guidance', es: 'Más de 17 años en asesoría de crédito y finanzas' },
  { id: 'book', icon: 'event_available', href: bookHref(current), cta: true, en: 'Book a consultation', es: 'Agende una consulta' },
  { id: 'credit_repair', icon: 'credit_score', href: '/services/credit-repair/', en: 'Credit Repair &amp; Consulting', es: 'Reparación y asesoría de crédito' },
  { id: 'reviews', icon: 'star', href: '/reviews/', en: '5-star Google reviews', es: 'Reseñas de 5 estrellas en Google' },
  { id: 'debt', icon: 'handshake', href: '/services/debts-negotiation/', en: 'Debt Negotiation', es: 'Negociación de deudas' },
  { id: 'consultations', icon: 'schedule', key: true, en: '15, 30 or 60-Minute Consultations', short: '15, 30 or 60-Min Consultations', es: 'Consultas de 15, 30 o 60 minutos' },
  { id: 'in_person_remote', icon: 'meeting_room', en: 'In person in Miami or remote', es: 'En persona en Miami o a distancia' },
  { id: 'foreign_investors', icon: 'public', href: '/services/establishing-credit-for-foreign-investors/', en: 'Credit for Foreign Investors', es: 'Crédito para inversionistas extranjeros' },
  { id: 'call', icon: 'call', href: PHONE_HREF, cta: true, en: `Call ${PHONE}`, es: `Llame al ${PHONE}` },
  { id: 'fraud', icon: 'gpp_good', href: '/services/fraud-alert-system/', en: 'Fraud Alert Protection', es: 'Alertas de fraude' },
  { id: 'monitoring', icon: 'monitoring', href: '/services/credit-monitoring-report/', en: 'Credit Monitoring', es: 'Monitoreo de crédito' },
  { id: 'guidance', icon: 'verified_user', key: true, en: 'Personalized Credit &amp; Financial Guidance', es: 'Orientación personalizada, sin planes genéricos' },
  { id: 'office', icon: 'location_on', key: true, href: DIRECTIONS_HREF, external: true, en: '13590 SW 134th Ave, Suite 203, Miami, FL', short: 'Miami, FL', es: 'Visítenos: 13590 SW 134th Ave, Suite 203, Miami, FL' },
  { id: 'hours', icon: 'calendar_month', en: 'Mon–Fri, 9 AM – 5 PM', es: 'Lunes a viernes, 9 AM – 5 PM' },
];
const utilityBar = (current) => {
  const item = (it) => {
    const ico = `<span aria-hidden="true" class="ub-ico">${icon(it.icon)}</span>`;
    const text = it.short
      ? `<span class="ub-t-long${it.id === 'office' ? ' ub-address' : ''}">${it.en}</span><span class="ub-t-short${it.id === 'office' ? ' ub-city' : ''}">${it.short}</span>`
      : `<span>${it.en}</span>`;
    const arrowOut = it.cta ? `<span aria-hidden="true" class="ub-arrow">→</span>` : '';
    const body = it.href
      ? `<a class="ub-link${it.cta ? ' ub-cta' : ''}" href="${it.href}"${it.external ? ' rel="noopener" target="_blank"' : ''}>${ico}${text}${arrowOut}</a>`
      : `${ico}${text}`;
    return `<li class="ub-item${it.key ? ' ub-key' : ''}${it.id === 'guidance' ? ' ub-guidance' : ''}" data-ub="${it.id}">${body}</li>`;
  };
  return `<aside class="utility-bar" aria-label="InterCredit at a glance" data-ticker>
<div class="ub-viewport"><div class="ub-rail">
<ul class="ub-list max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
${tickerItems(current).map(item).join('\n')}
</ul>
</div></div>
<button type="button" class="ub-toggle" data-ub-toggle hidden aria-pressed="false" aria-label="Pause the moving announcements">${icon('pause', 'ub-toggle-pause')}${icon('play_arrow', 'ub-toggle-play')}</button>
</aside>`;
};

// `current` marks the active nav item; `path` is the page's own URL, which the language switch translates.
const header = (current, path = current, lang = 'en') => `
<a class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-btn focus:bg-white focus:px-4 focus:py-3 focus:font-bold focus:text-ink-950 focus:shadow-xl" href="#main-content">Skip to main content</a>
${utilityBar(current)}
<header class="site-header" data-site-header>
<a aria-label="InterCredit Solution — home" class="logo-badge" href="/"><img alt="" height="159" src="/assets/intercredit-logo.svg" width="226"/></a>
<div class="site-header-inner max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<a aria-label="InterCredit Solution — home" class="site-brand" href="/"><img alt="" class="site-brand-logo" height="159" src="/assets/intercredit-logo.svg" width="226"/></a>
<div class="site-left">
<nav aria-label="Primary" class="site-nav site-nav-left">
<div id="solutions-navigation">
<button type="button" id="solutions-toggle" aria-expanded="false" aria-controls="solutions-dropdown" class="nav-item-link site-nav-link${current === '/services/' || current.startsWith('/services/') ? ' is-current' : ''}">Services${icon('expand_more', 'text-[16px] text-text-muted')}</button>
${megaMenu(current)}
</div>
${navLinks.map(navLink(current)).join('\n')}
${resourcesMenu(current)}
</nav>
</div>
<div class="site-right">
<nav aria-label="Contact" class="site-nav site-nav-right">
${navLink(current)(contactLink)}
</nav>
<div class="site-actions">
<a class="site-phone hidden sm:inline-flex" href="${PHONE_HREF}">${icon('call', 'text-[16px] text-teal-600')}<span>${PHONE}</span></a>
${langMenu(path, lang)}
<a class="site-cta brand-gradient-btn hidden sm:inline-flex" href="${bookHref(current)}">Book a Consultation</a>
<button aria-controls="mobile-navigation" aria-expanded="false" aria-label="Open navigation menu" class="site-burger xl:hidden" id="mobile-menu-toggle" type="button">${icon('menu')}</button>
</div>
</div>
</div>
</header>
<div class="fixed inset-0 z-[60] bg-ink-950/45 backdrop-blur-sm hidden xl:hidden" id="mobile-navigation" role="dialog" aria-modal="true" aria-label="Site menu">
<nav aria-label="Mobile navigation" class="mnav absolute inset-y-0 right-0 bg-porcelain-50 shadow-2xl flex flex-col overflow-y-auto overscroll-contain">
<div class="mnav-head">
<img alt="InterCredit Solution" class="h-10 w-auto object-contain" height="159" src="/assets/intercredit-logo.svg" width="226"/>
<button aria-label="Close navigation menu" class="w-11 h-11 rounded-btn bg-white border border-border-light text-ink-950 flex items-center justify-center" id="mobile-menu-close" type="button">${icon('close')}</button>
</div>
<div class="flex flex-col py-2 divide-y divide-border-light text-base font-semibold">
<a class="mnav-link" href="/"${current === '/' ? ' aria-current="page"' : ''}>Home</a>
<div class="py-3">
<p class="pt-2 pb-1 text-[11px] font-bold uppercase tracking-widest text-teal-700">Services</p>
${chapters.map((chapter, index) => `<details class="group" name="mobile-goals">
<summary class="flex min-h-[48px] items-center justify-between gap-3 cursor-pointer list-none"><span class="flex items-baseline gap-2"><span class="text-[11px] font-bold text-text-muted">${chapter.n}</span><span>${esc(chapter.name)}</span></span>${icon('expand_more', 'text-text-muted group-open:rotate-180 transition-transform')}</summary>
<ul class="pb-2 pl-6 text-[13px] font-medium text-text-secondary">
${services.filter((service) => service.chapter === index).map((service) => `<li><a class="flex min-h-[44px] items-center gap-3" href="/services/${service.slug}/">${svcIcon(service.slug, 'text-[18px]')}<span>${esc(service.name)}</span></a></li>`).join('')}
</ul>
</details>`).join('\n')}
<a class="flex min-h-[44px] items-center gap-1.5 text-[13px] font-bold text-teal-700" href="/services/"><span>View all services</span>${arrow}</a>
</div>
${navLinks.map(([label, href]) => `<a class="mnav-link" href="${href}"${href === current ? ' aria-current="page"' : ''}>${label}</a>`).join('\n')}
<details class="group mnav-group"${inResources(current) ? ' open' : ''}>
<summary class="mnav-link justify-between cursor-pointer list-none"><span>Resources</span>${icon('expand_more', 'text-text-muted group-open:rotate-180 transition-transform')}</summary>
<ul class="pb-2 pl-4 text-[15px] font-medium text-text-secondary">
${resourceLinks.map(([label, href]) => `<li><a class="flex min-h-[44px] items-center" href="${href}"${href === current ? ' aria-current="page"' : ''}>${label}</a></li>`).join('')}
</ul>
</details>
<a class="mnav-link" href="${contactLink[1]}"${contactLink[1] === current ? ' aria-current="page"' : ''}>${contactLink[0]}</a>
</div>
${langSegmented(path, lang)}
<p class="mt-auto flex flex-wrap gap-x-6 pb-2 text-xs text-text-muted"><a class="inline-flex min-h-[44px] items-center hover:text-ink-950" href="/privacy-policy/">Privacy Policy</a><a class="inline-flex min-h-[44px] items-center hover:text-ink-950" href="/terms-and-conditions/">Terms &amp; Conditions</a></p>
<div class="mnav-actions">
<a class="flex min-h-[48px] items-center justify-center gap-2 rounded-btn border border-border-light bg-white text-sm font-bold text-ink-950" href="${PHONE_HREF}">${icon('call', 'text-[18px] text-teal-600')}<span>Call ${PHONE}</span></a>
<a class="brand-gradient-btn shrink-0 inline-flex min-h-[48px] items-center justify-center px-5 rounded-btn text-ink-950 font-bold text-xs tracking-wider uppercase shadow-sm" href="${bookHref(current)}">Book a Consultation</a>
</div>
</nav>
</div>`;

const footerLink = (label, href) => `<li><a class="footer-link inline-flex min-h-[44px] items-center text-sm text-white/75 hover:text-white transition-colors" href="${href}">${label}</a></li>`;
const footerHeading = (label) => `<h2 class="font-bold text-xs uppercase tracking-widest text-white">${label}</h2>
<span aria-hidden="true" class="block h-0.5 w-8 rounded-full brand-gradient-line"></span>`;
const footerContact = (name, content) => `<li class="flex items-start gap-3"><span class="footer-contact-icon">${icon(name, 'text-[18px]')}</span><div class="min-w-0 flex min-h-[40px] flex-wrap items-center gap-x-2">${content}</div></li>`;

// The sticky mobile call bar's «Book Consultation» link; `callBar: 'phone-only'` pages drop it. On a page with the
// booking card, site.js slides the bar away ([data-site-bar][data-off]) while the card is on screen.
const CALL_BAR_BOOK = '<a class="site-bar-book brand-gradient-btn" href="/contact-us/#book-consultation"><span class="site-bar-book-long">Book Consultation</span><span aria-hidden="true" class="site-bar-book-short">Book Now</span></a>';
// Phones: the accessibility settings open from the bar (the floating launchers are for 640 px and up). Module pages,
// which carry no widgets, drop it.
const BAR_A11Y = '<button aria-controls="a11y-panel" aria-expanded="false" aria-label="Accessibility settings" class="site-bar-call site-bar-a11y" data-fw-toggle id="a11y-bar-toggle" type="button"><span aria-hidden="true" class="material-symbols-outlined text-[22px]">accessibility_new</span></button>';

// ---------- Floating widgets: contact (left) and accessibility (right) ----------
// WhatsApp: wa.me link, opened in a new tab (the app on phones). Number set by Sebastian on 21-dic: (305) 244-4762,
// a different line from the office phone (786) 220-5838.
const WHATSAPP_NUMBER = '13052444762';
const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hi InterCredit Solution, I would like to ask about your services.')}`;
// WhatsApp glyph from Simple Icons (CC0), used only to link to WhatsApp.
const whatsappIcon = (classes = '') => `<svg aria-hidden="true" class="${classes}" fill="currentColor" focusable="false" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>`;
const BAR_WHATSAPP = `<a aria-label="Message us on WhatsApp (opens WhatsApp)" class="site-bar-call site-bar-wa" href="${WHATSAPP_HREF}" rel="noopener" target="_blank">${whatsappIcon('w-[22px] h-[22px]')}</a>`;

const contactOption = ({ href, title, text, glyph, extra = '', tone = '' }) => `<li><a class="fw-option${tone}" href="${href}"${extra}><span class="fw-option-icon">${glyph}</span><span class="fw-option-body"><span class="fw-option-title">${title}</span><span class="fw-option-text">${text}</span></span></a></li>`;
const A11Y_TOGGLES = [
  ['contrast', 'High contrast'], ['font', 'Readable font'], ['spacing', 'Text spacing'], ['links', 'Highlight links'],
  ['motion', 'Reduce motion'], ['focus', 'Stronger focus outline'], ['cursor', 'Large cursor'],
];
// Saved settings are applied in <head>, before the first paint (see A11Y_BOOT), so pages never flash.
const WIDGETS = `<!-- widgets:start -->
<div class="fw fw-contact" data-contact-widget>
<div aria-labelledby="contact-panel-title" class="fw-panel" data-fw-panel hidden id="contact-panel" role="dialog" tabindex="-1">
<div class="fw-head"><h2 class="fw-title" id="contact-panel-title">How can we help?</h2><button aria-label="Close" class="fw-close" data-fw-close type="button">${icon('close', 'text-[22px]')}</button></div>
<ul class="fw-list">
${contactOption({ href: '/contact-us/#book-consultation', title: 'Book a Consultation', text: 'Choose a day and time that works for you.', glyph: icon('calendar_month', 'text-[22px]'), tone: ' fw-option-primary' })}
${contactOption({ href: PHONE_HREF, title: 'Call Us Now', text: `Speak with our team: ${PHONE}`, glyph: icon('call', 'text-[22px]') })}
${contactOption({ href: WHATSAPP_HREF, title: 'Send WhatsApp', text: 'Start a conversation with our team.', glyph: whatsappIcon('w-[22px] h-[22px]'), extra: ' rel="noopener" target="_blank"', tone: ' fw-option-wa' })}
</ul>
<p class="fw-foot">${HOURS}</p>
</div>
<button aria-controls="contact-panel" aria-expanded="false" class="fw-launcher fw-launcher-contact" data-fw-toggle id="contact-widget-toggle" type="button">${icon('forum', 'text-[22px]')}<span>Contact us</span></button>
</div>
<div class="fw fw-a11y">
<div aria-describedby="a11y-panel-desc" aria-labelledby="a11y-panel-title" class="fw-panel" data-fw-panel hidden id="a11y-panel" role="dialog" tabindex="-1">
<div class="fw-head"><div><h2 class="fw-title" id="a11y-panel-title">Accessibility settings</h2><p class="fw-desc" id="a11y-panel-desc">Adjust how this site looks and moves for you.</p></div><button aria-label="Close" class="fw-close" data-fw-close type="button">${icon('close', 'text-[22px]')}</button></div>
<div class="a11y-row"><span id="a11y-size-label">Text size</span><div aria-labelledby="a11y-size-label" class="a11y-stepper" role="group"><button aria-label="Decrease text size" data-a11y-size="-10" type="button">${icon('remove', 'text-[20px]')}</button><output aria-live="polite" data-a11y-size-value>100%</output><button aria-label="Increase text size" data-a11y-size="10" type="button">${icon('add', 'text-[20px]')}</button></div></div>
${A11Y_TOGGLES.map(([key, label]) => `<label class="a11y-row"><span>${label}</span><input class="a11y-switch" data-a11y="${key}" role="switch" type="checkbox"/></label>`).join('\n')}
<div class="a11y-actions"><button class="a11y-reset" data-a11y-reset type="button">Reset settings</button></div>
<p class="fw-foot">Saved on this device only. Need help with this site? Call <a href="${PHONE_HREF}">${PHONE}</a>.</p>
</div>
<button aria-controls="a11y-panel" aria-expanded="false" aria-label="Accessibility settings" class="fw-launcher fw-launcher-a11y" data-fw-toggle id="a11y-widget-toggle" type="button">${icon('accessibility_new', 'text-[26px]')}</button>
</div>
<div class="fw-backdrop" data-fw-backdrop hidden></div>
<script src="/assets/widgets.js?v=@@ASSET_VERSION@@" defer></script>
<!-- widgets:end -->`;
// Runs first in <head>: applies the visitor's saved accessibility settings to <html> before the page paints. With
// «Reduce motion» on, every script that asks for prefers-reduced-motion is told yes (hero video, reveals, artwork).
const A11Y_BOOT = `<script data-a11y-boot>(function(){try{var s=JSON.parse(localStorage.getItem('ic_a11y_v1')||'{}'),d=document.documentElement;for(var k in s){if(k==='size'){if(s.size>100&&s.size<=150)d.style.fontSize=s.size+'%'}else if(s[k]&&/^[a-z]+$/.test(k))d.classList.add('a11y-'+k)}if(s.motion){var mm=window.matchMedia.bind(window),no=function(){};window.matchMedia=function(q){return /prefers-reduced-motion:\\s*reduce/.test(q)?{matches:true,media:q,onchange:null,addEventListener:no,removeEventListener:no,addListener:no,removeListener:no,dispatchEvent:function(){return false}}:mm(q)}}}catch(e){}})();</script>`;

const footer = `
<footer class="site-footer relative w-full overflow-hidden bg-ink-900 text-white/80 pb-12 text-xs">
<div aria-hidden="true" class="h-1 brand-gradient-line"></div>
<span aria-hidden="true" class="footer-glow footer-glow-blue"></span>
<span aria-hidden="true" class="footer-glow footer-glow-green"></span>
<div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-x-10 gap-y-12 pb-12">
<div class="md:col-span-2 lg:col-span-5 space-y-6">
<a class="footer-logo" href="/" aria-label="InterCredit Solution home"><img alt="InterCredit Solution" height="127" loading="lazy" src="/assets/intercredit-logo.svg" width="180"/></a>
<p class="text-sm text-white/70 leading-relaxed max-w-sm">Personalized credit and financial guidance for people who want a clearer path through credit, debt, protection, and U.S. credit-building decisions.</p>
<ul class="space-y-3 text-sm text-white/80">
${footerContact('location_on', `<a class="inline-flex min-h-[44px] items-center hover:text-white transition-colors" href="${DIRECTIONS_HREF}" rel="noopener" target="_blank">${ADDRESS}</a>`)}
${footerContact('call', `<a class="inline-flex min-h-[44px] items-center font-bold text-white hover:text-green-400 transition-colors" href="${PHONE_HREF}">${PHONE}</a><span aria-hidden="true" class="text-white/30">•</span><a class="inline-flex min-h-[44px] items-center font-bold text-white hover:text-green-400 transition-colors" href="${TOLL_FREE_HREF}">${TOLL_FREE}</a>`)}
${footerContact('mail', `<a class="inline-flex min-h-[44px] items-center break-all hover:text-white transition-colors" href="mailto:${EMAIL}">${EMAIL}</a>`)}
${footerContact('schedule', `<span>${HOURS}</span>`)}
</ul>
${googleBadge({ href: reviewsData.profileUrl })}
</div>
<div class="lg:col-span-3 space-y-3">
${footerHeading('Solutions')}
<ul>${chapters.map((chapter) => footerLink(esc(chapter.name), `/services/#${chapter.id}`)).join('')}</ul>
</div>
<div class="lg:col-span-2 space-y-3">
${footerHeading('Company')}
<ul>${footerLink('About &amp; Leadership', '/about-us/')}${footerLink('Client Reviews', '/reviews/')}${footerLink('Media Appearances', '/about-us/#media')}${footerLink('Contact Us', '/contact-us/')}</ul>
</div>
<div class="lg:col-span-2 space-y-3">
${footerHeading('Resources &amp; Legal')}
<ul>${footerLink('FAQ', '/#faq')}${footerLink('Privacy Policy', '/privacy-policy/')}${footerLink('Terms &amp; Conditions', '/terms-and-conditions/')}<li><button class="footer-link inline-flex min-h-[44px] items-center text-sm text-white/75 hover:text-white transition-colors" data-consent-open type="button">Cookie settings</button></li>${footerLink('Team login', '/admin/')}</ul>
</div>
</div>
<div class="pt-8 border-t border-border-dark flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-white/60">
<p class="md:shrink-0 leading-relaxed">© 2026 InterCredit Solution. All rights reserved. <span aria-hidden="true" class="mx-1 text-white/30">|</span> <span class="whitespace-nowrap">Developed by <a class="font-bold underline-offset-4 hover:underline py-3" style="color:var(--ic-brand-green)" href="https://www.senaviacorp.com/" rel="noopener" target="_blank">Senavia Corp.</a></span></p>
<p class="max-w-xl text-left md:text-right leading-relaxed">Outcomes depend on individual client profiles and other factors outside InterCredit's control. No credit score increases or removals are guaranteed.</p>
</div>
</div>
</footer>
<div class="fixed bottom-0 inset-x-0 z-50 site-bar sm:hidden" data-site-bar>
<a class="site-bar-call" href="${PHONE_HREF}" aria-label="Call ${PHONE}">${icon('call', 'text-[20px]')}</a>
${BAR_WHATSAPP}
${CALL_BAR_BOOK}
${BAR_A11Y}
</div>`;

// UserWay (client account PIK3aqaQIW) was replaced by the site's own accessibility panel (WIDGETS); the build
// removes its script from the homepage.

// ---------- Analytics: GA4 through Google Tag Manager (docs/analytics-search-console/) ----------
// One container, GTM-MPLLV5F6 (account «Intercredit Solution»); its Google tag sends to GA4 G-1G52C47BTK. Not installed:
// GTM-PSCDNZ88, the Google-tag container GA4 created for that stream (installing both would double every page_view).
// The snippet runs first in <head>: Consent Mode defaults (advertising always denied, analytics denied until the visitor
// accepts), the page context, and a loader that fetches gtm.js only after consent, only on the production host (or a
// preview with ?ic_analytics=preview, kept for the tab in sessionStorage). No <noscript> iframe: without JavaScript there
// is no consent, so nothing loads. Pages that carry a module (the manage page keeps a bearer token) get none of this.
const SITE_ORIGIN = 'https://www.intercreditsolution.com';
const GTM_ID = 'GTM-MPLLV5F6';
const pageTypeOf = (file) => {
  // A Spanish page reports the type of its English pair; the language goes in its own field.
  const pair = alternatesOf(urlPathOf(file));
  const path = pair ? fileOf(pair.en) : file;
  if (path === 'index.html') return 'home';
  if (path === '404.html') return 'not_found';
  if (path === 'services/index.html') return 'services_index';
  if (path.startsWith('services/')) return 'service';
  return { 'about-us/index.html': 'about', 'contact-us/index.html': 'contact', 'reviews/index.html': 'reviews',
    'privacy-policy/index.html': 'legal', 'terms-and-conditions/index.html': 'legal' }[path] || 'other';
};
const urlPathOf = (path) => (path === 'index.html' ? '/' : `/${path.replace(/index\.html$/, '')}`);
const fileOf = (url) => (url === '/' ? 'index.html' : `${url.slice(1)}index.html`);
// hreflang: only pages whose pair was actually built announce it (both directions), plus x-default → English.
const builtEs = () => new Set(Object.keys(esPages).map(urlPathOf));
const alternateLinks = (url, tag) => {
  const pair = alternatesOf(url);
  if (!pair || !builtEs().has(pair.es)) return '';
  return [['en', pair.en], ['es', pair.es], ['x-default', pair.en]].map(([lang, href]) => tag(lang, `${SITE_ORIGIN}${href}`)).join('');
};
const analyticsHead = (path) => `<script>
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
(function(){var s=null;try{s=localStorage.getItem('ic_consent_v1')}catch(e){}
var prod=location.hostname==='www.intercreditsolution.com',dbg=false;
try{if(/[?&]ic_analytics=preview\\b/.test(location.search))sessionStorage.setItem('ic_analytics','preview');dbg=sessionStorage.getItem('ic_analytics')==='preview'}catch(e){}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:s==='granted'?'granted':'denied',functionality_storage:'denied',personalization_storage:'denied',security_storage:'granted'});
gtag('set','ads_data_redaction',true);
dataLayer.push({page_type:'${pageTypeOf(path)}',language:document.documentElement.lang||'en',site_env:prod?'production':'preview'});
var ia=window.icAnalytics={id:'${GTM_ID}',enabled:prod||dbg,loaded:false,load:function(){if(ia.loaded||!ia.enabled)return;ia.loaded=true;
dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});var j=document.createElement('script');j.async=true;
j.src='https://www.googletagmanager.com/gtm.js?id='+ia.id;document.head.appendChild(j)}};
if(s==='granted')ia.load();})();
</script>`;
const CONSENT_BANNER = `<!-- consent:start -->
<div class="consent-banner" data-consent-banner hidden role="region" aria-label="Cookie preferences">
<p>We use Google Analytics cookies to understand how visitors use this site, only if you allow it. We do not use advertising cookies. <a href="/privacy-policy/">Privacy Policy</a></p>
<div class="consent-actions"><button class="consent-btn consent-btn-primary" data-consent-accept type="button">Allow analytics</button><button class="consent-btn" data-consent-decline type="button">Decline</button></div>
</div>
<!-- consent:end -->`;
// Indexable pages get a canonical URL on www (the host every other variant redirects to) and go in the sitemap.
const withAnalytics = (path, html) => {
  const indexable = !/<meta content="noindex[^"]*" name="robots"\/>/.test(html);
  const canonical = indexable ? `\n<link href="${SITE_ORIGIN}${urlPathOf(path)}" rel="canonical"/>\n<meta content="${SITE_ORIGIN}${urlPathOf(path)}" property="og:url"/>` : '';
  let out = html.replace(/<script data-a11y-boot>.*?<\/script>\n/, '').replace(/\n<link href="[^"]*" hreflang="[^"]*" rel="alternate"\/>/g, '').replace(/\n<meta content="[a-z]{2}_US" property="og:locale(?::alternate)?"\/>/g, '').replace(/\n<link href="https:\/\/www\.intercreditsolution\.com[^"]*" rel="canonical"\/>\n<meta content="[^"]*" property="og:url"\/>/, '');
  out = out.replace(/<script>\nwindow\.dataLayer=[\s\S]*?<\/script>\n/, '').replace(/\n<!-- consent:start -->[\s\S]*?<!-- consent:end -->/, '')
    .replace(/\n<script src="\/assets\/analytics\.js[^"]*" defer><\/script>/, '');
  const alternates = indexable ? alternateLinks(urlPathOf(path), (lang, href) => `\n<link href="${href}" hreflang="${lang}" rel="alternate"/>`) : '';
  const locale = alternates ? `\n<meta content="${path.startsWith('es/') ? 'es_US' : 'en_US'}" property="og:locale"/>\n<meta content="${path.startsWith('es/') ? 'en_US' : 'es_US'}" property="og:locale:alternate"/>` : '';
  out = out.replace(/(<meta content="width=device-width, initial-scale=1\.0" name="viewport"\/>)/, `$1${canonical}${alternates}${locale}`);
  // Module pages load no analytics, so their footer has no «Cookie settings» button to open a banner that is not there.
  if (out.includes('type="module"')) return out.replace(BAR_A11Y, '').replace(/<li><button [^>]*data-consent-open[^>]*>Cookie settings<\/button><\/li>/, '');
  out = out.replace(/(<meta charset="utf-8"\/>\n)/, `$1${analyticsHead(path)}\n${A11Y_BOOT}\n`);
  out = out.replace(/(<script src="\.?\/assets\/site\.js[^"]*" defer><\/script>)/, `$1\n<script src="/assets/analytics.js?v=${ASSET_VERSION}" defer></script>`);
  const banner = path.startsWith('es/') ? toSpanish(CONSENT_BANNER) : CONSENT_BANNER;
  return out.replace('</body>', `${banner}\n</body>`);
};

// Cache-buster for site.css / site.js: browsers keep unversioned assets, so a returning visitor would run
// new markup with old behaviour. ponytail: build timestamp; switch to content hashes if builds must be reproducible.
const ASSET_VERSION = Date.now().toString(36);

const FONT_ICONS = '@@ICON_FONT@@';

// `module`: a page script that is the only script after the shared ones: a module page loads NO third-party script
// (no UserWay), because the manage page keeps a bearer token in memory. `callBar: 'phone-only'`: the sticky mobile
// bar keeps the phone button and drops «Book Consultation» (the manage page already offers it where it applies).
const page = ({ title, description, current = '', path = current, lang = 'en', robots = '', module = '', callBar = '', head = '', body }) => `<!DOCTYPE html>
<html class="scroll-smooth" lang="${lang}"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>${title}</title>
<meta content="${description}" name="description"/>${robots ? `\n<meta content="${robots}" name="robots"/>` : ''}
<link href="/assets/favicon.png" rel="icon" type="image/png"/>
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&amp;family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400;1,6..72,500&amp;display=swap" rel="stylesheet"/>
<link href="${FONT_ICONS}" rel="stylesheet"/>
<link rel="stylesheet" href="/assets/site.css?v=${ASSET_VERSION}"/>
<link rel="stylesheet" href="/assets/motion.css"/>
<script src="/assets/motion.js" defer></script>
<script src="/assets/site.js?v=${ASSET_VERSION}" defer></script>${head}
</head>
<body class="bg-porcelain-50 font-sans text-text-primary antialiased selection:bg-teal-500 selection:text-white">
${header(current, path, lang)}
<main id="main-content">
${body}
</main>
${callBar === 'phone-only' ? footer.replace(CALL_BAR_BOOK, '') : footer}
${module ? `<script type="module" src="${module}?v=${ASSET_VERSION}"></script>` : WIDGETS}
</body></html>
`;

// ---------- Pages ----------

const serviceCard = (service) => `<a data-reveal="rise" class="group flex flex-col gap-4 p-6 rounded-card bg-white border border-border-light shadow-sm hover:border-teal-500/50 hover:shadow-md transition-all" href="/services/${service.slug}/">
${svcTile(service.slug)}
<span class="space-y-2">
<span class="block font-bold text-base text-ink-950">${esc(service.name)}</span>
<span class="block text-sm text-text-secondary leading-relaxed">${esc(service.intro)}</span>
</span>
<span class="mt-auto inline-flex items-center gap-1.5 font-bold text-xs uppercase tracking-wider text-teal-600 group-hover:text-green-600 transition-colors">View service ${arrow}</span>
</a>`;

const segmentBand = (segment) => `
<section class="w-full bg-ink-950 text-white py-16 lg:py-24">
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
<div data-reveal="fade" class="lg:col-span-7">${youtubeCard(segment.id, segment.title, `Play video: ${segment.title}`).replace('border-border-light', 'border-border-dark')}</div>
<div class="lg:col-span-5 space-y-4">
${eyebrow(`ON DESPIERTA AMÉRICA (UNIVISION) · ${segment.year}`, true)}
<h2 class="text-2xl sm:text-3xl font-bold text-white leading-tight" lang="es">${segment.title}</h2>
<p class="text-sm text-white/70 leading-relaxed">A Despierta América segment with Jessica Sotolongo on this topic: ${segment.topic.charAt(0).toLowerCase()}${segment.topic.slice(1)}. The segment is in Spanish.</p>
<a class="inline-flex items-center gap-1.5 font-bold text-xs uppercase tracking-wider text-green-400 hover:text-white transition-colors py-3.5 -my-3.5" href="/about-us/#media"><span>More media appearances</span>${arrow}</a>
</div>
</div>
</div>
</section>`;

const stageText = [
  'Review your goals, credit context, debt situation, and relevant information before deciding what to address.',
  'Identify eligible inaccurate, outdated, or inconsistent credit information that may need review or updating.',
  'Explore appropriate options for eligible debt and collection challenges, including negotiation when applicable.',
  'Use monitoring, fraud-related support, education, and better habits to reduce uncertainty around your profile.',
  'Build stronger credit history and financial habits that can support future financial goals and financing.',
];
// Illustrative image for each service's place in the journey (image bank; nobody shown is presented as a client or team member).
const stagePhotoAlt = {
  'credit-repair': 'A hand filling in a printed credit score form beside a calculator',
  'update-personal-information-in-credit-bureaus': 'Printed credit card application documents and a card on a wooden desk',
  'add-existing-credit-cards-to-credit-history': 'A printed credit card agreement on a desk',
  'debts-negotiation': 'A handshake over signed documents',
  'negotiation-of-collection-accounts-in-court': 'Two people reviewing a printed report at a marble table',
  'corporate-credit-counseling': 'Three people in a business meeting at an office table',
  'credit-monitoring-report': 'A person at a keyboard with a credit check screen on the monitor',
  'fraud-alert-system': 'Hands holding a phone and a payment card',
  'establishing-credit-for-foreign-investors': 'An advisor talking with a couple at a table with a bay skyline behind them',
};
const brandMix = (t) => `#${[[0x20, 0x9e], [0xb4, 0xb3], [0xe5, 0x42]].map(([from, to]) => Math.round(from + (to - from) * t).toString(16).padStart(2, '0')).join('')}`;

// Vertical journey: every stage is listed; the one this service belongs to opens with its description.
const journeyTimeline = (active) => `<ol class="relative space-y-3">
<span aria-hidden="true" class="absolute left-[23px] top-6 bottom-6 w-0.5 brand-gradient-line-vertical"></span>
${stages.map((stage, index) => (index === active
    ? `<li aria-current="step" class="relative flex items-start gap-4 p-4 -ml-0 rounded-card bg-white border border-border-light shadow-md">
<span class="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-4 bg-ink-950 text-white font-extrabold text-sm shadow-lg -ml-[3px]" style="border-color:${brandMix(index / 4)}">0${index + 1}</span>
<div class="space-y-1 pt-0.5"><p class="text-[10px] font-bold uppercase tracking-wider text-teal-600">This service · Stage 0${index + 1}</p><h3 class="font-bold text-lg text-ink-950">${stage}</h3><p class="text-sm text-text-secondary leading-relaxed">${stageText[index]}</p></div>
</li>`
    : `<li class="relative flex items-center gap-4 pl-[5px] py-1">
<span class="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 bg-white text-text-muted font-bold text-xs" style="border-color:${brandMix(index / 4)}">0${index + 1}</span>
<span class="pl-[3px] text-sm font-semibold text-text-secondary">${stage}</span>
</li>`)).join('\n')}
</ol>`;

// «At a glance» moved out of heroes that carry an artwork: «Solution area» repeats the eyebrow and
// «Journey stage» the journey section below, so only the first step and the format stay, as one line. Inline SVG icons: the icon font
// draws its ligature names as text until it loads, which re-wrapped this line and shifted the hero.
const heroMeta = () => `<p class="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-sm text-white/75"><span class="inline-flex items-center gap-2"><span class="text-[18px] text-green-400">${decorativeIcon('calendar')}</span><span><span class="font-semibold text-white">First step:</span> a 15, 30 or 60-minute consultation</span></span><span class="inline-flex items-center gap-2"><span class="text-[18px] text-green-400">${decorativeIcon('pin')}</span><span>In person &amp; remote</span></span></p>`;

// Master Service Template (docs/service-experience/): opt-in per service. A service with a content module whose
// designVariant is 'master-v1' renders with the new template; every other service keeps the layout below unchanged.
const templateUi = () => ({ hero, heroMeta, primaryButton, callButton, bookingCard, googleBadge, youtubeCard, icon, svcIcon,
  chapters, services, segments, stages, stageText, artworks, serviceHeroArtwork, PHONE, PHONE_HREF, SITE_ORIGIN });

const servicePage = (service) => {
  const content = serviceContent(service.slug, { services, segments, artworkKeys: Object.keys(artworks) });
  if (content?.designVariant === 'master-v1') {
    const master = renderMasterService({ service, content, ui: templateUi(), assetVersion: ASSET_VERSION });
    return page({ ...master, current: '/services/', path: `/services/${service.slug}/` });
  }
  const chapter = chapters[service.chapter];
  const artwork = artworks[service.slug];
  const related = services.filter((other) => other !== service && other.chapter === service.chapter)
    .concat(services.filter((other) => other.chapter !== service.chapter)).slice(0, 3);
  return page({
    title: `${esc(service.name)} — InterCredit Solution`,
    description: esc(`${service.intro} Personalized guidance from InterCredit Solution in Miami. Start with a consultation.`),
    current: '/services/',
    path: `/services/${service.slug}/`,
    head: artwork ? `\n<link rel="stylesheet" href="/assets/artwork.css?v=${ASSET_VERSION}"/>\n<link rel="preload" as="image" href="${artwork.human.src}" imagesrcset="${artwork.human.srcset}" imagesizes="${artwork.human.sizes}" type="image/webp"/>\n<script src="/assets/artwork.js?v=${ASSET_VERSION}" defer></script>` : '',
    body: `${hero({
      trail: [['Home', '/'], ['Services', '/services/'], [esc(service.name)]],
      label: `CHAPTER ${chapter.n} • ${esc(chapter.name).toUpperCase()}`,
      title: `<span class="flex items-center gap-4">${svcIcon(service.slug, 'svc-icon-light text-[0.9em]')}<span>${esc(service.name)}</span></span>`,
      lead: esc(service.intro),
      actions: `${primaryButton('Book a Consultation')}${callButton(true)}`,
      background: `/assets/service-hero-${service.slug}.jpg`,
      artwork: artwork ? serviceHeroArtwork(artwork) : '',
      meta: artwork ? heroMeta() : '',
      aside: artwork ? '' : `<div class="rounded-card-lg border border-white/20 bg-white/95 p-6 text-text-primary shadow-2xl space-y-4">
<div class="flex items-center gap-4">${svcTile(service.slug)}<p class="font-bold text-sm text-ink-950">At a glance</p></div>
<dl class="divide-y divide-border-light text-sm">
<div class="flex justify-between gap-4 py-3"><dt class="text-text-muted">Solution area</dt><dd class="font-semibold text-right">${esc(chapter.name)}</dd></div>
<div class="flex justify-between gap-4 py-3"><dt class="text-text-muted">Journey stage</dt><dd class="font-semibold text-right">0${service.stage + 1} · ${stages[service.stage]}</dd></div>
<div class="flex justify-between gap-4 py-3"><dt class="text-text-muted">First step</dt><dd class="font-semibold text-right">Consultation (15, 30 or 60 min)</dd></div>
<div class="flex justify-between gap-4 py-3"><dt class="text-text-muted">Format</dt><dd class="font-semibold text-right">In person &amp; remote</dd></div>
</dl>
</div>`,
    })}
<section class="w-full bg-porcelain-50 py-20 lg:py-28">
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
<div class="lg:col-span-7 space-y-6">
${sectionIntro('WHAT THIS SERVICE COVERS', 'What we help you with.')}
<p class="max-w-prose text-base text-text-secondary leading-relaxed">${esc(service.body)}</p>
<div class="p-4 rounded-btn bg-white border-l-4 border-l-teal-500 border border-border-light shadow-sm max-w-prose">
<p class="text-xs font-semibold text-text-primary">Scope, timing and fees depend on your individual situation. No specific score increase, approval, deletion, settlement, or timeline is guaranteed.</p>
</div>
</div>
<div class="lg:col-span-5 space-y-6">
${framed(servicePhotos[service.slug][0], servicePhotos[service.slug][1], servicePhotos[service.slug][2] ? { width: servicePhotos[service.slug][2], height: servicePhotos[service.slug][3], aspect: servicePhotos[service.slug][3] / servicePhotos[service.slug][2] > 0.6 ? 'aspect-[4/3]' : 'aspect-video' } : {})}
<div data-reveal="rise" class="p-8 rounded-card-lg bg-white border border-border-light shadow-sm space-y-4">
<h3 class="font-bold text-base text-ink-950">Situations where this may apply</h3>
<ul class="space-y-3 text-sm text-text-secondary">
${service.scenarios.map((scenario) => `<li class="flex items-start gap-3">${icon('check_circle', 'text-[20px] text-teal-600')}<span>${esc(scenario)}</span></li>`).join('\n')}
</ul>
<p class="text-xs text-text-muted">Not sure this is your case? The consultation is designed to clarify which options are relevant.</p>
</div>
</div>
</div>
<div class="booking-wrap mt-12 lg:mt-16">
${bookingCard()}
</div>
</div>
</section>
${service.slug in serviceSegments ? segmentBand(segments[serviceSegments[service.slug]]) : ''}
${approachSection()}
<section class="w-full bg-white border-y border-border-light py-20 lg:py-28">
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
<figure data-reveal="fade" class="photo-offset lg:col-span-6">
<span aria-hidden="true" class="photo-offset-frame"></span>
<div class="relative rounded-card-lg overflow-hidden border border-border-light bg-white shadow-xl aspect-[4/3]">
<img alt="${stagePhotoAlt[service.slug]}" class="w-full h-full object-cover" decoding="async" height="900" loading="lazy" sizes="(min-width: 1024px) 45vw, 100vw" src="/assets/stage-${service.slug}.jpg" srcset="/assets/stage-${service.slug}-600.jpg 600w, /assets/stage-${service.slug}.jpg 1200w" width="1200"/>
<figcaption class="absolute left-4 bottom-4 inline-flex items-center gap-3 rounded-full bg-ink-950/90 pl-2 pr-4 py-2 text-white shadow-lg backdrop-blur-md">${svcIcon(service.slug, 'svc-icon-light text-[18px] ml-2')}<span class="text-xs font-bold uppercase tracking-wider">Stage 0${service.stage + 1} · ${stages[service.stage]}</span></figcaption>
</div>
</figure>
<div class="lg:col-span-6 space-y-8">
${sectionIntro('A CLEARER FINANCIAL PATH', `Where this fits: stage 0${service.stage + 1}, ${stages[service.stage]}.`, 'Not every client follows the same route. Your path may begin at any stage, and scope is tailored to your specific situation.')}
${journeyTimeline(service.stage)}
${textLink('See the full journey', '/#financial-journey')}
</div>
</div>
</div>
</section>
${faqSection(faqs.slice(0, 4))}
<section class="w-full bg-paper-100 py-20 lg:py-28">
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
<div class="flex flex-col sm:flex-row sm:items-end justify-between gap-6">${sectionIntro('RELATED SERVICES', 'Other ways InterCredit can help.')}${textLink('All services', '/services/')}</div>
<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
${related.map(serviceCard).join('\n')}
</div>
</div>
</section>
${closingCta()}`,
  });
};

const servicesIndex = page({
  title: 'Services — InterCredit Solution',
  description: 'Nine credit and debt services organized around four goals: improve your credit, resolve debt, protect your profile, and build credit in the U.S.',
  current: '/services/',
  body: `${hero({ motion: true,
    trail: [['Home', '/'], ['Services']],
    label: 'SOLUTIONS DIRECTORY',
    title: 'Solutions organized around <span class="font-serif-italic font-normal brand-gradient-text">what you actually need</span>.',
    lead: 'You do not need to know the official name of the service you need. Choose the situation that sounds closest to yours and explore the most relevant options.',
    actions: `${primaryButton('Book a Consultation')}${callButton(true)}`,
    aside: heroPhoto('photo-1618', 'A consultation in progress in one of the InterCredit offices in Miami'),
  })}
${chapters.map((chapter, index) => `<section class="w-full ${index % 2 ? 'bg-white border-y border-border-light' : 'bg-porcelain-50'} py-16 lg:py-24" id="${chapter.id}">
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
${sectionIntro(`CHAPTER ${chapter.n}`, esc(chapter.name), chapter.blurb)}
<div data-reveal-group class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
${services.filter((service) => service.chapter === index).map(serviceCard).join('\n')}
</div>
</div>
</section>`).join('\n')}
${closingCta('Not sure where you fit? Start with a conversation.')}`,
});

const about = page({
  title: 'About Us — InterCredit Solution',
  description: 'Meet InterCredit Solution: a Miami-based team led by Jessica Sotolongo that provides personalized credit and debt guidance.',
  current: '/about-us/',
  body: `${hero({ motion: true,
    trail: [['Home', '/'], ['About Us']],
    label: 'ABOUT INTERCREDIT',
    title: 'Your goal is <span class="font-serif-italic font-normal brand-gradient-text">our mission</span>.',
    lead: 'InterCredit Solution is a Miami-based team that helps people understand their credit, work through debt challenges, and plan a path built around their goals. We look at the main aspects of your finances, offer a tailored plan, and guide you through each step.',
    actions: `${primaryButton('Book a Consultation')}<a class="inline-flex items-center justify-center gap-2 rounded-btn border border-white/30 bg-white/95 px-6 py-4 text-sm font-bold text-text-primary shadow-sm transition-colors hover:bg-white" href="/services/"><span>Explore Our Services</span>${icon('arrow_forward', 'icon-nudge text-[18px] text-teal-700')}</a>`,
    aside: `<figure class="rounded-card-lg overflow-hidden border border-white/20 bg-ink-900 shadow-2xl"><img alt="The InterCredit Solution team at the Miami office" class="w-full h-auto" fetchpriority="high" height="833" src="/assets/team-office.jpg" width="1250"/></figure>`,
  })}
<section class="w-full bg-porcelain-50 py-20 lg:py-28">
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div data-reveal-group class="grid grid-cols-1 md:grid-cols-2 gap-6">
<div data-reveal="rise" class="p-8 rounded-card-lg bg-white border border-border-light shadow-sm space-y-3 relative overflow-hidden">
<div class="absolute top-0 left-0 w-full h-1 brand-gradient-line"></div>
<span class="service-icon" aria-hidden="true"><span aria-hidden="true" class="svc-icon" style="--icon:url('/assets/icons/benefit-handshake.svg')"></span></span>
<h2 class="text-2xl font-bold text-ink-950">Our Mission</h2>
<p class="text-sm text-text-secondary leading-relaxed">At InterCredit Solution, our mission is to empower individuals and families to take control of their financial future. Through personalized credit solutions and expert guidance, we help our clients build healthy financial habits and work through challenges. We are committed to delivering trusted support with integrity, dedication, and a focus on long-term success for every client we serve.</p>
</div>
<div data-reveal="rise" class="p-8 rounded-card-lg bg-white border border-border-light shadow-sm space-y-3 relative overflow-hidden">
<div class="absolute top-0 left-0 w-full h-1 brand-gradient-line"></div>
<span class="service-icon" aria-hidden="true"><span aria-hidden="true" class="svc-icon" style="--icon:url('/assets/icons/benefit-idea.svg')"></span></span>
<h2 class="text-2xl font-bold text-ink-950">Our Vision</h2>
<p class="text-sm text-text-secondary leading-relaxed">Our vision is to be a leading force in transforming the way people manage their credit and finances. We aim to create a world where everyone has access to the knowledge, tools, and support needed to build a strong financial foundation, free from the burden of debt and uncertainty.</p>
</div>
</div>
<div class="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
<div class="md:col-span-2">${framed('photo-1620', 'Jessica Sotolongo in a consultation in her office, seen from across the room')}</div>
<div class="grid grid-cols-2 md:grid-cols-1 gap-6">
${framed('photo-1657', 'The InterCredit front desk, with team members working beneath the tree mural')}
${framed('photo-1605', 'A consultation seen from behind Jessica Sotolongo, facing two visitors')}
</div>
</div>
</div>
</section>
<section class="w-full bg-paper-100 py-20 lg:py-28" id="founder">
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
<div class="lg:col-span-5">
<div class="rounded-hero overflow-hidden shadow-2xl bg-white border border-border-light aspect-[3/4]"><img alt="Jessica Sotolongo at her desk in the InterCredit office" class="w-full h-full object-cover" decoding="async" height="1600" loading="lazy" src="/assets/jessica-at-desk.jpg" width="1200"/></div>
</div>
<div class="lg:col-span-7 flex flex-col space-y-6">
<div data-reveal-group="sequence" class="space-y-3">
${reveal(eyebrow('LEADERSHIP &amp; PHILOSOPHY'), 'subtle')}
<h2 data-reveal="editorial" class="text-3xl sm:text-4xl font-bold text-ink-950 leading-tight">Financial guidance is better when you know who is behind it.</h2>
</div>
<div class="p-6 rounded-card bg-white border border-border-light shadow-sm">
<p class="font-serif-italic text-lg sm:text-xl text-ink-950 leading-relaxed">The first step is understanding what is actually holding you back — then building a strategy around your situation, not someone else’s.</p>
<p class="font-bold text-sm text-ink-950 mt-4">Jessica Sotolongo</p>
<p class="text-xs text-text-muted">Founder &amp; CEO, InterCredit Solution</p>
</div>
<div class="max-w-prose text-sm text-text-secondary space-y-4 leading-relaxed">
<p>Jessica leads InterCredit with a focus on helping individuals, couples and families build a healthier relationship with credit. Her approach combines personalized guidance with practical financial education.</p>
<p>Through financial advice and comprehensive solutions, her work covers credit, protection against fraud, debt negotiation, and the basic knowledge people need to avoid risks and move forward.</p>
</div>
</div>
</div>
</div>
</section>
<section class="w-full bg-ink-950 text-white py-20 lg:py-28 relative overflow-hidden" id="media">
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
${sectionIntro('FEATURED ON UNIVISION / DESPIERTA AMÉRICA', 'Sharing credit guidance with national Spanish-language audiences.', 'Jessica Sotolongo has appeared on Despierta América in segments about debt, credit scores, credit cards and protecting your credit. Watch them here.', true)}
<div data-video-set class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
<div class="lg:col-span-8 space-y-4">
${youtubeCard(segments[0].id, segments[0].title, `Play video: ${segments[0].title}`).replace('border-border-light', 'border-border-dark')}
<div class="space-y-1">
<p data-video-meta class="text-xs font-bold uppercase tracking-widest text-green-400">${segmentMeta(segments[0])}</p>
<h3 data-video-title aria-live="polite" class="text-xl font-bold text-white" lang="es">${segments[0].title}</h3>
<a data-video-link class="inline-block py-3.5 -my-1 text-sm text-white/80 underline underline-offset-4 hover:text-white transition-colors" href="https://www.youtube.com/watch?v=${segments[0].id}" rel="noopener" target="_blank">Watch on the Despierta América channel</a>
</div>
</div>
<ul class="lg:col-span-4 space-y-3" aria-label="Choose a segment">
${segments.map((segment, index) => `<li><button type="button" class="video-choice" data-video-choice data-id="${segment.id}" data-title="${segment.title}" data-meta="${segmentMeta(segment)}" aria-pressed="${index === 0}"><img alt="" decoding="async" height="360" loading="lazy" src="https://i.ytimg.com/vi/${segment.id}/hqdefault.jpg" width="480"/><span><span class="block text-sm font-bold text-white">${segment.topic}</span><span class="block text-xs text-white/60">${segment.year} · In Spanish</span></span></button></li>`).join('\n')}
</ul>
</div>
<ul data-reveal-group class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 ">
${[['gallery-8', 'Jessica Sotolongo on the Despierta América set during a back-to-school segment'], ['gallery-13', 'Jessica Sotolongo with a host on a television studio set'], ['gallery-10', 'Jessica Sotolongo with two television hosts'], ['gallery-16', 'Jessica Sotolongo hosting a Facebook Live broadcast'], ['office-magazine', 'A magazine cover featuring Jessica Sotolongo, displayed at the office', 1280, 720]].map(([file, alt, width = 850, height = 637]) => `<li data-reveal="rise" class="rounded-card overflow-hidden border border-border-dark bg-ink-900 aspect-[4/3]">${photo(file, alt, { width, height })}</li>`).join('\n')}
</ul>
</div>
</section>
<section class="w-full bg-white py-20 lg:py-28 border-b border-border-light" id="team">
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
${sectionIntro('MEET OUR TEAM', 'The people you will work with.', 'A Miami-based team that looks at the main aspects of your finances, offers a tailored plan, and guides you through each step.')}
<ul data-reveal-group class="grid grid-cols-2 md:grid-cols-3 gap-6">
${team.map(([name, role, file]) => `<li data-reveal="rise" class="rounded-card overflow-hidden bg-porcelain-50 border border-border-light">
<img alt="${name}, ${role}" class="w-full h-auto" decoding="async" height="450" loading="lazy" src="/assets/team-${file}.jpg" width="450"/>
<div class="p-5"><h3 class="font-bold text-base text-ink-950">${name}</h3><p class="text-xs text-text-secondary">${role}</p></div>
</li>`).join('\n')}
</ul>
</div>
</section>
<section class="w-full bg-paper-100 py-20 lg:py-28" id="community">
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
${sectionIntro('BEYOND THE OFFICE', 'Events and recognitions.', 'Moments from events the team has taken part in, and recognitions displayed at the office.')}
<ul data-reveal-group class="grid grid-cols-2 lg:grid-cols-12 gap-4 lg:gap-6">
${[['gallery-1', 'Jessica Sotolongo with a group of women at an event', 'lg:col-span-7 aspect-[4/3] lg:aspect-[16/10]', 850, 637], ['gallery-7', 'The InterCredit team at an event booth with the company banner', 'lg:col-span-5 aspect-[4/3] lg:aspect-auto', 850, 638], ['gallery-11', 'Jessica Sotolongo with fellow attendees at a community event', 'lg:col-span-6 aspect-[4/3] lg:aspect-video', 850, 638], ['office-recognitions', 'Certificates and recognitions displayed at the InterCredit office', 'lg:col-span-6 aspect-[4/3] lg:aspect-video', 1280, 720]].map(([file, alt, span, width, height]) => `<li data-reveal="rise" class="rounded-card overflow-hidden border border-border-light bg-white shadow-sm ${span}">${photo(file, alt, { width, height })}</li>`).join('\n')}
</ul>
</div>
</section>
${approachSection('bg-white', ['photo-1608', 'Jessica Sotolongo explaining printed material across the table during a consultation'])}
<section class="w-full bg-porcelain-50 py-20 lg:py-28" id="office">
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
<div class="lg:col-span-6 space-y-6">
${sectionIntro('VISIT OR CALL', 'Based in Miami, with in-person and remote consultations.')}
${officeVideo('Video walkthrough of the InterCredit office in Miami')}
${textLink('Contact details', '/contact-us/')}
</div>
<div class="lg:col-span-6">${officeCard}</div>
</div>
</div>
</section>
${closingCta()}`,
});

const contact = page({
  title: 'Contact Us — InterCredit Solution',
  description: 'Call or visit InterCredit Solution in Miami to start with a consultation about your credit or debt situation.',
  current: '/contact-us/',
  body: `${hero({ motion: true,
    trail: [['Home', '/'], ['Contact']],
    label: 'CONTACT &amp; CONSULTATION',
    title: 'Let’s talk about <span class="font-serif-italic font-normal brand-gradient-text">your goal</span>.',
    lead: 'Start with your situation. In a consultation, an advisor reviews the context, answers your questions, and explains the options that may fit.',
    actions: `${primaryButton('Book a Consultation', '#book-consultation')}${callButton(true)}`,
    aside: heroPhoto('photo-1602', 'Jessica Sotolongo smiling across her desk at two visitors during a consultation'),
  })}
<section class="w-full bg-porcelain-50 py-20 lg:py-28">
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
<div class="lg:col-span-6 space-y-6">
${sectionIntro('REACH US DIRECTLY', 'Speak with our team.', 'Book your consultation online below, or call us during office hours and we will find a time that works for you, in person at our Miami office or remotely.')}
<p class="text-xs text-text-muted max-w-prose">You do not need to arrive knowing which service you need. Start with what you are trying to solve.</p>
${officeVideo('Video walkthrough of the InterCredit office in Miami')}
</div>
<div class="lg:col-span-6">${officeCard}</div>
</div>
<div class="mt-12">${officeMap()}</div>
</div>
</section>
${bookingSection()}
${faqSection()}
${closingCta('Prefer to speak directly right now?')}`,
});

const reviews = page({
  title: 'Client Reviews — InterCredit Solution',
  description: 'Watch InterCredit Solution clients describe their experience in their own words.',
  current: '/reviews/',
  body: `${hero({ motion: true,
    trail: [['Home', '/'], ['Reviews']],
    label: 'REAL EXPERIENCES',
    title: 'See what clients say about <span class="font-serif-italic font-normal brand-gradient-text">working with InterCredit</span>.',
    lead: 'The most useful proof is not an empty guarantee. It is hearing how real clients describe the experience, communication, and support they received.',
  })}
<section class="w-full bg-porcelain-50 py-20 lg:py-28">
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
${sectionIntro('CLIENT VIDEO STORIES', 'In their own words.')}
<div data-reveal-group class="grid grid-cols-1 lg:grid-cols-3 gap-8">
${stories.map(([name, headline, id]) => `<article data-reveal="rise" class="space-y-4">
${youtubeCard(id, `InterCredit client story: ${name}`, `Play client story from ${name}`)}
<div><h3 class="font-bold text-lg text-ink-950">${name}</h3><p class="text-sm text-text-secondary">${headline}</p></div>
<a class="inline-block py-3.5 -my-3.5 text-sm text-teal-600 underline underline-offset-4 hover:text-green-600 transition-colors" href="https://www.youtube.com/watch?v=${id}" rel="noopener" target="_blank">Watch on YouTube</a>
</article>`).join('\n')}
</div>
<p class="text-xs text-text-muted max-w-prose">Each client’s situation is different. These stories describe individual experiences and are not a promise of a specific result.</p>
</div>
</section>
<section class="w-full bg-white border-y border-border-light py-20 lg:py-28">
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
${reviewsComponent({ layout: 'grid' })}
</div>
</section>
<section class="w-full bg-ink-950 text-white py-20 lg:py-28 relative overflow-hidden">
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
<div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
<div data-reveal-group="sequence" class="lg:col-span-5 space-y-4">
${reveal(eyebrow('EXPERIENCE YOU CAN SEE', true), 'subtle')}
<h2 data-reveal="editorial" class="text-3xl sm:text-4xl font-bold text-white leading-tight">Credit guidance should be backed by more than promises.</h2>
<p data-reveal="rise" class="text-sm text-white/70 leading-relaxed">InterCredit combines hands-on client work with public financial education. Univision has featured Jessica Sotolongo in segments covering credit myths, credit reports, and rebuilding credit.</p>
<a class="inline-flex items-center gap-1.5 font-bold text-xs uppercase tracking-wider text-green-400 hover:text-white transition-colors py-3.5 -my-3.5" href="/about-us/#media"><span>About our media appearances</span>${arrow}</a>
</div>
<div class="lg:col-span-7"><div class="rounded-card-lg overflow-hidden bg-ink-900 border border-border-dark shadow-2xl aspect-video">${photo('photo-1640', 'An InterCredit advisor and a visitor reviewing documents together in the office')}</div></div>
</div>
</div>
</section>
${approachSection('bg-white', ['photo-1626', 'Jessica Sotolongo shaking hands across her desk'])}
${closingCta()}`,
});

// Literal legal text, copied from the live site into scripts/content/*.html (headings, paragraphs and lists only).
const legalContent = (name) => readFileSync(new URL(`./content/${name}.html`, import.meta.url), 'utf8');

const legalPage = ({ title, current, label, lead, content, robots = '' }) => page({
  title: `${title} — InterCredit Solution`,
  description: `${title} of InterCredit Solution.`,
  current,
  robots,
  body: `${hero({ trail: [['Home', '/'], [title]], label, title, lead })}
<section class="w-full bg-porcelain-50 py-16 lg:py-24">
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div class="legal-prose max-w-prose text-sm text-text-secondary leading-relaxed">
${content}
</div>
</div>
</section>`,
});

const privacy = legalPage({
  title: 'Privacy Policy',
  current: '/privacy-policy/',
  label: 'LEGAL',
  lead: 'How InterCredit Solution collects, uses, and protects your information.',
  content: legalContent('privacy-policy'),
});

const terms = legalPage({
  title: 'Terms &amp; Conditions',
  current: '/terms-and-conditions/',
  label: 'LEGAL',
  lead: 'The terms that apply to your use of the InterCredit Solution website and services.',
  content: legalContent('terms-and-conditions'),
});

const notFound = page({
  title: 'Page not found — InterCredit Solution',
  description: 'The page you are looking for could not be found.',
  robots: 'noindex',
  body: `${hero({
    trail: [['Home', '/'], ['Page not found']],
    label: 'ERROR 404',
    title: 'This page could not be found.',
    lead: 'The link may be outdated or the page may have moved. These are good places to continue.',
    actions: `${primaryButton('Back to Home', '/')}<a class="inline-flex items-center justify-center gap-2 rounded-btn border border-white/30 bg-white/95 px-6 py-4 text-sm font-bold text-text-primary shadow-sm transition-colors hover:bg-white" href="/services/"><span>View Services</span>${icon('arrow_forward', 'icon-nudge text-[18px] text-teal-700')}</a>`,
    aside: heroPhoto('photo-1631', 'A handshake across the table in one of the InterCredit offices'),
  })}
<section class="w-full bg-porcelain-50 py-16 lg:py-24">
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
${[['About Us', 'Meet the team behind InterCredit.', '/about-us/'], ['Client Reviews', 'Hear clients describe their experience.', '/reviews/'], ['Contact', 'Call or visit our Miami office.', '/contact-us/']].map(([name, text, href]) => `<a data-reveal class="group p-8 rounded-card bg-white border border-border-light shadow-sm hover:border-teal-500/50 hover:shadow-md transition-all space-y-2" href="${href}"><span class="block font-bold text-base text-ink-950">${name}</span><span class="block text-sm text-text-secondary">${text}</span><span class="inline-flex items-center gap-1.5 pt-2 font-bold text-xs uppercase tracking-wider text-teal-600 group-hover:text-green-600 transition-colors">Open ${arrow}</span></a>`).join('\n')}
</div>
</div>
</section>`,
});

// /booking/manage/ (spec §7.5, P3): the guest reschedules or cancels one consultation from the link in their emails.
// A static English shell. dist/assets/booking-manage.js takes the token out of the URL, loads the booking, writes
// every [data-copy] in the booking's language (the browser's until it loads) and shows one state at a time; the
// elements it shows and hides carry no display class, so [hidden] always wins. Without JavaScript: the phone.
// One bold element, the appointment on the ink card; noindex, and no booking block.
const phoneLink = `<a class="inline-block py-3 -my-3 font-bold text-teal-600 hover:text-green-600 whitespace-nowrap transition-colors" href="${PHONE_HREF}">${PHONE}</a>`;
const manageButton = {
  primary: 'brand-gradient-btn inline-flex min-h-[48px] items-center justify-center gap-2 px-7 rounded-btn text-ink-950 font-bold text-sm tracking-wider uppercase shadow-md',
  secondary: 'inline-flex min-h-[48px] items-center justify-center px-6 rounded-btn bg-white hover:bg-mist-100 text-text-primary border border-border-light shadow-sm font-bold text-sm transition-colors',
  ink: 'inline-flex min-h-[48px] items-center justify-center px-6 rounded-btn bg-ink-950 hover:bg-ink-800 text-white font-bold text-sm transition-colors',
};
const manageNotice = 'p-4 sm:p-5 rounded-btn bg-white border-l-4 border-l-teal-500 border border-border-light shadow-sm space-y-1';
const managePanel = 'rounded-card bg-white border border-border-light shadow-sm p-6 sm:p-8';
const managePanelTitle = 'text-xl font-bold text-ink-950 focus:outline-none';
const manageBooking = page({
  title: 'Manage your consultation — InterCredit Solution',
  description: 'Reschedule or cancel your consultation with InterCredit Solution.',
  robots: 'noindex',
  module: '/assets/booking-manage.js',
  callBar: 'phone-only',
  body: `<section class="w-full bg-porcelain-50 py-14 sm:py-20" data-manage>
<div class="mx-auto max-w-2xl px-4 sm:px-6 space-y-6">
<h1 class="text-3xl sm:text-4xl font-bold text-ink-950 leading-tight tracking-tight focus:outline-none" data-copy="title" data-mb-title tabindex="-1">Manage your consultation</h1>
<noscript><div class="${manageNotice}"><p class="text-text-primary">To change or cancel your consultation, call ${phoneLink}.</p><p class="text-text-primary" lang="es">Para cambiar o cancelar su consulta, llame al ${phoneLink}.</p></div></noscript>
<div aria-live="polite" role="status"><div class="${manageNotice}" data-mb-notice hidden><p class="font-semibold text-ink-950" data-mb-lead></p><p class="text-sm text-text-secondary" data-mb-next hidden></p></div></div>
<div data-mb-retry hidden><button class="${manageButton.primary}" data-copy="retry" data-mb-retry-btn type="button">Try again</button></div>
<div class="overflow-hidden rounded-card-lg bg-ink-950 text-white shadow-xl manage-card" data-mb-card hidden>
<div aria-hidden="true" class="h-1 brand-gradient-line"></div>
<div class="p-6 sm:p-8">
<p class="text-sm text-white/70" data-mb-meta></p>
<p class="mt-5 text-lg sm:text-xl font-semibold manage-cap" data-mb-day></p>
<p class="mt-1 manage-time" data-mb-time></p>
<p class="mt-3 text-sm text-white/70 manage-cap" data-mb-zone></p>
<div class="mt-7" data-mb-meet hidden><a class="${manageButton.primary}" href="https://meet.google.com/" rel="noopener noreferrer" target="_blank"><span data-copy="joinMeet">Join Google Meet</span>${arrow}</a></div>
</div>
</div>
<div data-mb-actions hidden><div class="flex flex-col sm:flex-row gap-3"><button class="${manageButton.primary}" data-copy="reschedule" data-mb-open="reschedule" type="button">Reschedule</button><button class="${manageButton.secondary}" data-copy="cancel" data-mb-open="cancel" type="button">Cancel consultation</button></div></div>
<div data-mb-book hidden><a class="${manageButton.primary}" href="/contact-us/#book-consultation"><span data-copy="bookNew">Book a new consultation</span>${arrow}</a></div>
<form class="${managePanel}" data-mb-cancel hidden>
<h2 class="${managePanelTitle}" data-copy="cancelTitle" tabindex="-1">Cancel this consultation?</h2>
<label class="block mt-5 text-sm font-semibold text-ink-950" data-copy="reasonLabel" for="mb-reason">Reason (optional)</label>
<textarea class="mt-2 block w-full rounded-btn border border-border-light bg-porcelain-50 px-4 py-3 text-base text-text-primary" id="mb-reason" maxlength="500" name="reason" rows="3"></textarea>
<p class="mt-3 text-sm font-semibold text-ink-950" data-mb-error hidden role="alert"></p>
<div class="mt-5 flex flex-col sm:flex-row gap-3"><button class="${manageButton.ink}" data-copy="cancelConfirm" type="submit">Yes, cancel it</button><button class="${manageButton.secondary}" data-copy="keep" data-mb-back type="button">No, keep it</button></div>
</form>
<div class="${managePanel}" data-mb-reschedule hidden>
<h2 class="${managePanelTitle}" data-copy="rescheduleTitle" tabindex="-1">Pick a new time</h2>
<p class="mt-2 text-sm text-text-secondary" data-mb-slots-status role="status"></p>
<div class="mt-5" data-mb-days></div>
<div class="manage-confirm" data-mb-confirm hidden>
<p class="font-semibold text-ink-950" data-mb-confirm-text id="mb-confirm-text"></p>
<p class="mt-3 text-sm font-semibold text-ink-950" data-mb-error hidden role="alert"></p>
<div class="mt-4 flex flex-col sm:flex-row gap-3"><button class="${manageButton.primary}" aria-describedby="mb-confirm-text" data-copy="moveConfirm" data-mb-confirm-go type="button">Move my consultation</button><button class="${manageButton.secondary}" data-copy="pickAnother" data-mb-confirm-back type="button">Pick another time</button></div>
</div>
<button class="mt-5 inline-flex min-h-[44px] items-center text-sm font-bold text-teal-600 hover:text-green-600 underline underline-offset-4 transition-colors" data-copy="keepTime" data-mb-back type="button">Keep the current time</button>
</div>
<p class="text-sm text-text-secondary" data-copy="help" data-mb-help>Prefer to talk to someone? Call ${phoneLink}.</p>
<p class="pt-6 border-t border-border-light text-xs text-text-muted leading-relaxed" data-copy="privacy">This page opens from the link in your confirmation email. Anyone with that link can change or cancel this consultation, so keep that email private.</p>
</div>
</section>`,
});

// ---------- How It Works (docs/how-it-works/, sections in scripts/how-it-works.mjs) ----------
const howItWorksSchema = JSON.stringify({
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebPage', '@id': 'https://www.intercreditsolution.com/how-it-works/#webpage', url: 'https://www.intercreditsolution.com/how-it-works/',
      name: 'How Credit Repair Consulting Works | InterCredit Solution', inLanguage: 'en',
      about: { '@type': 'FinancialService', name: 'InterCredit Solution', telephone: '+1-786-220-5838',
        address: { '@type': 'PostalAddress', streetAddress: '13590 SW 134th Ave, Suite 203', addressLocality: 'Miami', addressRegion: 'FL', postalCode: '33186', addressCountry: 'US' } } },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.intercreditsolution.com/' },
      { '@type': 'ListItem', position: 2, name: 'How It Works', item: 'https://www.intercreditsolution.com/how-it-works/' }] },
    { '@type': 'FAQPage', mainEntity: howItWorksFaqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ],
}).replace(/</g, '\\u003c');
const howItWorks = page({
  title: 'How Credit Repair Consulting Works | InterCredit Solution',
  description: 'How InterCredit works: book a 15, 30 or 60-minute consultation, review your situation with our Miami team, and leave with a clear next step.',
  current: '/how-it-works/',
  head: `\n<link rel="stylesheet" href="/assets/artwork.css?v=${ASSET_VERSION}"/>\n<link rel="stylesheet" href="/assets/how-it-works.css?v=${ASSET_VERSION}"/>\n<link rel="preload" as="image" href="${howItWorksHero.human.src}" imagesrcset="${howItWorksHero.human.srcset}" imagesizes="${howItWorksHero.human.sizes}" type="image/webp"/>\n<script src="/assets/artwork.js?v=${ASSET_VERSION}" defer></script>\n<script src="/assets/how-it-works.js?v=${ASSET_VERSION}" defer></script>\n<script type="application/ld+json">${howItWorksSchema}</script>`,
  body: `<div class="hiw">\n${howItWorksBody({ bookingCard })}\n</div>`,
});

// ---------- Write ----------

const pages = {
  'about-us/index.html': about,
  'contact-us/index.html': contact,
  'reviews/index.html': reviews,
  'services/index.html': servicesIndex,
  'how-it-works/index.html': howItWorks,
  'privacy-policy/index.html': privacy,
  'terms-and-conditions/index.html': terms,
  '404.html': notFound,
  'booking/manage/index.html': manageBooking,
  ...Object.fromEntries(services.map((service) => [`services/${service.slug}/index.html`, servicePage(service)])),
};

// ---------- Spanish pages (/es/) ----------
// Behind SITE_ES=1 until every Spanish page is translated and reviewed (docs/espanol/). With the flag off the build
// is byte-for-byte the English site. Each Spanish page is rendered with the same components as its English pair and
// its Spanish content, then toSpanish() translates the shared interface and points links at /es/ (i18n/localize.mjs).
const SITE_ES = process.env.SITE_ES === '1';
const stagesEs = ['Entender', 'Corregir', 'Resolver', 'Proteger', 'Crecer'];
const stageTextEs = [
  'Revise sus metas, su contexto de crédito, su situación de deudas y la información relevante antes de decidir qué atender.',
  'Identifique información de crédito inexacta, desactualizada o inconsistente que pueda necesitar revisión o actualización.',
  'Explore opciones adecuadas para las deudas y cuentas en cobro que correspondan, incluida la negociación cuando aplique.',
  'Use el monitoreo, el apoyo ante fraudes, la educación y mejores hábitos para reducir la incertidumbre sobre su perfil.',
  'Forme un historial de crédito y hábitos financieros más sólidos que puedan apoyar sus metas y su financiamiento futuros.',
];
const esPages = {};
let serviceIntrosEs = {};
// Numbers from the reviews data, so the Spanish wording follows the live count and date.
const MONTHS_ES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const monthYearEs = (isoDate) => { const d = new Date(`${isoDate}T12:00:00Z`); return `${MONTHS_ES[d.getUTCMonth()]} de ${d.getUTCFullYear()}`; };
const reviewPhrasesEs = () => {
  const rating = reviewsData.averageRating.toFixed(1); const total = reviewsData.totalReviews;
  return {
    ...Object.fromEntries(reviewsData.reviews.map((review) => [monthYear(review.date), monthYearEs(review.date)])),
    ...Object.fromEntries(reviewsData.reviews.map((review) => [`${monthYear(review.date)} ·`, `${monthYearEs(review.date)} ·`])),
    ...Object.fromEntries(reviewsData.reviews.map((review) => [`Read ${review.author}'s review on Google`, `Leer la reseña de ${review.author} en Google`])),
    [`${total} reviews`]: `${total} reseñas`,
    [`${total} Google reviews`]: `${total} reseñas en Google`,
    [`Rated ${rating} out of 5 on Google, ${total} reviews`]: `Calificación de ${rating} de 5 en Google, ${total} reseñas`,
    [`Rated ${rating} out of 5 on Google, ${total} reviews (opens Google)`]: `Calificación de ${rating} de 5 en Google, ${total} reseñas (abre Google)`,
    [`${total} reviews on Google · as of ${asOf}`]: `${total} reseñas en Google · a ${monthYearEs(reviewsData.fetchedAt)}`,
  };
};
// Google reviews stay as their authors wrote them: each text gets its own language, names are not translated.
const markReviewsEs = (html) => html
  .replace(/<p class="hiw-rev-name">/g, '<p class="hiw-rev-name" translate="no">')
  .replace(/<blockquote class="(hiw-rev-text[^"]*)"><p>([\s\S]*?)<\/p><\/blockquote>/g, (match, cls, text) => `<blockquote class="${cls}" lang="${/[áéíóúñ¡¿]|(?<![\p{L}])(muy|gracias|servicio|excelente|equipo|que|los|las|una)(?![\p{L}])/iu.test(text) ? 'es' : 'en'}"><p>${text}</p></blockquote>`)
  .replace(/<span lang="en">In Spanish<\/span>/g, '<span>En español</span>').replace(/<span lang="en">In English<\/span>/g, '<span>En inglés</span>')
  .replace(/(data-filter="en" aria-pressed="[a-z]+">)English /, '$1Inglés ')
  .replace(/<p class="truncate font-bold text-sm text-ink-950">/g, '<p class="truncate font-bold text-sm text-ink-950" translate="no">')
  .replace(/<p class="text-sm text-text-secondary leading-relaxed line-clamp-6">([^<]*)<\/p>/g, (match, text) => `<p class="text-sm text-text-secondary leading-relaxed line-clamp-6" lang="${/[áéíóúñ¡¿]|(?<![\p{L}])(muy|gracias|servicio|excelente|equipo|que|los|las|una)(?![\p{L}])/iu.test(text) ? 'es' : 'en'}">${text}</p>`);
if (SITE_ES) {
  const esContext = { services, segments, artworkKeys: Object.keys(artworks) };
  const contents = Object.fromEntries(services.filter((service) => hasSpanish(service.slug)).map((service) => [service.slug, serviceContentEs(service.slug, esContext)]));
  const servicesEs = services.map((service) => (contents[service.slug] ? { ...service, name: contents[service.slug].hero.name, intro: contents[service.slug].hero.lead } : service));
  const chaptersEs = chapters.map((chapter) => ({ ...chapter, ...CHAPTERS_ES[chapter.id] }));
  const uiEs = { ...templateUi(), services: servicesEs, chapters: chaptersEs, stages: stagesEs, stageText: stageTextEs, chapterWord: 'Camino' };
  for (const service of servicesEs.filter((item) => contents[item.slug])) {
    const enPath = `/services/${service.slug}/`;
    const esPath = pathIn('es', enPath);
    const master = renderMasterService({ service, content: contents[service.slug], ui: uiEs, assetVersion: ASSET_VERSION });
    esPages[`${esPath.slice(1)}index.html`] = toSpanish(markReviewsEs(page({ ...master, current: '/services/', path: enPath, lang: 'es' })), reviewPhrasesEs());
  }
  Object.assign(pages, esPages);
  serviceIntrosEs = Object.fromEntries(services.filter((service) => contents[service.slug]).map((service) => [service.intro, contents[service.slug].hero.lead]));
}

// One icon font request for the whole site, limited to the icons actually used.
const dist = new URL('../dist/', import.meta.url);
const homePath = new URL('index.html', dist);
let home = readFileSync(homePath, 'utf8');
// Same header on the homepage, so every page is reachable from every page.
home = home.replace(/<a class="sr-only[\s\S]*?(?=<main id="main-content">)/, () => `${header('/').trim()}\n`);
home = home.replace(/<footer[\s\S]*?<\/footer>/, () => footer.slice(0, footer.indexOf('</footer>') + 9).trim());
// And the same mobile call bar (site.js finds it by data-site-bar); the card is on this page, so it books in place.
const siteBar = footer.slice(footer.indexOf('</footer>') + 9).trim().replaceAll('href="/contact-us/#book-consultation"', 'href="#book-consultation"');
home = home.replace(/(<!-- MOBILE STICKY CTA[^>]*-->\n)<div class="fixed bottom-0[\s\S]*?\n<\/div>/, (_, comment) => `${comment}${siteBar}`);
// The homepage hero carries the Google rating inside its trust card (with Univision), not as a stand-alone badge.
const heroGoogle = () => {
  const rating = reviewsData.averageRating.toFixed(1);
  return `<a class="hero-trust-cell hero-trust-google" href="#google-reviews" aria-label="Rated ${rating} out of 5 on Google, ${reviewsData.totalReviews} reviews"><span class="hero-trust-score"><img alt="" height="41" src="/assets/google-reviews.svg" width="100"/><strong>${rating}</strong></span><span class="hero-trust-note"><span aria-hidden="true" class="hero-trust-stars">★★★★★</span> ${reviewsData.totalReviews} Google reviews</span></a>`;
};
home = home.replace(/<!-- google-badge:start -->[\s\S]*?<!-- google-badge:end -->/, () => `<!-- google-badge:start -->\n${heroGoogle()}\n<!-- google-badge:end -->`);
home = home.replace(/<!-- booking-chips:start -->[\s\S]*?<!-- booking-chips:end -->/, () => `<!-- booking-chips:start -->\n${bookingStepChips()}\n<!-- booking-chips:end -->`);
home = home.replace(/<script src="https:\/\/cdn\.userway\.org\/widget\.js"[^>]*><\/script>\n?/g, '');
home = home.replace(/<!-- widgets:start -->[\s\S]*?<!-- widgets:end -->\n?/, '').replace('</body>', `${WIDGETS}\n</body>`);
home = home.replace(/(\.\/assets\/site\.(?:css|js))(?:\?v=[a-z0-9]+)?"/g, `$1?v=${ASSET_VERSION}"`);
home = home.replace(/<!-- booking:start -->[\s\S]*?<!-- booking:end -->/, () => `<!-- booking:start -->\n${bookingSection()}\n<!-- booking:end -->`);
home = home.replace(/<!-- reviews:start -->[\s\S]*?<!-- reviews:end -->/, () => `<!-- reviews:start -->\n${reviewsComponent({ summary: false, reveal: 'fade' })}\n<!-- reviews:end -->`);
home = home.replace(/<!-- reviews-summary:start -->[\s\S]*?<!-- reviews-summary:end -->/, () => `<!-- reviews-summary:start -->\n${reviewsSummaryCard()}\n<!-- reviews-summary:end -->`);
// Spanish home: the same assembled page with the Spanish header, root-relative assets (it lives in /es/) and its
// hand-authored copy translated by exact phrases (i18n/home-es.mjs), then the shared pass of toSpanish().
if (SITE_ES) {
  const esHome = home.replace(header('/').trim(), header('/', '/', 'es').trim()).replace(/([\s"])\.\/assets\//g, '$1/assets/');
  pages['es/index.html'] = toSpanish(markReviewsEs(esHome), { ...HOME_ES, ...reviewPhrasesEs() });
  esPages['es/index.html'] = pages['es/index.html'];
  // The other hand-written pages: same HTML with the Spanish header, translated by their own phrases (i18n/pages-es.mjs).
  for (const [file, current] of [['about-us/index.html', '/about-us/'], ['contact-us/index.html', '/contact-us/'], ['reviews/index.html', '/reviews/'], ['services/index.html', '/services/'], ['how-it-works/index.html', '/how-it-works/']]) {
    const esFile = fileOf(pathIn('es', current));
    pages[esFile] = toSpanish(markReviewsEs(pages[file].replace(header(current), header(current, current, 'es'))), { ...PAGES_ES[current], ...serviceIntrosEs, ...reviewPhrasesEs() });
    esPages[esFile] = pages[esFile];
  }
}
const used = new Set(['pause', 'play_arrow']);
for (const html of [home, ...Object.values(pages)]) {
  for (const match of html.matchAll(/class="[^"]*material-symbols-outlined[^"]*"[^>]*>\s*([a-z_0-9]+)\s*</g)) used.add(match[1]);
}
const iconFont = `https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&amp;icon_names=${[...used].sort().join(',')}&amp;display=block`;
home = home.replace(/https:\/\/fonts\.googleapis\.com\/css2\?family=Material\+Symbols\+Outlined[^"]*/, iconFont);
writeFileSync(homePath, withAnalytics('index.html', home).replaceAll('?v=@@ASSET_VERSION@@', `?v=${ASSET_VERSION}`));

for (const [path, html] of Object.entries(pages)) {
  const target = new URL(path, dist);
  mkdirSync(dirname(target.pathname), { recursive: true });
  // Pages that carry the scheduler book in place instead of sending visitors to Contact.
  const local = html.includes('id="book-consultation"') ? html.replaceAll('href="/contact-us/#book-consultation"', 'href="#book-consultation"').replaceAll('href="/es/contacto/#book-consultation"', 'href="#book-consultation"') : html;
  writeFileSync(target, withAnalytics(path, local.replace(FONT_ICONS, iconFont)).replaceAll('?v=@@ASSET_VERSION@@', `?v=${ASSET_VERSION}`));
}

// robots.txt and sitemap.xml: every indexable page, on www. No lastmod (a build date would claim changes that did not
// happen). The manage page and /admin/ (a redirect to the booking engine's admin) are not for search.
const indexablePaths = ['index.html', ...Object.keys(pages)].filter((path) => {
  const html = path === 'index.html' ? home : pages[path];
  return !/<meta content="noindex[^"]*" name="robots"\/>/.test(html);
});
writeFileSync(new URL('sitemap.xml', dist), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"${SITE_ES ? ' xmlns:xhtml="http://www.w3.org/1999/xhtml"' : ''}>
${indexablePaths.map((path) => `<url><loc>${SITE_ORIGIN}${urlPathOf(path)}</loc>${alternateLinks(urlPathOf(path), (lang, href) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${href}"/>`)}</url>`).join('\n')}
</urlset>
`);
writeFileSync(new URL('robots.txt', dist), `User-agent: *
Disallow: /booking/manage/
Disallow: /admin/

Sitemap: ${SITE_ORIGIN}/sitemap.xml
`);
console.log(`Built ${Object.keys(pages).length} pages, ${used.size} icons.`);
