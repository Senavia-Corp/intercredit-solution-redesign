// /booking/manage/ (spec §7.5, P3): the pure helpers and the engine client of dist/assets/booking-manage.js,
// plus the static page. Run: node --test checks/booking-manage.test.mjs
// The module is a browser ES module in a package without "type": "module" (tailwind.config.js is CommonJS),
// so Node detects its syntax; `npm run check` silences that one warning with --disable-warning.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import {
  COPY, addDays, durationMinutes, engineClient, fill, groupSlots, init, localDate, newKey, outcomeOf, parts, pickLocale, spanText, stateOf, tokenFromHash,
} from '../dist/assets/booking-manage.js';

const BASE = 'https://engine.test/v1/tenants/intercredit';
const NOW = new Date('2026-12-20T15:00:00Z');
const booking = (over = {}) => ({
  id: 'b_1', status: 'confirmed', eventType: 'consultation-30', start: '2026-12-22T15:00:00Z', end: '2026-12-22T15:30:00Z',
  timeZone: 'America/New_York', meetUrl: 'https://meet.google.com/abc-defg-hij', locale: 'en', ...over,
});
const actions = (over = {}) => ({ canCancel: true, canReschedule: true, cutoffMinutes: 1440, ...over });
const spaces = (text) => text.replace(/\s/g, ' ');

