// MASTER SERVICE TEMPLATE — section components.
// Plain template functions (the site is static HTML, no framework). Every component takes the
// page's content module plus `ui`, the shared pieces of scripts/build-pages.mjs (hero, booking card,
// buttons, Google badge, icons…), so global facts and the single booking instance are never copied.
// Styles: dist/assets/service-template.css (source, not generated). Motion: service-template.js.
// Order and rationale: docs/service-experience/decisions.md.
import { decorativeIcon } from '../service-artwork.mjs';
import { sectionArtwork } from './artwork.mjs';
import { processScene } from './scenes.mjs';

const esc = (value) => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// Headings allow one <em> accent (serif italic, gradient); everything else is escaped.
const rich = (value) => esc(value).replace(/&lt;em&gt;/g, '<em>').replace(/&lt;\/em&gt;/g, '</em>');
const plain = (value) => String(value).replace(/<\/?em>/g, '');
const ico = (name, cls = '') => decorativeIcon(name, cls);

// 3D clay icons for «A review focused on your situation» (Spline, approved 21-dic). Static WebP in
// dist/assets/scope-icons/<key>-{192,288}.webp. Any key not listed here falls back to the SVG icon.
const SCOPE_ICONS_3D = new Set(['report', 'search', 'factors', 'accounts', 'chat', 'plan', 'route', 'history', 'shield', 'building', 'folder', 'globe', 'bell', 'user', 'check', 'card', 'scale']);
const scopeIcon = (key) => SCOPE_ICONS_3D.has(key)
  ? `<span class="st-scope-icon st-scope-icon-3d" aria-hidden="true"><img alt="" decoding="async" height="96" loading="lazy" sizes="(min-width: 640px) 96px, 72px" src="/assets/scope-icons/${key}-192.webp" srcset="/assets/scope-icons/${key}-192.webp 192w, /assets/scope-icons/${key}-288.webp 288w" width="96"/></span>`
  : `<span class="st-scope-icon" aria-hidden="true">${ico(key)}</span>`;

const eyebrow = (text, dark = false) => `<p class="st-eyebrow${dark ? ' st-eyebrow-dark' : ''}"><span aria-hidden="true"></span>${esc(text)}</p>`;
const arrowSvg = (cls) => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const textLink = (label, href, dark = false) => `<a class="st-link${dark ? ' st-link-dark' : ''}" href="${href}"><span>${esc(label)}</span>${arrowSvg('st-link-ico')}</a>`;

// ---------- 01 Hero: the approved hero, unchanged (shared component) ----------
export const serviceHero = ({ service, content, ui }) => ui.hero({
  trail: [['Home', '/'], ['Services', '/services/'], [esc(service.name)]],
  label: `${(ui.chapterWord || 'Chapter').toUpperCase()} ${ui.chapters[service.chapter].n} • ${esc(ui.chapters[service.chapter].name).toUpperCase()}`,
  title: `<span class="flex items-center gap-4">${ui.svcIcon(service.slug, 'svc-icon-light text-[0.9em]')}<span>${esc(service.name)}</span></span>`,
  lead: esc(content.hero.lead),
  actions: `${ui.primaryButton('Book a Consultation')}${ui.callButton(true)}`,
  artwork: ui.serviceHeroArtwork(ui.artworks[service.slug], { stageRole: true }),
  meta: ui.heroMeta(),
});

