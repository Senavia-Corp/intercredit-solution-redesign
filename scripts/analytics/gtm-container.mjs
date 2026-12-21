// Generates the GTM import file for GTM-MPLLV5F6 (docs/analytics-search-console/gtm-import-GTM-MPLLV5F6.json).
// Import it in GTM: Admin → Import container → new workspace → Merge (rename conflicts). Never «Overwrite».
// Run: node scripts/analytics/gtm-container.mjs
import { writeFileSync } from 'node:fs';

const ACCOUNT = '6439227023';
const CONTAINER = '328660111';
const MEASUREMENT_ID = 'G-1G52C47BTK';
let nextId = 1;
const id = () => String(nextId++);

const FOLDERS = ['01 — Core Configuration', '02 — Consent', '03 — Navigation', '04 — Lead Tracking', '05 — Booking',
  '06 — Engagement', '07 — Media', '08 — Debug & Testing'];
const folder = Object.fromEntries(FOLDERS.map((name) => [name.slice(0, 2), { folderId: id(), name }]));

const base = { accountId: ACCOUNT, containerId: CONTAINER };
const t = (key, value) => ({ type: 'TEMPLATE', key, value });
const variables = [];
const v = (name, f, entity) => { const out = { ...base, variableId: id(), name, parentFolderId: folder[f].folderId, ...entity }; variables.push(out); return `{{${name}}}`; };
const dlv = (key, f = '01') => v(`DLV | ${key}`, f, {
  type: 'v', parameter: [{ type: 'INTEGER', key: 'dataLayerVersion', value: '2' }, { type: 'BOOLEAN', key: 'setDefaultValue', value: 'false' }, t('name', key)],
});

const MID = v('CONST | GA4 Measurement ID', '01', { type: 'c', parameter: [t('value', MEASUREMENT_ID)] });
const P = Object.fromEntries(['page_type', 'language', 'site_env'].map((k) => [k, dlv(k)]));
const CTA = dlv('cta_location', '04');
const NAVLOC = dlv('navigation_location', '03');
const LINKPATH = dlv('link_path', '03');
const MENU = dlv('menu_name', '03');
const FAQ = dlv('faq_id', '06');
const A11Y = dlv('a11y_feature', '06');
const VIDEO = dlv('video_type', '07');
const ETYPE = dlv('event_type', '05');
const lookup = (name, f, input, pairs) => v(name, f, {
  type: 'smm', parameter: [t('input', input), { type: 'BOOLEAN', key: 'setDefaultValue', value: 'false' },
    { type: 'LIST', key: 'map', list: pairs.map(([key, value]) => ({ type: 'MAP', map: [t('key', key), t('value', value)] })) }],
});
const DURATION = lookup('LT | booking_duration', '05', ETYPE, [['consultation-15', '15'], ['consultation-30', '30'], ['consultation-60', '60']]);
// The booking widget (senavia-scheduling, logic.ts track()) names its events; GA4 gets the names of the spec. The
// widget's generate_lead fires when the engine has stored the booking (202/201) and is sent as booking_submit;
// booking_completed (201, confirmed by the engine) is the only booking_complete. Its event_id is never forwarded.
const BOOKING_NAME = lookup('LT | GA4 booking event name', '05', '{{Event}}', [
  ['booking_widget_opened', 'booking_open'], ['booking_started', 'booking_start'], ['booking_date_selected', 'booking_date_select'],
  ['booking_time_selected', 'booking_slot_select'], ['generate_lead', 'booking_submit'], ['booking_completed', 'booking_complete'],
]);

const triggers = [];
const prodFilter = [{ type: 'EQUALS', parameter: [t('arg0', P.site_env), t('arg1', 'production')] }];
const trig = (name, f, entity) => { const out = { ...base, triggerId: id(), name, parentFolderId: folder[f].folderId, ...entity }; triggers.push(out); return out.triggerId; };
const ce = (name, f, regex) => trig(name, f, {
  type: 'CUSTOM_EVENT', customEventFilter: [{ type: 'MATCH_REGEX', parameter: [t('arg0', '{{_event}}'), t('arg1', regex)] }], filter: prodFilter,
});
const INIT = trig('Init | All Pages | Production', '01', { type: 'INIT', filter: prodFilter });
const T_CONTACT = ce('CE | Contact', '04', '^(phone_click|whatsapp_click|email_click|contact_cta_click|booking_cta_click)$');
const T_NAV = ce('CE | Navigation', '03', '^(navigation_click|menu_open)$');
const T_ENG = ce('CE | Engagement', '06', '^(faq_expand|review_link_click|accessibility_change)$');
const T_MEDIA = ce('CE | Media', '07', '^media_video_start$');
const T_BOOK = ce('CE | Booking widget', '05', '^(booking_widget_opened|booking_started|booking_date_selected|booking_time_selected|generate_lead|booking_completed)$');
const T_CONSENT = ce('CE | Consent update', '02', '^consent_update$');

