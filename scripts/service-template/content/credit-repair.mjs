// MASTER SERVICE TEMPLATE — content for Credit Repair & Consulting (pilot, designVariant 'master-v1').
// Editorial content only: layout and motion live in ../sections.mjs and ../artwork.mjs; the global
// facts (phone, consultation lengths, booking widget, Google rating) come from build-pages.mjs.
// Claims rules (CROA / FTC): no score changes, deletions, approvals, timelines or prices. Every
// limit below is visible on the page. Source: INTERCREDIT-SERVICE-DESIGN-KIT 04 + current site copy,
// reconciled in docs/service-experience/decisions.md.
export default {
  slug: 'credit-repair',
  designVariant: 'master-v1',
  editorialStatus: 'review', // draft | review | approved — only 'approved' may ship to production.

  seo: {
    title: 'Credit Repair & Consulting in Miami | InterCredit Solution',
    description: 'Understand your credit report, review information that may be inaccurate and discuss personalized next steps with InterCredit Solution in Miami. Book a consultation.',
    ogImage: '/assets/og/credit-repair.jpg',
    ogImageAlt: 'Credit Repair & Consulting — an illustrated sample credit profile review by InterCredit Solution',
  },

  hero: {
    // H1 and lead are the approved hero copy (preserved).
    lead: 'Personalized advice for your situation, starting with a careful look at what is affecting your credit profile.',
  },

  situation: {
    eyebrow: 'Understanding your situation',
    title: 'Make sense of your <em>credit report.</em>',
    body: 'A credit report can contain information that is difficult to interpret. If an account looks unfamiliar, appears more than once, or shows details you believe are incorrect, understanding that information is a useful first step.',
    items: [
      'Account information that may be inaccurate or incomplete.',
      'Duplicate entries or accounts you do not recognize.',
      'Personal information that may need to be reviewed.',
      'Questions about how payment history or credit utilization is reported.',
    ],
  },

  scope: {
    title: 'A review focused on your situation.',
    intro: 'Instead of assuming one approach fits everyone, we start by understanding your questions and goals. Together we clarify what the information means, identify what may warrant further review, and explain the next steps available to you.',
    items: [
      { icon: 'report', title: 'Credit information review', body: 'Go over the account details and reported information that relate to your questions.' },
      { icon: 'search', title: 'Possible inaccuracies', body: 'Identify information that may need to be verified, such as possible duplicates or inconsistencies.' },
      { icon: 'factors', title: 'How credit factors work', body: 'Understand how reported information relates to common credit factors. This is an explanation, not a score forecast.' },
      { icon: 'route', title: 'Personalized next steps', body: 'Discuss which services or actions may fit your situation, what they involve and what to expect.' },
    ],
    limits: {
      title: 'What to know before you start',
      items: [
        'No specific credit score, deletion, approval or timeline is guaranteed.',
        'Accurate, current negative information cannot be removed just because it is unfavorable.',
        'You can dispute inaccurate information yourself with the credit bureaus, at no cost.',
        'Fees, timing and service scope depend on your situation and are explained before you commit.',
      ],
      source: { label: 'Consumer Financial Protection Bureau: removing negative information', href: 'https://www.consumerfinance.gov/ask-cfpb/is-it-possible-to-remove-accurate-negative-information-from-my-credit-report-en-1249/' },
    },
  },

  process: {
    eyebrow: 'How we work',
    title: 'A strategy built around <em>your situation.</em>',
    lead: 'Credit questions rarely come from one isolated issue. Every engagement follows the same three moments, shaped by what you need.',
    steps: [
      { key: 'review', title: 'Review', body: 'We start with your goals and the credit information related to your questions.' },
      { key: 'strategy', title: 'Strategy', body: 'We explain the possible next steps and the services that may apply to what we discussed.' },
      { key: 'guidance', title: 'Guidance', body: 'You move forward knowing the process, the agreed scope and what comes next.' },
    ],
    link: { label: 'See how it works', href: '/#personalized-strategy' },
  },

  consultation: {
    eyebrow: 'Your consultation',
    title: 'Start with a conversation.',
    body: 'Tell us what you would like to understand. In a first consultation the team answers your questions, explains the service scope and helps you identify the next step. You decide whether to continue once you understand the terms.',
    // Facts confirmed on the current site (utility bar, hero, booking widget fields).
    expectations: [
      { icon: 'calendar', text: 'Choose a 15, 30 or 60-minute consultation' },
      { icon: 'pin', text: 'In person at our Miami office or remote' },
      { icon: 'user', text: 'Only your name, email and cell phone to book' },
      { icon: 'shield', text: 'No credit reports, SSN or account numbers on this page' },
    ],
  },

  // Despierta América segment on this topic (as published; Spanish). Omitted when null.
  education: { segment: 1 },

  journey: {
    title: 'Where this service fits.',
    body: 'Credit repair and consulting focuses on understanding reporting concerns and on information that may need further review. Not everyone follows the same sequence: your path may begin at any stage.',
    link: { label: 'Explore the full journey', href: '/#financial-journey' },
  },

  faqs: [
    ['What can I expect from an initial consultation?', 'You can discuss your goals, ask questions about your credit information and learn which options may be relevant. The scope and the terms that apply are explained before you decide whether to move forward.'],
    ['Can I dispute inaccurate information myself?', 'Yes. You can dispute information you believe is inaccurate directly with the credit bureaus and with the company that reported it, at no cost. A consultation can help you understand which questions to ask.'],
    ['Can accurate negative information be removed?', 'No. Accurate, current negative information cannot be legitimately removed just because it is unfavorable. What may be done depends on the facts and the applicable rules.'],
    ['Will my credit score go up by a certain amount or date?', 'No specific score change or timeline is guaranteed. Scores change for many reasons, and timing depends on the service, the situation and the third parties involved.'],
    ['How much does the service cost?', 'Fees vary depending on the service and the complexity of the situation. All costs are explained before you make any commitment to a service.'],
    ['Do I need to send documents to book?', 'No. Booking only asks for your name, email and cell phone, plus an optional note. Please do not include account numbers, your Social Security number or credit reports in that note.'],
  ],

  related: {
    title: 'Explore other ways InterCredit can help.',
    slugs: ['credit-monitoring-report', 'update-personal-information-in-credit-bureaus', 'add-existing-credit-cards-to-credit-history'],
  },

  finalCta: {
    eyebrow: 'Your next step',
    title: 'Understand where you stand. Explore what comes next.',
    body: 'Start with a consultation to talk through your questions and learn which options may be relevant to your situation.',
    photo: { file: 'photo-1638', alt: 'An InterCredit advisor going over a printed document with a visitor at her desk' },
  },
};