// ---------- 02 Situation + scope (one editorial block, artwork A2) ----------
export const situationScope = ({ service, content }) => {
  const { situation, scope } = content;
  return `<section class="st-section st-situation" aria-labelledby="st-situation-title">
<div class="st-container">
<div class="st-split">
<div class="st-copy">
${eyebrow(situation.eyebrow)}
<h2 class="st-h2" id="st-situation-title">${rich(situation.title)}</h2>
<p class="st-lead">${esc(situation.body)}</p>
<ul class="st-checklist" aria-label="Common reasons to look closer">
${situation.items.map((item) => `<li><span class="st-check" aria-hidden="true">${ico('search')}</span><span>${esc(item)}</span></li>`).join('\n')}
</ul>
<p class="st-transition">Start with a conversation about what you want to understand. ${textLink('Book a consultation', '/contact-us/#book-consultation')}</p>
</div>
<div class="st-art-col">${sectionArtwork(service.slug)}</div>
</div>
<div class="st-scope">
<div class="st-scope-head">
<h3 class="st-h3">${esc(scope.title)}</h3>
<p>${esc(scope.intro)}</p>
</div>
<ol class="st-scope-list" data-reveal-group>
${scope.items.map((item, index) => `<li data-reveal="rise">
<span class="st-scope-top">${scopeIcon(item.icon)}<span class="st-scope-n" aria-hidden="true" data-n="0${index + 1}"></span></span>
<h4>${esc(item.title)}</h4>
<p>${esc(item.body)}</p>
</li>`).join('\n')}
</ol>
<aside class="st-limits" aria-labelledby="st-limits-title">
<div class="st-limits-head"><span class="st-limits-icon" aria-hidden="true">${ico('shield')}</span><h4 id="st-limits-title">${esc(scope.limits.title)}</h4></div>
<ul>${scope.limits.items.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>
${scope.limits.source ? `<a class="st-limits-source" href="${scope.limits.source.href}" rel="noopener" target="_blank">${esc(scope.limits.source.label)}<span class="sr-only"> (opens in a new tab)</span></a>` : ''}
</aside>
</div>
</div>
</section>`;
};

// ---------- 03 Process (artwork A3: three scenes on one drawn line) ----------
export const processTimeline = ({ service, content }) => {
  const { process } = content;
  return `<section class="st-section st-process" aria-labelledby="st-process-title">
<div class="st-container">
<div class="st-head st-head-row">
<div>
${eyebrow(process.eyebrow)}
<h2 class="st-h2" id="st-process-title">${rich(process.title)}</h2>
</div>
<div class="st-head-aside"><p>${esc(process.lead)}</p>${process.link ? textLink(process.link.label, process.link.href) : ''}</div>
</div>
<div class="st-steps-wrap" data-st-motion>
<span aria-hidden="true" class="st-steps-line" data-st="line"></span>
<ol class="st-steps">
${process.steps.map((step, index) => `<li class="st-step" style="--i:${index}">
${processScene(service.slug, step.key, index * 300)}
<p class="st-step-n"><span class="sr-only">Step </span>0${index + 1}</p>
<h3>${esc(step.title)}</h3>
<p class="st-step-body">${esc(step.body)}</p>
</li>`).join('\n')}
</ol>
</div>
</div>
</section>`;
};

// ---------- 04 Consultation (the page's single booking instance) ----------
export const consultation = ({ content, ui }) => {
  const { consultation: c } = content;
  return `<section class="st-section st-consult" aria-labelledby="st-consult-title">
<div class="st-container">
<div class="st-consult-head">
<div class="st-consult-copy">
${eyebrow(c.eyebrow)}
<h2 class="st-h2" id="st-consult-title">${rich(c.title)}</h2>
<p class="st-lead">${esc(c.body)}</p>
<div class="st-consult-trust">${ui.googleBadge({ compact: true })}<a class="booking-call" href="${ui.PHONE_HREF}">Call ${ui.PHONE.replace(' ', '&nbsp;')}</a></div>
</div>
<ul class="st-expect" aria-label="Before you book">
${c.expectations.map((item) => `<li><span class="st-expect-icon" aria-hidden="true">${ico(item.icon)}</span><span>${esc(item.text)}</span></li>`).join('\n')}
</ul>
</div>
<div class="booking-wrap">
${ui.bookingCard()}
<p class="booking-disclaimer">*Exact recommendations, timing, fees, and service scope depend on your individual situation.</p>
</div>
</div>
</section>`;
};