// A fetch double: records each call and answers with `respond(url, init)`.
const fakeFetch = (respond) => {
  const calls = [];
  const fetchImpl = async (url, init = {}) => {
    calls.push({ url, init });
    return respond(url, init);
  };
  return { calls, fetchImpl };
};
const reply = (status, body) => new Response(body === undefined ? null : JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

test('pickLocale: manda la reserva', () => {
  assert.equal(pickLocale('en-US', 'es'), 'es');
  assert.equal(pickLocale('es-419'), 'es');
  assert.equal(pickLocale('en-US'), 'en');
  assert.equal(pickLocale('es-US', 'en'), 'en');
  assert.equal(pickLocale('', 'fr'), 'en');
  assert.equal(pickLocale(undefined), 'en');
});

test('tokenFromHash', () => {
  assert.equal(tokenFromHash('#t=abc.def'), 'abc.def');
  assert.equal(tokenFromHash(''), null);
  assert.equal(tokenFromHash('#t='), null);
  assert.equal(tokenFromHash('#x=1&t=v1.Ab_c-9'), 'v1.Ab_c-9');
  // Only characters that can travel in an Authorization header.
  assert.equal(tokenFromHash('#t=a%20b'), null);
  assert.equal(tokenFromHash('#t=%E0%A4%A'), null);
});

test('stateOf: dentro del corte → locked; terminada → past; cancelada → cancelled', () => {
  assert.equal(stateOf(booking(), actions(), NOW), 'active');
  assert.equal(stateOf(booking(), actions({ canCancel: false, canReschedule: false }), NOW), 'locked');
  assert.equal(stateOf(booking(), actions({ canCancel: false, canReschedule: false }), new Date('2026-12-22T15:30:00Z')), 'past');
  for (const status of ['cancelled', 'failed', 'expired']) assert.equal(stateOf(booking({ status }), actions(), NOW), 'cancelled');
});

test('engineClient: 401 → { kind: "invalid" }; red caída → { kind: "error" }', async () => {
  const invalid = fakeFetch(() => reply(401, { code: 'invalid_token' }));
  assert.deepEqual(await engineClient(BASE, 'v1.tok', invalid.fetchImpl).me(NOW), { kind: 'invalid' });

  const down = fakeFetch(() => { throw new TypeError('Failed to fetch'); });
  assert.deepEqual(await engineClient(BASE, 'v1.tok', down.fetchImpl).me(NOW), { kind: 'error' });

  for (const status of [403, 429, 500, 503]) {
    const failing = fakeFetch(() => reply(status, { code: 'x' }));
    assert.deepEqual(await engineClient(BASE, 'v1.tok', failing.fetchImpl).me(NOW), { kind: 'error' }, `status ${status}`);
  }
  const malformed = fakeFetch(() => reply(200, { booking: { id: 'b_1' } }));
  assert.deepEqual(await engineClient(BASE, 'v1.tok', malformed.fetchImpl).me(NOW), { kind: 'error' });
});

test('engineClient: carga la reserva con el token en Authorization, sin Referer ni cookies', async () => {
  const ok = fakeFetch(() => reply(200, { booking: booking(), actions: actions({ canCancel: false, canReschedule: false }) }));
  const view = await engineClient(BASE, 'v1.tok', ok.fetchImpl).me(NOW);
  assert.deepEqual(view, { kind: 'booking', booking: booking(), actions: actions({ canCancel: false, canReschedule: false }), state: 'locked' });
  const [{ url, init }] = ok.calls;
  assert.equal(url, `${BASE}/bookings/me`);
  assert.equal(init.headers.authorization, 'Bearer v1.tok');
  assert.equal(init.referrerPolicy, 'no-referrer');
  assert.equal(init.credentials, 'omit');
});

test('engineClient: cancelar y reprogramar llevan Idempotency-Key; los huecos van por día local', async () => {
  const api = fakeFetch((url) => (url.includes('/slots') ? reply(200, { slots: [] }) : reply(200, { booking: booking() })));
  const client = engineClient(BASE, 'v1.tok', api.fetchImpl);

  assert.deepEqual(await client.cancel('  Something came up  ', 'key-1'), { ok: true, data: { booking: booking() } });
  await client.cancel('   ', 'key-2');
  await client.reschedule('2026-12-23T15:00:00.000Z', 'America/New_York', 'key-3');
  await client.slots('consultation-30', '2026-12-20', '2026-12-31', 'America/New_York');

  const [cancel, cancelEmpty, reschedule, slots] = api.calls;
  assert.equal(cancel.url, `${BASE}/bookings/me/cancel`);
  assert.equal(cancel.init.method, 'POST');
  assert.equal(cancel.init.headers['idempotency-key'], 'key-1');
  assert.equal(cancel.init.headers.authorization, 'Bearer v1.tok');
  assert.deepEqual(JSON.parse(cancel.init.body), { reason: 'Something came up' });
  assert.deepEqual(JSON.parse(cancelEmpty.init.body), {});
  assert.equal(reschedule.url, `${BASE}/bookings/me/reschedule`);
  assert.equal(reschedule.init.headers['idempotency-key'], 'key-3');
  assert.deepEqual(JSON.parse(reschedule.init.body), { start: '2026-12-23T15:00:00.000Z', timeZone: 'America/New_York' });
  assert.equal(slots.url, `${BASE}/event-types/consultation-30/slots?start=2026-12-20&end=2026-12-31&timeZone=America%2FNew_York`);

  const taken = fakeFetch(() => reply(409, { code: 'slot_unavailable' }));
  assert.deepEqual(await engineClient(BASE, 'v1.tok', taken.fetchImpl).reschedule('x', 'UTC', 'k'), { ok: false, status: 409, code: 'slot_unavailable' });
  const down = fakeFetch(() => { throw new TypeError('Failed to fetch'); });
  assert.deepEqual(await engineClient(BASE, 'v1.tok', down.fetchImpl).cancel('', 'k'), { ok: false, status: 0 });
});

// The header's «Skip to main content» link (the first tab stop) changes the fragment to #main-content. A reload
// there would land on «This link is no longer valid», because the token already left the address bar.
test('init: solo un enlace nuevo (#t=…) recarga la página; el salto a #main-content no', () => {
  const names = ['location', 'history', 'addEventListener', 'document'];
  const saved = Object.fromEntries(names.map((name) => [name, Object.getOwnPropertyDescriptor(globalThis, name)]));
  const listeners = {};
  const replaced = [];
  let reloads = 0;
  const location = { hash: '#t=v1.tok', pathname: '/booking/manage/', search: '', reload: () => { reloads += 1; } };
  Object.assign(globalThis, {
    location,
    history: { replaceState: (state, unused, url) => { replaced.push(url); location.hash = ''; } },
    addEventListener: (type, listener) => { listeners[type] = listener; },
    document: { querySelector: () => null }, // no [data-manage]: init stops after the address bar and the listener
  });
  try {
    init();
    assert.deepEqual(replaced, ['/booking/manage/'], 'the token leaves the address bar');
    for (const hash of ['#main-content', '', '#t=']) {
      location.hash = hash;
      listeners.hashchange();
      assert.equal(reloads, 0, `no reload on "${hash}"`);
    }
    location.hash = '#t=v1.other';
    listeners.hashchange();
    assert.equal(reloads, 1, 'a manage link pasted into the tab starts over with it');
  } finally {
    for (const name of names) {
      if (saved[name]) Object.defineProperty(globalThis, name, saved[name]);
      else delete globalThis[name];
    }
  }
});

// Review M1/UX-1: a failed load offers a retry; a page opened without the link says so (it is not a dead link).
test('COPY: reintento y página abierta sin enlace', () => {
  assert.equal(COPY.en.retry, 'Try again');
  assert.equal(COPY.es.retry, 'Intentar de nuevo');
  assert.equal(COPY.en.noLink, 'Open this page from the link in your confirmation email, or call us at (786) 220-5838.');
  assert.equal(COPY.es.noLink, 'Abra esta página con el enlace de su correo de confirmación o llámenos al (786) 220-5838.');
  for (const lang of ['en', 'es']) {
    assert.notEqual(COPY[lang].noLink, COPY[lang].invalid);
    assert.doesNotMatch(COPY[lang].errorNext, /minutos|minutes/, 'errorNext points at the button, not at waiting');
  }
  assert.equal(COPY.en.invalid, 'This link is no longer valid.');
  const page = readFileSync(new URL('../dist/assets/booking-manage.js', import.meta.url), 'utf8');
  assert.match(page, /if \(!api\) return noLink\(\)/);
  assert.match(page, /showOnly\(retryBtn\)/);
  // B2: retry branches give focus back to the button they disabled.
  assert.match(page, /cancelError\.hidden = false;\n\s*submit\.focus\(\);/);
  assert.match(page, /confirmError\.hidden = false;\n\s*go\.focus\(\);/);
  // B3: the sr-only separator sits inside the label span, not between flex items of the summary.
  assert.match(page, /label\.append\(sep\);\n\s*summary\.append\(label, count, chevron\)/);
  // B4: ES2020-safe (no ??=).
  assert.doesNotMatch(page, /\?\?=/);
});

// Review M2/F2: what each answer of cancel / reschedule means.
test('outcomeOf: idempotency_in_progress conserva la clave; 422 y el resto de 409 releen la reserva', () => {
  assert.equal(outcomeOf({ ok: true, data: {} }), 'ok');
  assert.equal(outcomeOf({ ok: false, status: 401 }), 'invalid');
  assert.equal(outcomeOf({ ok: false, status: 409, code: 'idempotency_in_progress' }), 'retry');
  assert.equal(outcomeOf({ ok: false, status: 409, code: 'slot_unavailable' }), 'slot_taken');
  assert.equal(outcomeOf({ ok: false, status: 409, code: 'action_not_allowed' }), 'refresh');
  assert.equal(outcomeOf({ ok: false, status: 409 }), 'refresh');
  assert.equal(outcomeOf({ ok: false, status: 422, code: 'validation_error' }), 'refresh');
  assert.equal(outcomeOf({ ok: false, status: 500 }), 'retry');
  assert.equal(outcomeOf({ ok: false, status: 0 }), 'retry');
  const page = readFileSync(new URL('../dist/assets/booking-manage.js', import.meta.url), 'utf8');
  assert.equal(page.match(/if \(outcome !== 'retry'\) done\(/g)?.length, 2, 'cancel and reschedule drop the key unless the outcome is retry');
});

// Review M3: crypto.randomUUID is missing before Safari 15.4.
test('newKey: UUID v4 con randomUUID y sin él', () => {
  const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
  assert.match(newKey(), uuid);
  assert.equal(newKey({ randomUUID: () => 'from-randomUUID' }), 'from-randomUUID');
  const without = { getRandomValues: (a) => { a.fill(0xff); return a; } };
  assert.equal(newKey(without), 'ffffffff-ffff-4fff-bfff-ffffffffffff');
  assert.match(newKey({ getRandomValues: (a) => globalThis.crypto.getRandomValues(a) }), uuid);
  assert.notEqual(newKey({ getRandomValues: (a) => globalThis.crypto.getRandomValues(a) }), newKey({ getRandomValues: (a) => globalThis.crypto.getRandomValues(a) }));
});

test('COPY: en y es tienen las mismas claves', () => {
  assert.deepEqual(Object.keys(COPY.es).sort(), Object.keys(COPY.en).sort());
  for (const lang of ['en', 'es']) {
    for (const [key, text] of Object.entries(COPY[lang])) assert.ok(text.trim(), `COPY.${lang}.${key} is empty`);
  }
});

// Review Focus 4: an expired or tampered link (401) says so, with the phone, in the browser's language.
test('COPY: textos fijados del brief', () => {
  assert.equal(COPY.en.title, 'Manage your consultation');
  assert.equal(COPY.es.title, 'Administre su consulta');
  assert.equal(COPY.en.invalid, 'This link is no longer valid.');
  assert.equal(COPY.es.invalid, 'Este enlace ya no es válido.');
  for (const lang of ['en', 'es']) {
    assert.match(COPY[lang].invalidNext, /\(786\) 220-5838/);
    assert.match(COPY[lang].errorNext, /\(786\) 220-5838/);
  }
  assert.equal(fill(COPY.en.locked, { span: spanText(1440, 'en') }), 'Changes within 24 hours of your consultation are made by phone: (786) 220-5838.');
  assert.equal(fill(COPY.es.locked, { span: spanText(1440, 'es') }), 'Los cambios con menos de 24 horas de antelación se hacen por teléfono: (786) 220-5838.');
});

test('fill: sustituye {clave} y deja intactas las que no llegan', () => {
  assert.equal(fill('Move to {day} at {time}?', { day: 'Tuesday', time: '10:00 AM' }), 'Move to Tuesday at 10:00 AM?');
  assert.equal(fill('{n} open times', { n: 3 }), '3 open times');
  assert.equal(fill('Hi {who}', {}), 'Hi {who}');
});

test('spanText: el corte en palabras, en los dos idiomas', () => {
  assert.equal(spanText(1440, 'en'), '24 hours');
  assert.equal(spanText(1440, 'es'), '24 horas');
  assert.equal(spanText(60, 'en'), '1 hour');
  assert.equal(spanText(60, 'es'), '1 hora');
  assert.equal(spanText(2880, 'en'), '2 days');
  assert.equal(spanText(2880, 'es'), '2 días');
  assert.equal(spanText(90, 'en'), '90 minutes');
  assert.equal(spanText(1, 'es'), '1 minuto');
});

test('parts y groupSlots: fecha, hora y zona en el idioma de la página', () => {
  assert.deepEqual(
    Object.fromEntries(Object.entries(parts('2026-12-22T15:00:00Z', 'America/New_York', 'en')).map(([k, v]) => [k, spaces(v)])),
    { day: 'Tuesday, December 22', time: '10:00 AM', zone: 'Eastern Standard Time' },
  );
  const es = parts('2026-12-22T15:00:00Z', 'America/New_York', 'es');
  assert.equal(es.day, 'martes, 22 de diciembre');
  assert.match(spaces(es.time), /^10:00 a\. ?m\.$/);

  const slots = [
    { start: '2026-12-23T14:00:00Z', end: '2026-12-23T14:30:00Z' },
    { start: '2026-12-22T15:00:00Z', end: '2026-12-22T15:30:00Z' }, // the booking's own time: left out
    { start: '2026-12-22T16:00:00Z', end: '2026-12-22T16:30:00Z' },
    { start: '2026-12-23T04:30:00Z', end: '2026-12-23T05:00:00Z' }, // 11:30 PM on the 22nd in New York
  ];
  const groups = groupSlots(slots, 'America/New_York', '2026-12-22T15:00:00Z', 'en');
  assert.deepEqual(groups.map((g) => [g.date, spaces(g.label), g.slots.map((s) => s.start)]), [
    ['2026-12-22', 'Tue, Dec 22', ['2026-12-22T16:00:00Z', '2026-12-23T04:30:00Z']],
    ['2026-12-23', 'Wed, Dec 23', ['2026-12-23T14:00:00Z']],
  ]);
  assert.match(groupSlots(slots, 'America/New_York', undefined, 'es')[0].label, /^mar/);
});

test('localDate, addDays y durationMinutes', () => {
  assert.equal(localDate(new Date('2026-12-23T03:00:00Z'), 'America/New_York'), '2026-12-22');
  assert.equal(addDays('2026-12-20', 41), '2027-01-30');
  assert.equal(addDays('2026-03-07', 1), '2026-03-08');
  assert.equal(durationMinutes(booking()), 30);
});

test('página: noindex, sin bloque de reserva, sin scripts de terceros y respaldo sin JS', () => {
  const html = readFileSync(new URL('../dist/booking/manage/index.html', import.meta.url), 'utf8');
  assert.match(html, /<meta content="noindex" name="robots"\/>/);
  assert.doesNotMatch(html, /data-booking-widget|id="book-consultation"/);
  const moduleAt = html.search(/<script type="module" src="\/assets\/booking-manage\.js(\?v=[a-z0-9]+)?"><\/script>/);
  assert.ok(moduleAt > 0, 'the page loads booking-manage.js as a module');
  // The page keeps a bearer token in memory: no third-party script may run next to it.
  assert.doesNotMatch(html, /cdn\.userway\.org/);
  const external = [...html.matchAll(/<script[^>]*\ssrc="(https?:)?\/\/[^"]+"/g)];
  assert.deepEqual(external.map((m) => m[0]), [], 'no script from another origin');
  // The sticky mobile call bar keeps the phone and drops «Book Consultation».
  const bar = html.match(/<div class="fixed bottom-0[\s\S]*?<\/div>/)[0];
  assert.match(bar, /href="tel:\+17862205838"/);
  assert.doesNotMatch(bar, /Book Consultation/);
  // Retry button and the confirm button's description.
  // B1: the element JS toggles carries `hidden` and no display utility (a .inline-flex beats the base [hidden] rule).
  const retry = html.match(/<(\w+)([^>]*)\sdata-mb-retry(?=[\s>])([^>]*)>/);
  assert.ok(retry, 'a data-mb-retry element');
  const retryAttrs = `${retry[2]} ${retry[3]}`;
  assert.match(retryAttrs, /(^|\s)hidden(\s|$)/, 'the toggled element carries hidden in the markup');
  const retryClass = retryAttrs.match(/class="([^"]*)"/)?.[1] ?? '';
  assert.doesNotMatch(retryClass, /(^|\s)(inline-flex|flex|block|inline-block|inline|grid|inline-grid|table|contents)(\s|$)/, 'no display utility on the hidden element');
  assert.match(html, /<button[^>]*data-mb-retry-btn[^>]*>/, 'the styled button lives inside the wrapper');
  assert.match(html, /id="mb-confirm-text"/);
  assert.match(html, /aria-describedby="mb-confirm-text"[^>]*data-mb-confirm-go|data-mb-confirm-go[^>]*aria-describedby="mb-confirm-text"/);
  const noscript = html.match(/<noscript>([\s\S]*?)<\/noscript>/);
  assert.ok(noscript, 'a <noscript> fallback');
  assert.match(noscript[1], /href="tel:\+17862205838"/);
  assert.match(html, new RegExp(`<h1[^>]*>${COPY.en.title}</h1>`));
});
