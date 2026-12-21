// MASTER SERVICE TEMPLATE — content model and build-time validation.
// The site has no CMS: content lives in typed modules (./content/<slug>.mjs). This validator is
// the CMS's field rules: a page with an invalid content file fails the build instead of shipping
// a broken or non-compliant section. Optional modules (education, journey, related, faqs) are
// simply left out of the page when absent.

const fail = (slug, message) => { throw new Error(`[service-template] ${slug}: ${message}`); };
const text = (slug, value, field, { min = 1, max = Infinity } = {}) => {
  if (typeof value !== 'string' || value.trim().length < min) fail(slug, `${field} is required`);
  if (value.length > max) fail(slug, `${field} is longer than ${max} characters`);
};
const list = (slug, value, field, min, max) => {
  if (!Array.isArray(value) || value.length < min || value.length > max) fail(slug, `${field} needs ${min}–${max} items`);
};
// Words that promise outcomes (CROA / FTC). A limit that *negates* them is allowed, so the check
// runs on the persuasive fields only (titles, intros, scope, process, consultation, CTA).
const PROMISE = /\b(guarantee[sd]?|increase your score|raise your score|boost|delete|erase|remove (all|negative)|fix your credit|100%|instant|fast results)\b/i;
// The same words in Spanish (content/es/). \b does not see accented letters, so these are matched without it.
const PROMISE_ES = /(garantiz|sube su puntaje|subir su puntaje|aumentar su puntaje|aumenta su puntaje|borrar|eliminar (toda|lo negativo|la información negativa)|limpiar su crédito|arreglar su crédito|resultados (rápidos|inmediatos)|al instante)/i;

export const DESIGN_VARIANTS = ['legacy', 'master-v1'];
export const EDITORIAL_STATUS = ['draft', 'review', 'approved'];

export const validateServiceContent = (content, { services, segments, artworkKeys }) => {
  const slug = content?.slug || '(unknown)';
  if (!services.some((service) => service.slug === slug)) fail(slug, 'slug is not in the service catalogue');
  if (!DESIGN_VARIANTS.includes(content.designVariant)) fail(slug, `designVariant must be one of ${DESIGN_VARIANTS.join(', ')}`);
  if (!EDITORIAL_STATUS.includes(content.editorialStatus)) fail(slug, 'editorialStatus is invalid');

  text(slug, content.seo?.title, 'seo.title', { max: 65 });
  text(slug, content.seo?.description, 'seo.description', { min: 70, max: 170 });
  text(slug, content.hero?.lead, 'hero.lead', { max: 200 });

  text(slug, content.situation?.title, 'situation.title');
  text(slug, content.situation?.body, 'situation.body');
  list(slug, content.situation?.items, 'situation.items', 2, 4);

  text(slug, content.scope?.title, 'scope.title');
  list(slug, content.scope?.items, 'scope.items', 3, 5);
  content.scope.items.forEach((item, index) => { text(slug, item.title, `scope.items[${index}].title`); text(slug, item.body, `scope.items[${index}].body`); });
  list(slug, content.scope?.limits?.items, 'scope.limits.items', 1, 6);

  list(slug, content.process?.steps, 'process.steps', 3, 3);
  text(slug, content.consultation?.title, 'consultation.title');
  list(slug, content.consultation?.expectations, 'consultation.expectations', 2, 4);
  text(slug, content.finalCta?.title, 'finalCta.title');

  if (content.education && !segments[content.education.segment]) fail(slug, 'education.segment does not exist');
  if (content.faqs) {
    list(slug, content.faqs, 'faqs', 2, 8);
    const questions = new Set();
    content.faqs.forEach(([question, answer]) => {
      text(slug, question, 'faq question'); text(slug, answer, 'faq answer');
      if (questions.has(question)) fail(slug, `duplicate FAQ «${question}»`);
      questions.add(question);
    });
  }
  if (content.related) {
    list(slug, content.related.slugs, 'related.slugs', 2, 3);
    content.related.slugs.forEach((other) => {
      if (other === slug) fail(slug, 'related services cannot include the page itself');
      if (!services.some((service) => service.slug === other)) fail(slug, `related service «${other}» does not exist`);
      if (!artworkKeys.includes(other)) fail(slug, `related service «${other}» has no artwork for its mini preview`);
    });
  }

  const persuasive = [content.seo.title, content.seo.description, content.hero.lead, content.situation.title, content.situation.body,
    content.scope.intro, ...content.scope.items.map((item) => `${item.title} ${item.body}`), content.process.title, content.process.lead,
    ...content.process.steps.map((step) => step.body), content.consultation.body, content.finalCta.title, content.finalCta.body].join(' \n ');
  const promise = persuasive.match(PROMISE) || persuasive.match(PROMISE_ES);
  if (promise) fail(slug, `outcome promise «${promise[0]}» in persuasive copy (CROA/FTC)`);
  return content;
};
