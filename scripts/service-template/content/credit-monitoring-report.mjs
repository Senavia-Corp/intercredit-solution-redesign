// MASTER SERVICE TEMPLATE — Credit Monitoring & Report (batch 1). Source: kit 05 §S03 + current site copy.
// Review gate (kit): monitoring scope, alerts, bureau coverage and frequency are NOT described as features;
// the page says they are confirmed before enrolling.
import { bookingFaq, consultationExpectations, costFaq, journeyLink, processMeta, relatedTitle } from './shared.mjs';

export default {
  slug: 'credit-monitoring-report',
  designVariant: 'master-v1',
  editorialStatus: 'review',

  seo: {
    title: 'Credit Monitoring & Report in Miami | InterCredit Solution',
    description: 'Keep track of changes on your credit report, understand what the reported information means and know when to ask questions. Book a consultation in Miami.',
    ogImage: '/assets/og/credit-monitoring-report.jpg',
    ogImageAlt: 'Credit Monitoring & Report — an illustrated sample credit activity view by InterCredit Solution',
  },

  hero: { lead: 'Let us keep a close eye on your credit.' },

  situation: {
    eyebrow: 'Understanding your situation',
    title: 'Stay informed about <em>reported changes.</em>',
    body: 'Credit reports change as lenders update their information. Knowing what changed, and whether it looks familiar, makes it easier to ask the right questions early.',
    items: [
      'Activity or an account on your report that you do not recognize.',
      'Recent updates to account information you want to understand.',
      'Preparing to apply for credit and wanting to know what lenders may see.',
      'Questions about the difference between a credit report and a credit score.',
    ],
  },

  scope: {
    title: 'A clearer view of your credit information.',
    intro: 'We help you read your credit information, notice the changes that deserve a closer look and understand what you can do about them.',
    items: [
      { icon: 'report', title: 'Report guidance', body: 'Understand the sections of a credit report and the types of information each one shows.' },
      { icon: 'history', title: 'Changes and activity', body: 'Go over recent updates and how reported changes are reviewed within the service you choose.' },
      { icon: 'search', title: 'Possible inaccuracies', body: 'Clarify how to raise questions about information that may be incorrect or unfamiliar.' },
      { icon: 'route', title: 'Next steps', body: 'Discuss whether monitoring fits your situation and what the available service includes.' },
    ],
    limits: {
      title: 'What to know before you start',
      items: [
        'Monitoring does not change your credit score and no result is guaranteed.',
        'What is monitored, how often and how you are kept informed are confirmed before you enroll.',
        'You can get free credit reports from each nationwide credit bureau at AnnualCreditReport.com.',
        'Fees, timing and service scope are explained before you commit.',
      ],
      source: { label: 'AnnualCreditReport.com: the official site for free credit reports', href: 'https://www.annualcreditreport.com/' },
    },
  },

  process: {
    ...processMeta,
    title: 'Clarity about <em>what changes.</em>',
    lead: 'Monitoring is useful when you know what you are looking at. Every engagement follows the same three moments.',
    steps: [
      { key: 'review', title: 'Review', body: 'We look at your current credit information and the questions behind it.' },
      { key: 'strategy', title: 'Strategy', body: 'We explain the monitoring scope available and how changes would be reviewed.' },
      { key: 'guidance', title: 'Guidance', body: 'You know what to watch for, how you will be kept informed and what to do next.' },
    ],
  },

  consultation: {
    eyebrow: 'Your consultation',
    title: 'Explore your monitoring options.',
    body: 'Tell us what you want to keep an eye on. In a first consultation the team answers your questions and explains what the available service includes. You decide whether to continue once you understand the terms.',
    expectations: consultationExpectations,
  },

  education: null,

  journey: {
    title: 'Where this service fits.',
    body: 'Monitoring belongs to the Protect stage: staying aware of your credit information over time. Not everyone follows the same sequence: your path may begin at any stage.',
    link: journeyLink,
  },

  faqs: [
    ['Does monitoring guarantee a higher score?', 'No. Monitoring helps you stay aware of reported changes; it does not change your score or guarantee any result.'],
    ['How will I be kept informed?', 'How and how often you are kept informed depends on the service you choose. It is explained before you enroll.'],
    ['What if I notice something unfamiliar?', 'Ask about it. The team can help you understand the information and the steps for verifying it or disputing information that may be inaccurate.'],
    ['What is the difference between a credit report and a credit score?', 'A credit report lists the information lenders report about your accounts. A score is a number calculated from that information by a scoring model.'],
    costFaq,
    bookingFaq,
  ],

  related: { title: relatedTitle, slugs: ['fraud-alert-system', 'credit-repair', 'update-personal-information-in-credit-bureaus'] },

  finalCta: {
    eyebrow: 'Your next step',
    title: 'Know what you are looking at.',
    body: 'Start with a consultation to talk through your credit information and learn whether monitoring fits your situation.',
    photo: { file: 'photo-1646', alt: 'InterCredit team members working at laptops at the front desk' },
  },
};
