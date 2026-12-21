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

const registry = Object.fromEntries([creditRepair, creditMonitoring, updatePersonalInfo, fraudAlert, debtsNegotiation, corporateCredit, foreignInvestors, collectionInCourt, addExistingCards].map((content) => [content.slug, content]));

export const serviceContent = (slug, context) => (registry[slug] ? validateServiceContent(registry[slug], context) : null);
export { renderMasterService } from './sections.mjs';