// ---------- 05 Education (verified Despierta América segment, optional) ----------
export const education = ({ content, ui }) => {
  if (!content.education) return '';
  const segment = ui.segments[content.education.segment];
  return `<section class="st-section st-education" aria-labelledby="st-education-title">
<span aria-hidden="true" class="st-education-wing"></span>
<div class="st-container">
<div class="st-education-grid">
<div class="st-education-media" data-reveal="fade">${ui.youtubeCard(segment.id, segment.title, `Play video: ${segment.title} (Despierta América, in Spanish)`).replace('border-border-light', 'border-border-dark')}</div>
<div class="st-education-copy">
${eyebrow(`On Despierta América (Univision) · ${segment.year}`, true)}
<h2 class="st-h2 st-h2-dark" id="st-education-title">Credit knowledge, <em>explained clearly.</em></h2>
<p class="st-lead st-lead-dark">Jessica Sotolongo, founder of InterCredit, joined Despierta América to talk about ${esc(segment.topic.charAt(0).toLowerCase() + segment.topic.slice(1))}. The segment is in Spanish.</p>
<figure class="st-education-caption"><figcaption>Segment title, as published</figcaption><blockquote lang="es">${esc(segment.title)}</blockquote></figure>
${textLink('More media appearances', '/about-us/#media', true)}
</div>
</div>
</div>
</section>`;
};

// ---------- 06 Journey (stage navigator; the active stage comes from the catalogue) ----------
// Stage photos: no AI images (Sebastian, 21-dic). 01–03 are the stock photos Sebastian supplied for the
// home page journey (journey-*.jpg), 04–05 Pexels. Illustrative: nobody shown is presented as a client.
// Sources in docs/service-experience/README.md. The "-r3" suffix keeps caches from serving earlier sets.
const STAGE_PHOTOS = ['understand', 'correct', 'resolve', 'protect', 'grow'];
const STAGE_PHOTO_REV = 'r3';

// The journey rail: each stage has a node; the segment after a node joins it to the next one. Segments
// before the active stage are the travelled path (solid, drawn once on entry), the rest stay dashed.
// Decorative numbers are painted from data-n (::before) so axe does not count them as text.
export const journey = ({ service, content, ui }) => {
  if (!content.journey) return '';
  const active = service.stage;
  return `<section class="st-section st-journey" aria-labelledby="st-journey-title">
<div class="st-container">
<div class="st-head st-head-row">
<div>
${eyebrow('A clearer financial path')}
<h2 class="st-h2" id="st-journey-title">${rich(content.journey.title)}</h2>
</div>
<div class="st-head-aside"><p>${esc(content.journey.body)}</p>${textLink(content.journey.link.label, content.journey.link.href)}</div>
</div>
<ol class="st-stages" aria-label="The five stages of the InterCredit journey" data-st-motion style="--active:${active}">
${ui.stages.map((stage, index) => {
  const photo = `${STAGE_PHOTOS[index]}-${STAGE_PHOTO_REV}`;
  const n = `0${index + 1}`;
  const state = index < active ? 'is-done' : index === active ? 'is-active' : 'is-next';
  const isActive = index === active;
  return `<li class="st-stage ${state}"${isActive ? ' aria-current="step"' : ''} style="--i:${index}">
<span class="st-stage-rail" aria-hidden="true"><span class="st-stage-node" data-n="${n}"></span>${index < 4 ? '<span class="st-stage-seg"><i></i></span>' : ''}</span>
<div class="st-stage-card">
<div class="st-stage-media"><img alt="" decoding="async" height="540" loading="lazy" sizes="(min-width: 1024px) 18vw, (min-width: 640px) 200px, 112px" src="/assets/stages/stage-${n}-${photo}-720.webp" srcset="/assets/stages/stage-${n}-${photo}-440.webp 440w, /assets/stages/stage-${n}-${photo}-720.webp 720w" width="720"/></div>
<div class="st-stage-text"><span class="st-stage-big" data-n="${n}" aria-hidden="true"></span>${isActive ? `<span class="st-stage-tag">This service<span class="sr-only"> · Stage ${n}</span></span>` : `<span class="st-stage-num">Stage ${n}</span>`}<h3 class="st-stage-name">${stage}</h3><p class="st-stage-desc">${esc(ui.stageText[index])}</p></div>
</div>
</li>`;
}).join('\n')}
</ol>
</div>
</section>`;
};

