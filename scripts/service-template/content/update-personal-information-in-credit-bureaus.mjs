// MASTER SERVICE TEMPLATE — Update Personal Information in Credit Bureaus (batch 1). Source: kit 05 §S08 +
// current site copy. Review gate (kit): no deletion of accurate history, no identity manipulation, no
// identity documents on open forms.
import { bookingFaq, consultationExpectations, costFaq, journeyLink, processMeta, relatedTitle } from './shared.mjs';

export default {
  slug: 'update-personal-information-in-credit-bureaus',
  designVariant: 'master-v1',
  editorialStatus: 'review',

  seo: {
    title: 'Update Personal Information on Credit Reports | InterCredit',
    description: 'Review the name, address and contact details on your credit reports and learn how to request corrections to inaccurate information. Book a consultation in Miami.',
    ogImage: '/assets/og/update-personal-information-in-credit-bureaus.jpg',
    ogImageAlt: 'Update Personal Information in Credit Bureaus — an illustrated sample personal information review by InterCredit Solution',
  },

  hero: { lead: 'Outdated personal information on your credit report can cause unnecessary headaches.' },

  situation: {
    eyebrow: 'Understanding your situation',
    title: 'When your <em>personal details</em> need review.',
    body: 'Your credit reports list personal details such as your name, addresses and employers. When those details are misspelled, outdated or different from one report to another, it helps to know how to review them.',
    items: [
      'A name that is misspelled or appears in different versions.',
      'Old or unfamiliar addresses listed on your report.',
      'Outdated employer or contact information.',
      'Personal details that differ between credit bureaus.',
    ],
  },

  scope: {
    title: 'A focused review of reported details.',
    intro: 'We go over the personal information on your reports with you and explain the appropriate way to request corrections to details that are inaccurate.',
    items: [
      { icon: 'user', title: 'Information comparison', body: 'Compare the personal details listed across your reports and note what looks inconsistent.' },
      { icon: 'report', title: 'Appropriate channels', body: 'Understand how corrections are requested with each credit bureau and with the companies that report information.' },
      { icon: 'check', title: 'Verification', body: 'Learn what proof a bureau may ask for and how to provide it through its own secure process.' },
      { icon: 'route', title: 'Next steps', body: 'Discuss the service scope that applies and what to expect from each request.' },
    ],
    limits: {
      title: 'What to know before you start',
      items: [
        'Corrections must reflect accurate information. Personal details cannot be changed to create a new credit identity.',
        'You can request corrections yourself with the credit bureaus, at no cost.',
        'Bureaus decide on each request and may ask you to verify your identity; no outcome or timeline is guaranteed.',
        'Fees, timing and service scope are explained before you commit.',
      ],
      source: { label: 'Consumer Financial Protection Bureau: how to dispute an error on your credit report', href: 'https://www.consumerfinance.gov/ask-cfpb/how-do-i-dispute-an-error-on-my-credit-report-en-314/' },
    },
  },

  process: {
    ...processMeta,
    title: 'Accurate details, <em>step by step.</em>',
    lead: 'Personal information is simple to describe and easy to get wrong across three bureaus. Every engagement follows the same three moments.',
    steps: [
      { key: 'review', title: 'Review', body: 'We compare the personal details on your reports and identify what looks outdated or inconsistent.' },
      { key: 'strategy', title: 'Strategy', body: 'We explain the appropriate channel for each correction and the proof that may be requested.' },
      { key: 'guidance', title: 'Guidance', body: 'You know which requests are in progress, who decides on them and what comes next.' },
    ],
  },

  consultation: {
    eyebrow: 'Your consultation',
    title: 'Ask about the information reported.',
    body: 'Tell us which details look wrong. In a first consultation the team reviews your questions and explains how corrections are requested. You decide whether to continue once you understand the terms.',
    expectations: consultationExpectations,
  },

  education: null,

  journey: {
    title: 'Where this service fits.',
    body: 'Updating personal information belongs to the Correct stage: making sure what is reported about you is accurate. Not everyone follows the same sequence: your path may begin at any stage.',
    link: journeyLink,
  },

  faqs: [
    ['Can I correct inaccurate personal information myself?', 'Yes. You can request corrections directly with the credit bureaus and with the companies that report information, at no cost.'],
    ['Can I create a new credit identity by changing my information?', 'No. Corrections must reflect accurate information. Creating a new credit identity is illegal.'],
    ['Why do old addresses appear on my report?', 'Credit reports can keep previous addresses that lenders reported in the past. An old address you lived at is not necessarily an error.'],
    ['How long does an update take?', 'It depends on each bureau and on the information involved. No timeline is guaranteed; the expected steps are explained before you start.'],
    costFaq,
    ['Should I send identity documents through this website?', 'No. Booking only asks for your name, email and cell phone. If documents are needed later, you will be told how to provide them through a secure process.'],
  ],

  related: { title: relatedTitle, slugs: ['credit-repair', 'credit-monitoring-report', 'fraud-alert-system'] },

  finalCta: {
    eyebrow: 'Your next step',
    title: 'Start with a clearer view of your reported information.',
    body: 'Book a consultation to go over the personal details on your reports and the appropriate way to request corrections.',
    photo: { file: 'photo-1652', alt: 'InterCredit team members filling in paperwork together at the front desk' },
  },
};
