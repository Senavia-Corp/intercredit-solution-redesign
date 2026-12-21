// MASTER SERVICE TEMPLATE — Negotiation of Collection Accounts in Court (batch 3). Source: kit 05 §S06 +
// current site copy. RELEASE BLOCKER (kit): counsel/owner verify service name, authority, licensing,
// jurisdiction and referrals before publishing. No legal advice, representation claim or guarantees.
import { bookingFaq, consultationExpectations, costFaq, journeyLink, processMeta, relatedTitle } from './shared.mjs';

export default {
  slug: 'negotiation-of-collection-accounts-in-court',
  designVariant: 'master-v1',
  editorialStatus: 'review',

  seo: {
    title: 'Collection Accounts in Court: Consultation in Miami | InterCredit',
    description: 'A collection account connected to a court notice? Understand your situation, the role of each professional and the next step to take. Book a consultation in Miami.',
    ogImage: '/assets/og/negotiation-of-collection-accounts-in-court.jpg',
    ogImageAlt: 'Collection Accounts in Court — an illustrated sample review of a collection case by InterCredit Solution',
  },

  hero: { lead: 'Stuck in a debt dispute? Understand your next step.' },

  situation: {
    eyebrow: 'Understanding your situation',
    title: 'Know what your situation <em>may require.</em>',
    body: 'A collection account connected to a court notice can feel urgent and confusing. Understanding what you received, and who can help with each part, is the first step.',
    items: [
      'A collection account connected to a court notice or lawsuit.',
      'Demands from a third-party collection agency or a debt buyer.',
      'Questions about talking with the collector or its attorney.',
      'Uncertainty about the difference between credit guidance and legal representation.',
    ],
  },

  scope: {
    title: 'Clarify the role of each professional.',
    intro: 'We help you understand your collection-related situation, explain what our service covers and identify when you need a qualified attorney.',
    items: [
      { icon: 'search', title: 'Context review', body: 'Discuss the collection account and the notice you received, at a high level.' },
      { icon: 'chat', title: 'Collector conversations', body: 'Understand how conversations with a collector work and what any agreement would require.' },
      { icon: 'user', title: 'Attorney referral', body: 'Identify when a qualified attorney is needed for legal advice or representation.' },
      { icon: 'plan', title: 'Next steps', body: 'Clarify the service scope available to you and the deadlines to keep in mind.' },
    ],
    limits: {
      title: 'What to know before you start',
      items: [
        'InterCredit does not provide legal advice or legal representation.',
        'Do not ignore a court notice: legal notices can have strict deadlines. Contact a qualified attorney promptly.',
        'No agreement, settlement or court outcome is guaranteed.',
        'Fees, timing and service scope are explained before you commit.',
      ],
      source: { label: 'CFPB: what should I do if I am sued by a debt collector or creditor?', href: 'https://www.consumerfinance.gov/ask-cfpb/what-should-i-do-if-im-sued-by-a-debt-collector-or-creditor-en-334/' },
    },
  },

  process: {
    ...processMeta,
    title: 'A clear order for <em>an urgent situation.</em>',
    lead: 'A court notice needs calm, ordered steps. Every engagement follows the same three moments.',
    steps: [
      { key: 'review', title: 'Review', body: 'We look at the collection account and the notice you received, and note any deadlines.' },
      { key: 'strategy', title: 'Strategy', body: 'We clarify what our service covers and when an attorney is needed.' },
      { key: 'guidance', title: 'Guidance', body: 'You know the next step, who to contact and how follow-up works.' },
    ],
  },

  consultation: {
    eyebrow: 'Your consultation',
    title: 'Clarify your next step.',
    body: 'Tell us about the collection account, without sharing case or account numbers on this page. If your notice has a deadline, also contact a qualified attorney right away. You decide whether to continue once you understand the terms.',
    expectations: consultationExpectations,
  },

  education: null,

  journey: {
    title: 'Where this service fits.',
    body: 'Collection accounts in court belong to the Resolve stage: exploring options for outstanding accounts. Not everyone follows the same sequence: your path may begin at any stage.',
    link: journeyLink,
  },

  faqs: [
    ['Does InterCredit provide legal representation?', 'No. InterCredit does not provide legal advice or legal representation. For those, consult a qualified attorney.'],
    ['Should I ignore a court notice while I wait for a consultation?', 'No. Court notices can have strict deadlines. Contact a qualified attorney promptly, even before your consultation.'],
    ['Can an agreement or court outcome be guaranteed?', 'No. Any agreement depends on the other party, and court outcomes are decided by the court.'],
    ['What can I expect from a consultation?', 'A conversation about the collection account, what our service covers and when an attorney is needed.'],
    costFaq,
    bookingFaq,
  ],

  related: { title: relatedTitle, slugs: ['debts-negotiation', 'credit-repair', 'credit-monitoring-report'] },

  finalCta: {
    eyebrow: 'Your next step',
    title: 'Get clear on the role of the available service.',
    body: 'Book a consultation to understand your collection account and the next step that fits.',
    photo: { file: 'photo-1620', alt: 'An InterCredit advisor meeting with a visitor in the Miami office' },
  },
};