// ---------- 07 FAQ (service-specific; same accordion as the rest of the site) ----------
export const faq = ({ service, content, ui }) => {
  if (!content.faqs?.length) return '';
  return `<section class="st-section st-faq" id="faq" aria-labelledby="st-faq-title">
<div class="st-container">
<div class="st-faq-grid">
<div class="st-faq-head">
${eyebrow('Clarity before commitment')}
<h2 class="st-h2" id="st-faq-title">Questions about <em>${esc(service.name.split(' & ')[0].toLowerCase())}.</em></h2>
<p>Straight answers before you decide on any next step.</p>
${textLink('View all frequently asked questions', '/#faq')}
</div>
<div class="st-faq-list" data-reveal="fade">
${content.faqs.map(([question, answer]) => `<details class="group rounded-card bg-porcelain-50 border border-border-light open:bg-white open:shadow-[inset_4px_0_0_#2D8F85] transition-all">
<summary class="flex items-center justify-between gap-4 p-6 rounded-card cursor-pointer font-bold text-sm text-ink-950 list-none"><span>${esc(question)}</span>${ui.icon('expand_more', 'text-text-muted group-open:rotate-180 transition-transform')}</summary>
<p class="-mt-3 px-6 pb-6 max-w-prose text-sm text-text-secondary leading-relaxed">${esc(answer)}</p>
</details>`).join('\n')}
</div>
</div>
</div>
</section>`;
};

// ---------- 08 Related services (mini artwork derived from each service's hero) ----------
// Related-service cover: bank photo + brand shade + decoration + service icon + chapter + one UI chip
// taken from that service's hero config. Decorative (the card's text names the service).
const COVER_DECO = ['ring', 'arc', 'grid'];
const cover = (other, ui) => {
  const art = ui.artworks[other.slug];
  const card = art.cards?.find((item) => item.variant === 'accent') || art.cards?.[0];
  const chapter = ui.chapters[other.chapter];
  const deco = COVER_DECO[other.chapter % COVER_DECO.length];
  return `<span class="st-cover st-cover-${deco}" aria-hidden="true" style="--t:${other.chapter / 3}">
<img alt="" class="st-cover-photo" decoding="async" height="500" loading="lazy" sizes="(min-width: 768px) 30vw, 100vw" src="/assets/covers/${other.slug}-800.webp" srcset="/assets/covers/${other.slug}-480.webp 480w, /assets/covers/${other.slug}-800.webp 800w" width="800"/>
<span class="st-cover-shade"></span>
<span class="st-cover-deco"><i></i><i></i></span>
<span class="st-cover-chapter">${ui.chapterWord || 'Chapter'} ${chapter.n} · ${esc(chapter.name)}</span>
<span class="st-cover-badge">${ui.svcIcon(other.slug, 'svc-icon-light')}</span>
${card ? `<span class="st-cover-ui"><span class="st-cover-ui-ico">${ico(card.icon)}</span><span>${esc(card.title)}</span></span>` : ''}
</span>`;
};
export const related = ({ content, ui }) => {
  if (!content.related) return '';
  const others = content.related.slugs.map((slug) => ui.services.find((other) => other.slug === slug));
  return `<section class="st-section st-related" aria-labelledby="st-related-title">
<div class="st-container">
<div class="st-head st-head-row st-head-end">
<div>${eyebrow('Related services')}<h2 class="st-h2" id="st-related-title">${rich(content.related.title)}</h2></div>
${textLink('All services', '/services/')}
</div>
<ul class="st-related-grid" data-reveal-group>
${others.map((other) => `<li data-reveal="rise"><a class="st-related-card" href="/services/${other.slug}/">
${cover(other, ui)}
<span class="st-related-body"><span class="st-related-name">${esc(other.name)}</span><span class="st-related-intro">${esc(other.intro)}</span><span class="st-related-cta">Explore service${arrowSvg('st-link-ico')}</span></span>
</a></li>`).join('\n')}
</ul>
</div>
</section>`;
};