const rows = (pairs) => ({ type: 'LIST', key: 'eventSettingsTable', list: pairs.map(([k, val]) => ({ type: 'MAP', map: [t('parameter', k), t('parameterValue', val)] })) });
const tags = [];
const tag = (name, f, entity, trigger) => tags.push({ ...base, tagId: id(), name, parentFolderId: folder[f].folderId, firingTriggerId: [trigger],
  tagFiringOption: 'ONCE_PER_EVENT', consentSettings: { consentStatus: 'NEEDED', consentType: { type: 'LIST', list: [{ type: 'TEMPLATE', value: 'analytics_storage' }] } }, ...entity });
const ga4Event = (name, f, eventName, params, trigger) => tag(name, f, { type: 'gaawe', parameter: [
  { type: 'BOOLEAN', key: 'sendEcommerceData', value: 'false' }, t('eventName', eventName), t('measurementIdOverride', MID), rows(params),
] }, trigger);

tag('Google tag | GA4 | Production', '01', { type: 'googtag', parameter: [t('tagId', MID), { type: 'LIST', key: 'configSettingsTable', list: [
  ['send_page_view', 'true'], ['allow_google_signals', 'false'], ['allow_ad_personalization_signals', 'false'],
  ['page_type', P.page_type], ['language', P.language],
].map(([k, val]) => ({ type: 'MAP', map: [t('parameter', k), t('parameterValue', val)] })) }] }, INIT);
ga4Event('GA4 | Event | Contact', '04', '{{Event}}', [['cta_location', CTA], ['page_type', P.page_type], ['language', P.language]], T_CONTACT);
ga4Event('GA4 | Event | Navigation', '03', '{{Event}}', [['navigation_location', NAVLOC], ['link_path', LINKPATH], ['menu_name', MENU], ['page_type', P.page_type]], T_NAV);
ga4Event('GA4 | Event | Engagement', '06', '{{Event}}', [['faq_id', FAQ], ['cta_location', CTA], ['a11y_feature', A11Y], ['page_type', P.page_type]], T_ENG);
ga4Event('GA4 | Event | Video', '07', '{{Event}}', [['video_type', VIDEO], ['page_type', P.page_type]], T_MEDIA);
ga4Event('GA4 | Event | Booking', '05', BOOKING_NAME, [['booking_duration', DURATION], ['page_type', P.page_type], ['language', P.language]], T_BOOK);
// Consent changes are kept in the dataLayer for GTM Preview only: no GA4 tag fires on them (an event sent at the moment
// of a decline would itself be collected without consent). The trigger exists so Preview shows the update.
void T_CONSENT;

const out = {
  exportFormatVersion: 2,
  exportTime: new Date().toISOString().replace('T', ' ').slice(0, 19),
  containerVersion: {
    path: `accounts/${ACCOUNT}/containers/${CONTAINER}/versions/0`, ...base, containerVersionId: '0',
    container: { path: `accounts/${ACCOUNT}/containers/${CONTAINER}`, ...base, name: 'www.intercreditsolution.com', publicId: 'GTM-MPLLV5F6', usageContext: ['WEB'] },
    tag: tags, trigger: triggers, variable: variables, folder: Object.values(folder).map((f) => ({ ...base, ...f })),
    builtInVariable: [{ ...base, type: 'EVENT', name: 'Event' }, { ...base, type: 'PAGE_HOSTNAME', name: 'Page Hostname' }, { ...base, type: 'PAGE_PATH', name: 'Page Path' }],
  },
};
const file = new URL('../../docs/analytics-search-console/gtm-import-GTM-MPLLV5F6.json', import.meta.url);
writeFileSync(file, `${JSON.stringify(out, null, 2)}\n`);
console.log(`${tags.length} tags, ${triggers.length} triggers, ${variables.length} variables, ${FOLDERS.length} folders`);
