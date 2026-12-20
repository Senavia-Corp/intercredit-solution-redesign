// MASTER SERVICE TEMPLATE — entry point. Registry of content modules (one per service that has
// opted in) + validation. To move a service onto the template: add content/<slug>.mjs, give it an
// A2 config in artwork.mjs (optional: without one the artwork column is left out) and set
// designVariant 'master-v1'. Rollback = set it back to 'legacy'; URLs and data stay as they are.
import creditRepair from './content/credit-repair.mjs';
import { validateServiceContent } from './schema.mjs';

const registry = { 'credit-repair': creditRepair };

export const serviceContent = (slug, context) => (registry[slug] ? validateServiceContent(registry[slug], context) : null);
export { renderMasterService } from './sections.mjs';
