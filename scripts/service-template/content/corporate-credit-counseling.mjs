// MASTER SERVICE TEMPLATE — Corporate Credit Counseling (batch 2). Source: kit 05 §S07 + current site copy.
// Review gate (kit): business vs personal credit scope; no promise of financing, approval or institutional
// status; InterCredit does not lend.
import { bookingFaq, consultationExpectations, costFaq, journeyLink, processMeta, relatedTitle } from './shared.mjs';

export default {
  slug: 'corporate-credit-counseling',
  designVariant: 'master-v1',
  editorialStatus: 'review',

  seo: {
    title: 'Corporate Credit Counseling in Miami | InterCredit Solution',
    description: 'Questions about your business credit profile, reported accounts or vendor terms? Get a structured review of your company\'s credit information. Book in Miami.',
    ogImage: '/assets/og/corporate-credit-counseling.jpg',
    ogImageAlt: 'Corporate Credit Counseling — an illustrated sample business credit profile review by InterCredit Solution',
  },

  hero: { lead: 'Managing corporate credit effectively is crucial for maintaining financial stability and business growth.' },

  situation: {
    eyebrow: 'Understanding your situation',
    title: 'Make sense of your <em>business credit profile.</em>',
    body: 'A company\'s credit information is reported differently from personal credit. Knowing what is reported, and by whom, makes it easier to plan with lenders, vendors and partners.',
    items: [
      'Questions about how business credit is reported and who reports it.',
      'Reported business accounts or vendor terms you want to understand.',
      'Business balances that need a clearer plan.',
      'Preparing your company for a conversation with a lender or vendor.',
    ],
  },

  scope: {
    title: 'Credit guidance for business questions.',
    intro: 'We help you review your company\'s reported information, understand the options that may apply and organize the next steps.',
    items: [
      { icon: 'building', title: 'Business credit context', body: 'Discuss the information relevant to your company\'s credit profile and how it differs from personal credit.' },
      { icon: 'report', title: 'Reporting review', body: 'Clarify questions about the business accounts and payment history that are reported.' },
      { icon: 'folder', title: 'Debt organization', body: 'Review business balances and vendor terms, and the approaches that may apply.' },
      { icon: 'plan', title: 'Next steps', body: 'Explain the consulting scope that applies to your company and how to proceed.' },
    ],
    limits: {
      title: 'What to know before you start',
      items: [
        'InterCredit does not lend. Financing decisions remain with each lender or vendor.',
        'Business and personal credit are separate; the scope that applies to your company is confirmed first.',
        'No improvement to a business credit profile is guaranteed.',
        'Fees, timing and service scope are explained before you commit.',
      ],
      source: { label: 'SBA: how to establish business credit for the first time', href: 'https://www.sba.gov/blog/how-establish-business-credit-first-time' },
    },
  },

  process: {
    ...processMeta,
    title: 'A structured view of <em>your company\'s credit.</em>',
    lead: 'Business credit questions are clearer with the full context. Every engagement follows the same three moments.',
    steps: [
      { key: 'review', title: 'Review', body: 'We look at your company\'s reported information, balances and goals.' },
      { key: 'strategy', title: 'Strategy', body: 'We discuss the options that may apply and how they fit your business.' },
      { key: 'guidance', title: 'Guidance', body: 'Your company knows the agreed next steps and how follow-up works.' },
    ],
  },

  consultation: {
    eyebrow: 'Your consultation',
    title: 'Start a conversation about your business credit.',
    body: 'Tell us about your company and its questions, without sharing account or tax ID numbers on this page. In a first consultation the team explains the scope that may apply. You decide whether to continue once you understand the terms.',
    expectations: consultationExpectations,
  },

  education: null,

  journey: {
    title: 'Where this service fits.',
    body: 'Corporate credit counseling belongs to the Resolve stage: organizing business credit and debt questions. Not every company follows the same sequence: your path may begin at any stage.',
    link: journeyLink,
  },

  faqs: [
    ['Does a consultation guarantee business financing?', 'No. InterCredit does not lend, and financing decisions remain with each lender or vendor.'],
    ['Is this the same as personal credit consulting?', 'No. Business credit is reported separately and the relevant information can differ. The scope that applies to your company is confirmed first.'],
    ['Can I discuss several business credit questions?', 'Yes. When you book, mention the topics in the optional note, without account or tax ID numbers, so the team can confirm what the consultation covers.'],
    ['What kind of companies do you work with?', 'Commercial entities such as LLCs and corporations with questions about reported credit, balances or vendor terms.'],
    costFaq,
    bookingFaq,
  ],

  related: { title: relatedTitle, slugs: ['debts-negotiation', 'establishing-credit-for-foreign-investors', 'credit-repair'] },

  finalCta: {
    eyebrow: 'Your next step',
    title: 'Understand your company\'s next step.',
    body: 'Book a consultation to talk through your business credit questions and the scope that may apply.',
    photo: { file: 'photo-1618', alt: 'An InterCredit advisor meeting with two visitors in a Miami office meeting room' },
  },
};