// ---------- 09 Final CTA ----------
export const finalCta = ({ content, ui }) => {
  const { finalCta: f } = content;
  return `<section class="st-section st-final" aria-labelledby="st-final-title">
<span aria-hidden="true" class="st-final-line"></span>
<div class="st-container">
<div class="st-final-grid">
<div class="st-final-copy">
${eyebrow(f.eyebrow, true)}
<h2 class="st-h2 st-h2-dark" id="st-final-title">${rich(f.title)}</h2>
<p class="st-lead st-lead-dark">${esc(f.body)}</p>
<div class="st-final-actions">${ui.primaryButton('Book a Consultation')}${ui.callButton(true)}</div>
<p class="st-final-note">No guaranteed scores or results. Terms are explained before you commit.</p>
</div>
<figure class="st-final-photo" data-reveal="fade">
<span aria-hidden="true" class="st-final-ring"></span>
<img alt="${esc(f.photo.alt)}" decoding="async" height="900" loading="lazy" sizes="(min-width: 1024px) 40vw, 100vw" src="/assets/${f.photo.file}.jpg" srcset="/assets/${f.photo.file}-800.jpg 800w, /assets/${f.photo.file}.jpg 1600w" width="1600"/>
</figure>
</div>
</div>
</section>`;
};

// ---------- Structured data: Service, BreadcrumbList, FAQPage (visible content only) ----------
export const structuredData = ({ service, content, ui, url }) => {
  const graph = [
    {
      '@type': 'Service',
      '@id': `${url}#service`,
      name: service.name,
      serviceType: service.name,
      description: content.seo.description,
      url,
      areaServed: { '@type': 'State', name: 'Florida' },
      provider: {
        '@type': 'FinancialService',
        '@id': `${ui.SITE_ORIGIN}/#organization`,
        name: 'InterCredit Solution',
        url: `${ui.SITE_ORIGIN}/`,
        telephone: '+1-786-220-5838',
        address: { '@type': 'PostalAddress', streetAddress: '13590 SW 134th Ave, Suite 203', addressLocality: 'Miami', addressRegion: 'FL', postalCode: '33186', addressCountry: 'US' },
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [['Home', '/'], ['Services', '/services/'], [service.name, `/services/${service.slug}/`]]
        .map(([name, path], index) => ({ '@type': 'ListItem', position: index + 1, name, item: `${ui.SITE_ORIGIN}${path}` })),
    },
  ];
  if (content.faqs?.length) {
    graph.push({ '@type': 'FAQPage', mainEntity: content.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  }
  return `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>`;
};

// ---------- Page assembly ----------
export const SECTION_ORDER = [serviceHero, situationScope, processTimeline, consultation, education, journey, faq, related, finalCta];

export const renderMasterService = ({ service, content, ui, assetVersion }) => {
  const url = `${ui.SITE_ORIGIN}/services/${service.slug}/`;
  const art = ui.artworks[service.slug];
  const head = [
    `<link href="${url}" rel="canonical"/>`,
    `<meta content="${url}" property="og:url"/>`,
    `<meta content="website" property="og:type"/>`,
    `<meta content="${esc(content.seo.title)}" property="og:title"/>`,
    `<meta content="${esc(content.seo.description)}" property="og:description"/>`,
    content.seo.ogImage ? `<meta content="${ui.SITE_ORIGIN}${content.seo.ogImage}" property="og:image"/>\n<meta content="1200" property="og:image:width"/>\n<meta content="630" property="og:image:height"/>\n<meta content="${esc(content.seo.ogImageAlt)}" property="og:image:alt"/>\n<meta content="summary_large_image" name="twitter:card"/>` : '',
    `<link rel="stylesheet" href="/assets/artwork.css?v=${assetVersion}"/>`,
    `<link rel="stylesheet" href="/assets/service-template.css?v=${assetVersion}"/>`,
    art?.human ? `<link rel="preload" as="image" href="${art.human.src}" imagesrcset="${art.human.srcset}" imagesizes="${art.human.sizes}" type="image/webp"/>` : '',
    `<script src="/assets/artwork.js?v=${assetVersion}" defer></script>`,
    `<script src="/assets/service-template.js?v=${assetVersion}" defer></script>`,
    structuredData({ service, content, ui, url }),
  ].filter(Boolean).join('\n');
  return {
    title: esc(content.seo.title),
    description: esc(content.seo.description),
    head: `\n${head}`,
    body: SECTION_ORDER.map((section) => section({ service, content, ui })).filter(Boolean).join('\n'),
  };
};

export { plain };
