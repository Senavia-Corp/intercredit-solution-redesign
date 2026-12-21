// MASTER SERVICE TEMPLATE — Fraud Alert Protection (batch 1). Source: kit 05 §S04 + current site copy.
// Review gate (kit): education, alerts, freezes and recovery are kept distinct; no guarantee of identity
// protection; no request for credentials.
import { bookingFaq, consultationExpectations, costFaq, journeyLink, processMeta, relatedTitle } from './shared.mjs';

export default {
  slug: 'fraud-alert-system',
  designVariant: 'master-v1',
  editorialStatus: 'review',

  seo: {
    title: 'Fraud Alert Protection in Miami | InterCredit Solution',
    description: 'Unfamiliar inquiries or accounts on your credit report? Understand fraud alerts, credit freezes and the official steps for identity theft. Book a consultation in Miami.',
    ogImage: '/assets/og/fraud-alert-system.jpg',
    ogImageAlt: 'Fraud Alert Protection — an illustrated sample review of unfamiliar credit activity by InterCredit Solution',
  },

  hero: { lead: 'Stay ahead of suspicious activity.' },

  situation: {
    eyebrow: 'Understanding your situation',
    title: 'Take unfamiliar activity <em>seriously.</em>',
    body: 'An inquiry you did not make, an account you did not open or a data breach notice can be unsettling. Understanding what you are seeing, and the protective steps available, helps you act calmly.',
    items: [
      'An inquiry or account on your report that you do not recognize.',
      'A notice that your personal information was part of a data breach.',
      'Questions about the difference between a fraud alert and a credit freeze.',
      'Information that may be the result of identity theft.',
    ],
  },

  scope: {
    title: 'Understand the protective steps available.',
    intro: 'We help you review what concerns you, explain the options that may apply and point you to the official resources for each step.',
    items: [
      { icon: 'search', title: 'Information review', body: 'Go over the credit activity that concerns you and note what you do not recognize.' },
      { icon: 'shield', title: 'Protection options', body: 'Understand fraud alerts, credit freezes and when each one may apply.' },
      { icon: 'report', title: 'Official resources', body: 'Learn where to report suspected identity theft and how to contact the credit bureaus.' },
      { icon: 'bell', title: 'Follow-up', body: 'Discuss the available service scope and how unusual activity would be followed up.' },
    ],
    limits: {
      title: 'What to know before you start',
      items: [
        'No protective measure can guarantee that fraud will not happen.',
        'You can place a fraud alert or a credit freeze yourself with the credit bureaus, free of charge.',
        'Do not share passwords, PINs, your SSN or account numbers on this website.',
        'Fees, timing and service scope are explained before you commit.',
      ],
      source: { label: 'IdentityTheft.gov (FTC): report identity theft and get a recovery plan', href: 'https://www.identitytheft.gov/' },
    },
  },

  process: {
    ...processMeta,
    title: 'Calm steps for <em>unfamiliar activity.</em>',
    lead: 'A fraud concern needs a clear order of steps, not panic. Every engagement follows the same three moments.',
    steps: [
      { key: 'review', title: 'Review', body: 'We look at the activity that concerns you and separate what you recognize from what you do not.' },
      { key: 'strategy', title: 'Strategy', body: 'We explain the protective options and the official resources that may apply.' },
      { key: 'guidance', title: 'Guidance', body: 'You know which steps to take, in what order, and how follow-up works.' },
    ],
  },

  consultation: {
    eyebrow: 'Your consultation',
    title: 'Get clarity about unfamiliar activity.',
    body: 'Tell us what you noticed, without sharing sensitive numbers on this page. In a first consultation the team answers your questions and explains the options available. You decide whether to continue once you understand the terms.',
    expectations: consultationExpectations,
  },

  education: { segment: 2 },

  journey: {
    title: 'Where this service fits.',
    body: 'Fraud alert protection belongs to the Protect stage: reducing uncertainty around your credit information. Not everyone follows the same sequence: your path may begin at any stage.',
    link: journeyLink,
  },

  faqs: [
    ['Can a fraud alert prevent all fraud?', 'No. A fraud alert asks lenders to take extra steps to verify your identity, but no protective measure can prevent every case of fraud.'],
    ['Can I place a fraud alert myself?', 'Yes. You can contact any one of the nationwide credit bureaus to place a fraud alert, free of charge; that bureau notifies the other two.'],
    ['What is the difference between a fraud alert and a credit freeze?', 'A fraud alert asks lenders to verify your identity before opening credit. A credit freeze restricts access to your credit report until you lift it. Both are free.'],
    ['Where can I report suspected identity theft?', 'IdentityTheft.gov, from the Federal Trade Commission, is the official place to report identity theft and get a recovery plan.'],
    costFaq,
    bookingFaq,
  ],

  related: { title: relatedTitle, slugs: ['credit-monitoring-report', 'update-personal-information-in-credit-bureaus', 'credit-repair'] },

  finalCta: {
    eyebrow: 'Your next step',
    title: 'Understand the next step for your concern.',
    body: 'Book a consultation to talk through the activity you noticed and the protective options that may apply.',
    photo: { file: 'photo-1657', alt: 'InterCredit team members working at the front desk of the Miami office' },
  },
};
