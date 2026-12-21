// MASTER SERVICE TEMPLATE — entry point. Registry of content modules (one per service that has
// opted in) + validation. To move a service onto the template: add content/<slug>.mjs, give it an
// A2 config in artwork.mjs (optional: without one the artwork column is left out) and set
// designVariant 'master-v1'. Rollback = set it back to 'legacy'; URLs and data stay as they are.
import addExistingCards from './content/add-existing-credit-cards-to-credit-history.mjs';
import corporateCredit from './content/corporate-credit-counseling.mjs';
import creditMonitoring from './content/credit-monitoring-report.mjs';
import creditRepair from './content/credit-repair.mjs';
import debtsNegotiation from './content/debts-negotiation.mjs';
import foreignInvestors from './content/establishing-credit-for-foreign-investors.mjs';
import fraudAlert from './content/fraud-alert-system.mjs';
import collectionInCourt from './content/negotiation-of-collection-accounts-in-court.mjs';
import updatePersonalInfo from './content/update-personal-information-in-credit-bureaus.mjs';
import { validateServiceContent } from './schema.mjs';
import addExistingCardsEs from './content/es/add-existing-credit-cards-to-credit-history.mjs';
import corporateCreditEs from './content/es/corporate-credit-counseling.mjs';
import creditMonitoringEs from './content/es/credit-monitoring-report.mjs';
import creditRepairEs from './content/es/credit-repair.mjs';
import debtsNegotiationEs from './content/es/debts-negotiation.mjs';
import foreignInvestorsEs from './content/es/establishing-credit-for-foreign-investors.mjs';
import fraudAlertEs from './content/es/fraud-alert-system.mjs';
import collectionInCourtEs from './content/es/negotiation-of-collection-accounts-in-court.mjs';
import updatePersonalInfoEs from './content/es/update-personal-information-in-credit-bureaus.mjs';

const registry = Object.fromEntries([creditRepair, creditMonitoring, updatePersonalInfo, fraudAlert, debtsNegotiation, corporateCredit, foreignInvestors, collectionInCourt, addExistingCards].map((content) => [content.slug, content]));

export const serviceContent = (slug, context) => (registry[slug] ? validateServiceContent(registry[slug], context) : null);

// Spanish: content/es/<slug>.mjs holds only the words. Structure (icons, step keys, photos, related slugs, design
// variant, video segment) comes from the English module, merged field by field and item by item.
const registryEs = Object.fromEntries([creditRepairEs, creditMonitoringEs, updatePersonalInfoEs, fraudAlertEs, debtsNegotiationEs, corporateCreditEs, foreignInvestorsEs, collectionInCourtEs, addExistingCardsEs].map((content) => [content.slug, content]));
const overlay = (base, words) => {
  if (words === undefined) return base;
  if (Array.isArray(words)) return words.map((item, index) => overlay(base?.[index], item));
  if (words && typeof words === 'object') {
    const out = { ...(base && typeof base === 'object' ? base : {}) };
    for (const [key, value] of Object.entries(words)) out[key] = overlay(base?.[key], value);
    return out;
  }
  return words;
};
export const serviceContentEs = (slug, context) => {
  if (!registry[slug] || !registryEs[slug]) return null;
  const merged = overlay(registry[slug], registryEs[slug]);
  merged.finalCta.photo = { ...merged.finalCta.photo, alt: merged.finalCta.photoAlt };
  return validateServiceContent(merged, context);
};
export const hasSpanish = (slug) => Boolean(registryEs[slug]);
export { renderMasterService } from './sections.mjs';
