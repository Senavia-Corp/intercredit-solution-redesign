// MASTER SERVICE TEMPLATE — Debt Negotiation (batch 2). Source: kit 05 §S02 + current site copy.
// Review gate (kit): confirm exact scope, authority to negotiate, risks and disclosures. No instruction to
// stop paying creditors, no promise of lower payments, reduced balances or removed fees.
import { bookingFaq, consultationExpectations, costFaq, journeyLink, processMeta, relatedTitle } from './shared.mjs';

export default {
  slug: 'debts-negotiation',
  designVariant: 'master-v1',
  editorialStatus: 'review',

  seo: {
    title: 'Debt Negotiation Consulting in Miami | InterCredit Solution',
    description: 'Questions about past-due balances or collection accounts? Understand the options, terms and trade-offs before any arrangement. Book a consultation in Miami.',
    ogImage: '/assets/og/debts-negotiation.jpg',
    ogImageAlt: 'Debt Negotiation — an illustrated sample review of outstanding accounts by InterCredit Solution',
  },

  hero: { lead: 'Leave the tough conversations to us.' },

  situation: {
    eyebrow: 'Understanding your situation',
    title: 'Know your options <em>before you decide.</em>',
    body: 'Outstanding accounts raise different questions depending on the creditor, the account status and your circumstances. Understanding them first helps you weigh any arrangement calmly.',
    items: [
      'A past-due credit card, medical account or personal balance.',
      'A collection account and questions about what it means.',
      'A proposed arrangement and terms you want to understand.',
      'How an arrangement may affect your other obligations.',
    ],
  },

  scope: {
    title: 'Understand the available paths.',
    intro: 'We help you review the accounts that concern you, explain the approaches that may apply and what each one involves before anything is agreed.',
    items: [
      { icon: 'accounts', title: 'Account review', body: 'Go over the balance, status and creditor information for each account you want to discuss.' },
      { icon: 'route', title: 'Options discussion', body: 'Review the possible approaches, their terms and their trade-offs, where applicable.' },
      { icon: 'chat', title: 'Creditor conversations', body: 'Understand how conversations with creditors work and what a creditor must agree to.' },
      { icon: 'plan', title: 'Next steps', body: 'Clarify the scope of any authorized assistance and what happens after an agreement.' },
    ],
    limits: {
      title: 'What to know before you start',
      items: [
        'Creditors decide whether to accept any arrangement; no lower payment or reduced balance is guaranteed.',
        'Arrangements can have consequences for your credit and, in some cases, taxes. They are explained before you decide.',
        'Do not stop paying a creditor without understanding the consequences.',
        'Fees, timing and service scope are explained before you commit, and no fee is charged before the service is provided.',
      ],
      source: { label: 'CFPB: what is a debt relief program and should I use one?', href: 'https://www.consumerfinance.gov/ask-cfpb/what-is-a-debt-relief-program-and-how-do-i-know-if-i-should-use-one-en-1457/' },
    },
  },

  process: {
    ...processMeta,
    title: 'Clear steps for <em>difficult conversations.</em>',
    lead: 'Debt questions need context before any call to a creditor. Every engagement follows the same three moments.',
    steps: [
      { key: 'review', title: 'Review', body: 'We look at your outstanding accounts, their status and what matters most to you.' },
      { key: 'strategy', title: 'Strategy', body: 'We explain the approaches that may apply, their terms and their trade-offs.' },
      { key: 'guidance', title: 'Guidance', body: 'You know what is being discussed with each creditor and what happens next.' },
    ],
  },

  consultation: {
    eyebrow: 'Your consultation',
    title: 'Discuss your debt-related questions.',
    body: 'Tell us which accounts concern you, without sharing account numbers on this page. In a first consultation the team answers your questions and explains whether the service may apply. You decide whether to continue once you understand the terms.',
    expectations: consultationExpectations,
  },

  education: null,

  journey: {
    title: 'Where this service fits.',
    body: 'Debt negotiation belongs to the Resolve stage: exploring options for outstanding accounts. Not everyone follows the same sequence: your path may begin at any stage.',
    link: journeyLink,
  },

  faqs: [
    ['Is a lower payment guaranteed?', 'No. Any arrangement depends on your circumstances and on what the creditor agrees to. No reduction in payments, balances or fees is guaranteed.'],
    ['Should I stop paying my creditors?', 'No one should stop paying a creditor without understanding the consequences, which can include late fees, collection activity and effects on your credit. Discuss your situation first.'],
    ['What can I expect from a consultation?', 'A conversation about the accounts that concern you, the service scope available and the possible next steps.'],
    ['Can an arrangement affect my credit?', 'It can. How an account is reported after an arrangement depends on the creditor and the terms. This is explained before you decide.'],
    costFaq,
    bookingFaq,
  ],

  related: { title: relatedTitle, slugs: ['negotiation-of-collection-accounts-in-court', 'credit-repair', 'corporate-credit-counseling'] },

  finalCta: {
    eyebrow: 'Your next step',
    title: 'Start by understanding your options.',
    body: 'Book a consultation to talk through the accounts that concern you and the approaches that may apply.',
    photo: { file: 'photo-1602', alt: 'An InterCredit advisor meeting with two visitors at the round table of the Miami office' },
  },
};
