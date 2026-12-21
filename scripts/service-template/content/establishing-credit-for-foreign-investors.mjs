// MASTER SERVICE TEMPLATE — Establishing Credit for Foreign Investors (batch 2). Source: kit 05 §S05 + current
// site copy. Review gate (kit): no promise of SSN/ITIN access, financing, approval, status or immigration
// outcomes; credit guidance is not legal or immigration advice.
import { bookingFaq, consultationExpectations, costFaq, journeyLink, processMeta, relatedTitle } from './shared.mjs';

export default {
  slug: 'establishing-credit-for-foreign-investors',
  designVariant: 'master-v1',
  editorialStatus: 'review',

  seo: {
    title: 'Establishing U.S. Credit for Foreign Investors | InterCredit',
    description: 'New to the U.S. credit system? Understand how credit reporting works, what institutions may ask for and where to start building a U.S. credit history. Book in Miami.',
    ogImage: '/assets/og/establishing-credit-for-foreign-investors.jpg',
    ogImageAlt: 'Establishing Credit for Foreign Investors — an illustrated sample U.S. credit starting plan by InterCredit Solution',
  },

  hero: { lead: 'At InterCredit, we help international investors navigate the U.S. credit system with tailored solutions.' },

  situation: {
    eyebrow: 'Understanding your situation',
    title: 'A clearer starting point in <em>a new credit system.</em>',
    body: 'Credit in the United States works differently from many other countries. Understanding how history is built and reported helps you plan your first steps with confidence.',
    items: [
      'Little or no U.S. credit history yet.',
      'Questions about how U.S. credit reporting works.',
      'What documentation a bank or lender may request.',
      'Buying property or running a business across borders.',
    ],
  },

  scope: {
    title: 'Explore the foundations of U.S. credit.',
    intro: 'We help you understand the U.S. credit system, the questions institutions may ask and the steps that may apply to your situation.',
    items: [
      { icon: 'globe', title: 'Credit system overview', body: 'Learn how credit is reported in the U.S. and the common factors that shape a credit history.' },
      { icon: 'folder', title: 'Requirements discussion', body: 'Review questions about documentation and eligibility; each institution sets its own rules.' },
      { icon: 'card', title: 'First credit steps', body: 'Understand common ways a credit history is started and what each one involves.' },
      { icon: 'plan', title: 'Next steps', body: 'Discuss the services or resources that may apply to your goals.' },
    ],
    limits: {
      title: 'What to know before you start',
      items: [
        'Lenders and other institutions decide eligibility and approval independently.',
        'Credit guidance is not legal, tax or immigration advice. Consult a qualified professional for those matters.',
        'Documents are only requested through an authorized secure channel, never on this website.',
        'Fees, timing and service scope are explained before you commit.',
      ],
      source: { label: 'CFPB: credit reports and scores, explained', href: 'https://www.consumerfinance.gov/consumer-tools/credit-reports-and-scores/' },
    },
  },

  process: {
    ...processMeta,
    title: 'Your first steps in <em>U.S. credit.</em>',
    lead: 'Starting in a new credit system is easier with a clear map. Every engagement follows the same three moments.',
    steps: [
      { key: 'review', title: 'Review', body: 'We look at your background, your goals in the U.S. and the credit history you have today.' },
      { key: 'strategy', title: 'Strategy', body: 'We explain the requirements and the first credit steps that may apply.' },
      { key: 'guidance', title: 'Guidance', body: 'You know which resources fit and what the next step is.' },
    ],
  },

  consultation: {
    eyebrow: 'Your consultation',
    title: 'Explore your starting point.',
    body: 'Tell us about your plans in the U.S., without sharing passport, tax ID or account numbers on this page. In a first consultation the team answers your questions and explains the scope that may apply. You decide whether to continue once you understand the terms.',
    expectations: consultationExpectations,
  },

  education: null,

  journey: {
    title: 'Where this service fits.',
    body: 'Establishing U.S. credit belongs to the Grow stage: building a credit history that can support future goals. Not everyone follows the same sequence: your path may begin at any stage.',
    link: journeyLink,
  },

  faqs: [
    ['Does establishing credit guarantee approval?', 'No. Lenders and other institutions determine eligibility and approval independently.'],
    ['Is this service legal or immigration advice?', 'No. Credit guidance is not legal, tax or immigration advice. Consult a qualified professional for those matters.'],
    ['What documents are required?', 'Requirements depend on each institution and on the service that applies. They are confirmed through an authorized secure channel, never on this website.'],
    ['Can I start without a U.S. credit history?', 'Many people start with little or no U.S. history. The consultation explains common first steps and what each one involves.'],
    costFaq,
    bookingFaq,
  ],

  related: { title: relatedTitle, slugs: ['credit-repair', 'corporate-credit-counseling', 'credit-monitoring-report'] },

  finalCta: {
    eyebrow: 'Your next step',
    title: 'Understand the U.S. credit system before your next step.',
    body: 'Book a consultation to talk through your plans and the first credit steps that may apply.',
    photo: { file: 'photo-1636', alt: 'An InterCredit advisor reviewing a document with a visitor at the office' },
  },
};
