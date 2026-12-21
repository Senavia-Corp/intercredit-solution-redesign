// MASTER SERVICE TEMPLATE — Add Existing Credit Cards to Credit History (batch 3). Source: kit 05 §S09 +
// current site copy. RELEASE BLOCKER (kit): confirm genuine scope with owner and compliance. Only cards the
// client already holds; no tradeline sales, fabricated history or misrepresented account relationships.
import { bookingFaq, consultationExpectations, costFaq, journeyLink, processMeta, relatedTitle } from './shared.mjs';

export default {
  slug: 'add-existing-credit-cards-to-credit-history',
  designVariant: 'master-v1',
  editorialStatus: 'review',

  seo: {
    title: 'Existing Credit Cards on Your Credit Report | InterCredit',
    description: 'A card you already hold is missing from your credit report? Understand how issuers report accounts and the truthful ways to follow up. Book a consultation in Miami.',
    ogImage: '/assets/og/add-existing-credit-cards-to-credit-history.jpg',
    ogImageAlt: 'Existing Credit Cards — an illustrated sample review of how a card is reported, by InterCredit Solution',
  },

  hero: { lead: 'Do you have credit cards that are not showing in your credit history?' },

  situation: {
    eyebrow: 'Understanding your situation',
    title: 'Know what each report <em>shows about your cards.</em>',
    body: 'Not every account appears on every credit report. How a card is reported depends on the issuer, the bureau and your relationship to the account.',
    items: [
      'A card you already hold does not appear on your credit report.',
      'A card appears on one bureau\'s report but not on another.',
      'Questions about being an account holder or an authorized user.',
      'A thin credit file and questions about what is being reported.',
    ],
  },

  scope: {
    title: 'Explore the reporting context.',
    intro: 'We help you review the cards you already hold, understand how they are reported and the truthful ways to clarify information with the issuer or bureau.',
    items: [
      { icon: 'card', title: 'Existing account review', body: 'Go over the cards you already hold and how each one appears on your reports.' },
      { icon: 'report', title: 'Reporting considerations', body: 'Understand how reporting depends on the issuer, the bureau and the account.' },
      { icon: 'user', title: 'Account relationship', body: 'Clarify the difference between an account holder and an authorized user.' },
      { icon: 'plan', title: 'Next steps', body: 'Discuss truthful ways to follow up with the issuer or the bureaus.' },
    ],
    limits: {
      title: 'What to know before you start',
      items: [
        'Only accounts you already hold are reviewed. InterCredit does not sell or add tradelines.',
        'Each issuer decides whether and how it reports an account; not every card can be added.',
        'No change to your credit score is guaranteed.',
        'Fees, timing and service scope are explained before you commit.',
      ],
      source: { label: 'CFPB: credit reports and scores, explained', href: 'https://www.consumerfinance.gov/consumer-tools/credit-reports-and-scores/' },
    },
  },

  process: {
    ...processMeta,
    title: 'See how your cards <em>are reported.</em>',
    lead: 'Understanding what each issuer reports comes before any follow-up. Every engagement follows the same three moments.',
    steps: [
      { key: 'review', title: 'Review', body: 'We look at the cards you already hold and how each one appears on your reports.' },
      { key: 'strategy', title: 'Strategy', body: 'We explain the reporting considerations and the truthful follow-up options.' },
      { key: 'guidance', title: 'Guidance', body: 'You know which cards to follow up on, with whom, and what happens next.' },
    ],
  },

  consultation: {
    eyebrow: 'Your consultation',
    title: 'Clarify questions about your existing cards.',
    body: 'Tell us which cards you want to understand, without sharing card numbers on this page. In a first consultation the team answers your questions and explains the scope that may apply. You decide whether to continue once you understand the terms.',
    expectations: consultationExpectations,
  },

  education: null,

  journey: {
    title: 'Where this service fits.',
    body: 'Existing credit cards belong to the Grow stage: building a credit history that reflects responsible use. Not everyone follows the same sequence: your path may begin at any stage.',
    link: journeyLink,
  },

  faqs: [
    ['Can every existing card be added to a credit report?', 'No. Each issuer decides whether and how it reports an account to the credit bureaus.'],
    ['Will adding an account guarantee a score increase?', 'No. No change to your credit score is guaranteed.'],
    ['Do you sell tradelines or add cards I do not hold?', 'No. Only cards you already hold are reviewed, and your relationship to each account is described truthfully.'],
    ['Do I need to provide card details online?', 'No. Do not send card numbers or account credentials through this website or any public form.'],
    costFaq,
    bookingFaq,
  ],

  related: { title: relatedTitle, slugs: ['credit-repair', 'credit-monitoring-report', 'establishing-credit-for-foreign-investors'] },

  finalCta: {
    eyebrow: 'Your next step',
    title: 'Understand how your existing accounts are reported.',
    body: 'Book a consultation to review the cards you already hold and the follow-up that may apply.',
    photo: { file: 'photo-1633', alt: 'An InterCredit advisor reviewing paperwork with a visitor at the office' },
  },
};
