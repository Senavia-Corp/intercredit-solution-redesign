// 3D clay icons for the service categories and the services, rendered in Spline
// (style A: base #FBFAF6, details #1D766E, accents #20B4E5→#9EB342) and exported to
// dist/assets/service-icons-3d/<key>-{128,192}.webp. Shown at 64px (56px on phones);
// the flat SVG pictograms stay in the menus, the hero title and the stage label.
export const ICONS_3D = new Set([
  'improve-my-credit', 'resolve-my-debt', 'protect-and-understand', 'build-credit-in-the-us',
  'credit-repair', 'update-personal-information-in-credit-bureaus', 'add-existing-credit-cards-to-credit-history',
  'debts-negotiation', 'negotiation-of-collection-accounts-in-court', 'corporate-credit-counseling',
  'credit-monitoring-report', 'fraud-alert-system', 'establishing-credit-for-foreign-investors',
]);

export const icon3d = (key) => `<img alt="" decoding="async" height="64" loading="lazy" sizes="(max-width: 520px) 56px, 64px" src="/assets/service-icons-3d/${key}-128.webp" srcset="/assets/service-icons-3d/${key}-128.webp 128w, /assets/service-icons-3d/${key}-192.webp 192w" width="64"/>`;
