/**
 * /booking/manage/ (spec §7.5, P3): the guest reschedules or cancels one consultation with the link from their
 * emails (`#t=<token>`, in the fragment so it never reaches a server log or a Referer). Ported from the CWS site
 * (src/lib/booking-manage.ts and src/pages/booking/manage/index.astro): same helpers, plain ES module, EN/ES.
 *
 * Engine API (senavia-scheduling, src/api/manage.ts and public.ts), token in `Authorization: Bearer`:
 * - GET  {base}/bookings/me                 → { booking: { …, locale }, actions: { canCancel, canReschedule, cutoffMinutes } }
 * - POST {base}/bookings/me/cancel          { reason? }          + Idempotency-Key (uuid)
 * - POST {base}/bookings/me/reschedule      { start, timeZone }  + Idempotency-Key (uuid)
 * - GET  {base}/event-types/{slug}/slots?start&end&timeZone (dates in the guest's zone, ≤ 42 days)
 * 401 = link not valid (the engine never says why). 409 = no longer changeable online (`action_not_allowed`), the
 * time was taken (`slot_unavailable`), or the same Idempotency-Key is still being processed (`idempotency_in_progress`).
 *
 * The page loads no third-party script at all (build-pages.mjs leaves UserWay off module pages): the token sits in
 * this document's memory while the guest manages the booking, and nothing else may run next to it. init() also takes
 * the token out of the address bar before it does anything else.
 */
const ENGINE = 'https://booking.intercreditsolution.com';
const API = `${ENGINE}/v1/tenants/intercredit`;
const PHONE = '(786) 220-5838';
const PHONE_HREF = 'tel:+17862205838';
const INTL = { en: 'en-US', es: 'es-US' };
const UNITS = {
  en: { day: ['day', 'days'], hour: ['hour', 'hours'], minute: ['minute', 'minutes'] },
  es: { day: ['día', 'días'], hour: ['hora', 'horas'], minute: ['minuto', 'minutos'] },
};

/** Every text the page shows, per language. `{name}` is filled by fill(); the phone becomes a tel: link. */
export const COPY = {
  en: {
    title: 'Manage your consultation',
    docTitle: 'Manage your consultation — InterCredit Solution',
    loading: 'Loading your consultation…',
    invalid: 'This link is no longer valid.',
    invalidNext: `Use the link in your most recent email, or call us at ${PHONE}.`,
    error: 'We couldn’t load your consultation right now.',
    errorNext: `Use the button below to try again, or call us at ${PHONE}.`,
    retry: 'Try again',
    noLink: `Open this page from the link in your confirmation email, or call us at ${PHONE}.`,
    active: 'You can reschedule or cancel up to {span} before your consultation.',
    locked: `Changes within {span} of your consultation are made by phone: ${PHONE}.`,
    past: 'This consultation has already taken place.',
    pastNext: `To talk with us again, book a new consultation or call ${PHONE}.`,
    cancelled: 'This consultation is cancelled.',
    cancelledNext: `You can book a new time whenever you are ready, or call ${PHONE}.`,
    cancelDone: 'Your consultation is cancelled. We sent you a confirmation by email.',
    meta: '{minutes}-minute consultation on Google Meet',
    joinMeet: 'Join Google Meet',
    reschedule: 'Reschedule',
    cancel: 'Cancel consultation',
    cancelTitle: 'Cancel this consultation?',
    reasonLabel: 'Reason (optional)',
    cancelConfirm: 'Yes, cancel it',
    cancelling: 'Cancelling…',
    keep: 'No, keep it',
    cancelFailed: `The cancellation didn’t go through. Please try again, or call ${PHONE}.`,
    rescheduleTitle: 'Pick a new time',
    slotsLoading: 'Loading available times…',
    slotsZone: 'Times are shown in {zone}.',
    slotsError: `Available times couldn’t load. Please try again in a minute, or call ${PHONE}.`,
    slotsNone: `There are no open times in the next few weeks. Call ${PHONE} and we will find one for you.`,
    slotTaken: 'That time was just taken. Please pick another one.',
    oneTime: '1 open time',
    manyTimes: '{n} open times',
    confirmMove: 'Move your consultation to {day} at {time}?',
    moveConfirm: 'Move my consultation',
    moving: 'Moving your consultation…',
    pickAnother: 'Pick another time',
    keepTime: 'Keep the current time',
    moved: 'Done. Your consultation has a new time. We emailed you the details, and your calendar invitation will update.',
    moveFailed: `The change didn’t go through. Please try again, or call ${PHONE}.`,
    help: `Prefer to talk to someone? Call ${PHONE}.`,
    bookNew: 'Book a new consultation',
    privacy: 'This page opens from the link in your confirmation email. Anyone with that link can change or cancel this consultation, so keep that email private.',
  },
  es: {
    title: 'Administre su consulta',
    docTitle: 'Administre su consulta — InterCredit Solution',
    loading: 'Cargando su consulta…',
    invalid: 'Este enlace ya no es válido.',
    invalidNext: `Use el enlace de su correo más reciente o llámenos al ${PHONE}.`,
    error: 'No pudimos cargar su consulta en este momento.',
    errorNext: `Use el botón de abajo para intentarlo de nuevo o llámenos al ${PHONE}.`,
    retry: 'Intentar de nuevo',
    noLink: `Abra esta página con el enlace de su correo de confirmación o llámenos al ${PHONE}.`,
    active: 'Puede reprogramar o cancelar hasta {span} antes de su consulta.',
    locked: `Los cambios con menos de {span} de antelación se hacen por teléfono: ${PHONE}.`,
    past: 'Esta consulta ya se realizó.',
    pastNext: `Si desea hablar con nosotros otra vez, reserve una nueva consulta o llame al ${PHONE}.`,
    cancelled: 'Esta consulta está cancelada.',
    cancelledNext: `Cuando quiera, puede reservar un nuevo horario o llamar al ${PHONE}.`,
    cancelDone: 'Su consulta quedó cancelada. Le enviamos la confirmación por correo electrónico.',
    meta: 'Consulta de {minutes} minutos por Google Meet',
    joinMeet: 'Entrar a Google Meet',
    reschedule: 'Reprogramar',
    cancel: 'Cancelar consulta',
    cancelTitle: '¿Cancelar esta consulta?',
    reasonLabel: 'Motivo (opcional)',
    cancelConfirm: 'Sí, cancelarla',
    cancelling: 'Cancelando…',
    keep: 'No, mantenerla',
    cancelFailed: `La cancelación no se completó. Inténtelo de nuevo o llame al ${PHONE}.`,
    rescheduleTitle: 'Elija un nuevo horario',
    slotsLoading: 'Cargando los horarios disponibles…',
    slotsZone: 'Los horarios se muestran en {zone}.',
    slotsError: `No pudimos cargar los horarios disponibles. Inténtelo de nuevo en un minuto o llame al ${PHONE}.`,
    slotsNone: `No hay horarios disponibles en las próximas semanas. Llame al ${PHONE} y le buscamos uno.`,
    slotTaken: 'Ese horario se acaba de ocupar. Elija otro, por favor.',
    oneTime: '1 horario disponible',
    manyTimes: '{n} horarios disponibles',
    confirmMove: '¿Cambiar su consulta para el {day}, {time}?',
    moveConfirm: 'Cambiar mi consulta',
    moving: 'Cambiando su consulta…',
    pickAnother: 'Elegir otro horario',
    keepTime: 'Mantener el horario actual',
    moved: 'Listo: su consulta tiene un nuevo horario. Le enviamos los detalles por correo electrónico y la invitación de su calendario se actualizará.',
    moveFailed: `El cambio no se completó. Inténtelo de nuevo o llame al ${PHONE}.`,
    help: `¿Prefiere hablar con alguien? Llame al ${PHONE}.`,
    bookNew: 'Reservar una nueva consulta',
    privacy: 'Esta página se abre con el enlace de su correo de confirmación. Cualquier persona que tenga ese enlace puede cambiar o cancelar esta consulta, así que no comparta ese correo.',
  },
};

/** `{name}` → vars.name; names without a value stay as they are. */
export function fill(template, vars) {
  return template.replace(/\{(\w+)\}/g, (match, name) => (name in vars ? String(vars[name]) : match));
}

/** The booking's language wins; without one, the browser's. */
export function pickLocale(navLang, bookingLocale) {
  if (bookingLocale === 'en' || bookingLocale === 'es') return bookingLocale;
  return String(navLang ?? '').toLowerCase().startsWith('es') ? 'es' : 'en';
}

/** Token from `#t=…`; null when the fragment has none, or one that could not travel in a header. */
export function tokenFromHash(hash) {
  const m = /(?:^#|&)t=([^&]*)/.exec(hash);
  if (!m) return null;
  try {
    const t = decodeURIComponent(m[1]);
    return /^[A-Za-z0-9._~-]{1,512}$/.test(t) ? t : null;
  } catch {
    return null;
  }
}

/** What the page shows for a booking: changeable, inside the cut-off (call us), already over, or cancelled. */
export function stateOf(b, a, now) {
  if (b.status === 'cancelled' || b.status === 'failed' || b.status === 'expired') return 'cancelled';
  if (new Date(b.end) <= now) return 'past';
  return a.canCancel || a.canReschedule ? 'active' : 'locked';
}

/** "Tuesday, December 22" / "10:00 AM" / "Eastern Standard Time" in the booking's zone and the page's language. */
export function parts(iso, timeZone, locale = 'en') {
  const d = new Date(iso);
  const tag = INTL[locale] ?? INTL.en;
  const day = new Intl.DateTimeFormat(tag, { timeZone, weekday: 'long', month: 'long', day: 'numeric' }).format(d);
  const time = new Intl.DateTimeFormat(tag, { timeZone, hour: 'numeric', minute: '2-digit' }).format(d);
  const zone = new Intl.DateTimeFormat(tag, { timeZone, timeZoneName: 'long' }).formatToParts(d).find((p) => p.type === 'timeZoneName')?.value ?? timeZone;
  return { day, time, zone };
}

/** "24 hours", "2 days", "90 minutes": the engine's cut-off in plain words. Hours up to two days. */
export function spanText(minutes, locale = 'en') {
  const m = Math.max(0, Math.round(minutes));
  const [n, unit] = m >= 2880 && m % 1440 === 0 ? [m / 1440, 'day'] : m >= 60 && m % 60 === 0 ? [m / 60, 'hour'] : [m, 'minute'];
  return `${n} ${(UNITS[locale] ?? UNITS.en)[unit][n === 1 ? 0 : 1]}`;
}

/** Length of a booking in minutes, from its start and end. */
export function durationMinutes(b) {
  return Math.round((new Date(b.end).getTime() - new Date(b.start).getTime()) / 60000);
}

/** YYYY-MM-DD of `d` in `timeZone`. */
export function localDate(d, timeZone) {
  return new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
}

export function addDays(date, n) {
  const d = new Date(`${date}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

/** Slots grouped by the guest's local day, in order. The booking's own time is left out. */
export function groupSlots(slots, timeZone, skipStart, locale = 'en') {
  const days = new Map();
  for (const s of slots) {
    if (skipStart && new Date(s.start).getTime() === new Date(skipStart).getTime()) continue;
    const k = localDate(new Date(s.start), timeZone);
    days.set(k, [...(days.get(k) ?? []), s]);
  }
  const label = new Intl.DateTimeFormat(INTL[locale] ?? INTL.en, { timeZone, weekday: 'short', month: 'short', day: 'numeric' });
  return [...days].sort(([a], [b]) => a.localeCompare(b)).map(([date, list]) => ({ date, label: label.format(new Date(list[0].start)), slots: list }));
}

/**
 * What a cancel or reschedule answer means for the page:
 * ok; invalid (401); retry (keep the key: the same action may still be running, the network failed, or a 5xx);
 * slot_taken (409 slot_unavailable); refresh (any other 409 or a 422: the booking changed, so read it again).
 */
export function outcomeOf(r) {
  if (r.ok) return 'ok';
  if (r.status === 401) return 'invalid';
  if (r.status === 409 && r.code === 'idempotency_in_progress') return 'retry';
  if (r.status === 409 && r.code === 'slot_unavailable') return 'slot_taken';
  if (r.status === 409 || r.status === 422) return 'refresh';
  return 'retry';
}

/** A fresh Idempotency-Key (the engine validates the UUID format); crypto.randomUUID is missing before Safari 15.4. */
export function newKey(c = globalThis.crypto) {
  if (typeof c?.randomUUID === 'function') return c.randomUUID();
  const b = c.getRandomValues(new Uint8Array(16));
  b[6] = (b[6] & 0x0f) | 0x40;
  b[8] = (b[8] & 0x3f) | 0x80;
  const h = [...b].map((x) => x.toString(16).padStart(2, '0')).join('');
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}

const isTime = (iso) => typeof iso === 'string' && Number.isFinite(Date.parse(iso));
const isZone = (timeZone) => {
  try {
    new Intl.DateTimeFormat('en-US', { timeZone });
    return typeof timeZone === 'string';
  } catch {
    return false;
  }
};

/**
 * Engine client for one token; `base` is the tenant's API root and `fetchImpl` is injectable for tests.
 * me() answers with what the page shows: { kind: 'invalid' } on 401, { kind: 'error' } when the engine can't be
 * reached or answers anything else, or { kind: 'booking', booking, actions, state }. The rest answer
 * { ok: true, data } or { ok: false, status, code } (status 0: no answer).
 */
export function engineClient(base, token, fetchImpl = fetch) {
  const auth = { authorization: `Bearer ${token}` };
  async function call(url, init = {}) {
    let res;
    try {
      res = await fetchImpl(url, { ...init, referrerPolicy: 'no-referrer', credentials: 'omit', cache: 'no-store' });
    } catch {
      return { ok: false, status: 0 };
    }
    const body = await res.json().catch(() => null);
    return res.ok ? { ok: true, data: body } : { ok: false, status: res.status, code: body?.code };
  }
  const post = (path, key, body) => call(`${base}${path}`, {
    method: 'POST', headers: { ...auth, 'content-type': 'application/json', 'idempotency-key': key }, body: JSON.stringify(body),
  });
  return {
    async me(now = new Date()) {
      const r = await call(`${base}/bookings/me`, { headers: auth });
      if (!r.ok) return { kind: r.status === 401 ? 'invalid' : 'error' };
      const { booking, actions } = r.data ?? {};
      if (!booking || !actions || !isTime(booking.start) || !isTime(booking.end) || !isZone(booking.timeZone)) return { kind: 'error' };
      return { kind: 'booking', booking, actions, state: stateOf(booking, actions, now) };
    },
    cancel: (reason, key) => post('/bookings/me/cancel', key, reason.trim() ? { reason: reason.trim().slice(0, 500) } : {}),
    reschedule: (start, timeZone, key) => post('/bookings/me/reschedule', key, { start, timeZone }),
    slots: (eventType, start, end, timeZone) => call(
      `${base}/event-types/${encodeURIComponent(eventType)}/slots?start=${start}&end=${end}&timeZone=${encodeURIComponent(timeZone)}`),
  };
}

/** Wires the page: token out of the address bar, booking loaded, every state drawn in its language. */
export function init() {
  // The token leaves the address bar before anything else runs.
  const token = tokenFromHash(location.hash);
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  // Another link pasted into this tab changes only the fragment: start over with it. Only a fragment with a token
  // does: the header's «Skip to main content» (#main-content) must not reload into «This link is no longer valid».
  addEventListener('hashchange', () => {
    if (tokenFromHash(location.hash)) location.reload();
  });
  const root = document.querySelector('[data-manage]');
  if (!root) return;

  const $ = (selector, scope = root) => scope.querySelector(selector);
  const title = $('[data-mb-title]');
  const noticeBox = $('[data-mb-notice]');
  const lead = $('[data-mb-lead]');
  const next = $('[data-mb-next]');
  const help = $('[data-mb-help]');
  const card = $('[data-mb-card]');
  const meet = $('[data-mb-meet]');
  const actions = $('[data-mb-actions]');
  const book = $('[data-mb-book]');
  const cancelForm = $('[data-mb-cancel]');
  const cancelError = $('[data-mb-error]', cancelForm);
  const resched = $('[data-mb-reschedule]');
  const slotsStatus = $('[data-mb-slots-status]');
  const days = $('[data-mb-days]');
  const confirmBox = $('[data-mb-confirm]');
  const confirmError = $('[data-mb-error]', confirmBox);
  const go = $('[data-mb-confirm-go]');
  // data-mb-retry is a plain wrapper that carries `hidden`: a display utility on the button itself would beat [hidden].
  const retryBtn = $('[data-mb-retry]');
  const retryGo = $('[data-mb-retry-btn]', retryBtn);
  const nav = navigator.language || '';
  const api = token ? engineClient(API, token) : null;

  let lang = pickLocale(nav);
  let view = null; // { booking, actions, state } once loaded
  let picked = null;
  let slotsRun = 0;
  const t = () => COPY[lang];
  // One key per intended action, reused on a retry of the same action; a final answer ends it.
  const keys = {};
  const keyFor = (k) => (keys[k] || (keys[k] = newKey()));
  const done = (k) => { delete keys[k]; };

  // Text with the phone number turned into a tel: link.
  function setText(el, text) {
    const [first, ...rest] = text.split(PHONE);
    el.replaceChildren(first);
    for (const after of rest) {
      const a = document.createElement('a');
      a.href = PHONE_HREF;
      a.className = 'inline-block py-3 -my-3 font-bold text-teal-600 hover:text-green-600 whitespace-nowrap transition-colors';
      a.textContent = PHONE;
      el.append(a, after);
    }
  }
  function setLang(locale) {
    lang = locale;
    root.lang = lang;
    document.title = t().docTitle;
    root.querySelectorAll('[data-copy]').forEach((el) => setText(el, t()[el.dataset.copy]));
  }
  function notice(first, second = '') {
    setText(lead, first);
    setText(next, second);
    next.hidden = !second;
    noticeBox.hidden = !first;
    // The help line repeats the phone; hide it while the notice already shows it.
    help.hidden = `${first}${second}`.includes(PHONE);
  }
  const showOnly = (...shown) => [card, actions, book, cancelForm, resched, retryBtn].forEach((el) => { el.hidden = !shown.includes(el); });
  function invalid() {
    view = null;
    showOnly();
    notice(t().invalid, t().invalidNext);
  }
  // The token is still in memory, so the guest can ask again without the email.
  function failed() {
    view = null;
    showOnly(retryBtn);
    notice(t().error, t().errorNext);
  }
  // No token in this document: the page was opened without the link (or reloaded after it left the address bar).
  function noLink() {
    view = null;
    showOnly();
    notice(t().noLink);
  }

  function render(v) {
    view = v;
    const b = v.booking;
    const p = parts(b.start, b.timeZone, lang);
    $('[data-mb-meta]').textContent = fill(t().meta, { minutes: durationMinutes(b) });
    $('[data-mb-day]').textContent = p.day;
    $('[data-mb-time]').textContent = p.time;
    $('[data-mb-zone]').textContent = p.zone;
    card.dataset.state = v.state;
    const live = v.state === 'active' || v.state === 'locked';
    meet.hidden = !(live && /^https:\/\/meet\.google\.com\//.test(b.meetUrl ?? ''));
    if (!meet.hidden) $('a', meet).href = b.meetUrl;
    showOnly(card, ...(v.state === 'active' ? [actions] : []), ...(live ? [] : [book]));
    const span = spanText(v.actions.cutoffMinutes ?? 1440, lang);
    if (v.state === 'active') notice(fill(t().active, { span }));
    else if (v.state === 'locked') notice(fill(t().locked, { span }));
    else if (v.state === 'past') notice(t().past, t().pastNext);
    else notice(t().cancelled, t().cancelledNext);
  }
  // The engine says it can no longer be changed online: same as inside the cut-off.
  const lockOut = () => render({ ...view, actions: { ...view.actions, canCancel: false, canReschedule: false }, state: 'locked' });

  // The booking changed under the page (cut-off passed, already cancelled, …): show what the engine says now.
  async function refresh(failure) {
    const fresh = await api.me();
    if (fresh.kind === 'invalid') return invalid();
    if (fresh.kind !== 'booking') return lockOut();
    render(fresh);
    if (fresh.state === 'active') notice(failure); // nothing changed after all: say it didn't go through
  }

  async function load() {
    if (!api) return noLink();
    showOnly();
    notice(t().loading);
    const v = await api.me();
    if (v.kind === 'invalid') return invalid();
    if (v.kind !== 'booking') return failed();
    setLang(pickLocale(nav, v.booking.locale));
    render(v);
  }

  root.querySelectorAll('[data-mb-open]').forEach((btn) => btn.addEventListener('click', () => {
    actions.hidden = true;
    if (btn.dataset.mbOpen === 'cancel') {
      cancelError.hidden = true;
      cancelForm.hidden = false;
      $('textarea', cancelForm).focus();
    } else {
      resched.hidden = false;
      $('h2', resched).focus();
      void loadSlots();
    }
  }));
  root.querySelectorAll('[data-mb-back]').forEach((btn) => btn.addEventListener('click', () => {
    cancelForm.hidden = true;
    resched.hidden = true;
    actions.hidden = false;
    $('button', actions).focus();
  }));

  cancelForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!api || !view) return;
    const submit = $('button[type=submit]', cancelForm);
    submit.disabled = true;
    submit.textContent = t().cancelling;
    cancelError.hidden = true;
    const r = await api.cancel($('textarea', cancelForm).value, keyFor('cancel'));
    submit.disabled = false;
    submit.textContent = t().cancelConfirm;
    const outcome = outcomeOf(r);
    if (outcome !== 'retry') done('cancel');
    if (outcome === 'ok') {
      render({ ...view, booking: { ...view.booking, status: 'cancelled' }, state: 'cancelled' });
      notice(t().cancelDone, t().cancelledNext);
    } else if (outcome === 'invalid') invalid();
    else if (outcome !== 'retry') await refresh(t().cancelFailed);
    else {
      setText(cancelError, t().cancelFailed);
      cancelError.hidden = false;
      submit.focus();
      return;
    }
    title.focus();
  });

  async function loadSlots(before = '') {
    if (!api || !view) return;
    const run = ++slotsRun;
    picked = null;
    confirmBox.hidden = true;
    resched.append(confirmBox);
    days.replaceChildren();
    setText(slotsStatus, `${before} ${t().slotsLoading}`.trim());
    const { timeZone: tz, eventType, start } = view.booking;
    const from = localDate(new Date(), tz);
    const r = await api.slots(eventType, from, addDays(from, 41), tz);
    if (run !== slotsRun) return; // a newer load took over
    if (!r.ok) return setText(slotsStatus, `${before} ${t().slotsError}`.trim());
    const groups = groupSlots(r.data?.slots ?? [], tz, start, lang);
    if (!groups.length) return setText(slotsStatus, `${before} ${t().slotsNone}`.trim());
    setText(slotsStatus, `${before} ${fill(t().slotsZone, { zone: parts(groups[0].slots[0].start, tz, lang).zone })}`.trim());
    groups.forEach((g, index) => {
      const day = document.createElement('details');
      day.className = 'manage-day';
      day.setAttribute('name', 'mb-days'); // one day open at a time
      day.open = index === 0;
      const summary = document.createElement('summary');
      const label = document.createElement('span');
      label.className = 'manage-cap';
      label.textContent = g.label;
      const count = document.createElement('span');
      count.className = 'manage-day-count';
      count.textContent = g.slots.length === 1 ? t().oneTime : fill(t().manyTimes, { n: g.slots.length });
      const chevron = document.createElement('span');
      chevron.className = 'material-symbols-outlined manage-day-chevron'; // expand_more is in the site's icon subset (header menus)
      chevron.setAttribute('aria-hidden', 'true');
      chevron.textContent = 'expand_more';
      const sep = document.createElement('span');
      sep.className = 'sr-only'; // «Tue, Dec 22, 3 open times»: inside the label, so the flex summary does not add a space before the comma
      sep.textContent = ', ';
      label.append(sep);
      summary.append(label, count, chevron);
      const times = document.createElement('div');
      times.className = 'manage-times';
      for (const s of g.slots) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'manage-slot';
        b.setAttribute('aria-pressed', 'false');
        b.textContent = parts(s.start, tz, lang).time;
        b.addEventListener('click', () => pick(s, b));
        times.append(b);
      }
      day.append(summary, times);
      days.append(day);
    });
  }

  // The confirmation sits right under the chosen time, inside its day.
  function pick(s, btn) {
    picked = s;
    days.querySelectorAll('.manage-slot').forEach((x) => x.setAttribute('aria-pressed', String(x === btn)));
    const p = parts(s.start, view.booking.timeZone, lang);
    $('[data-mb-confirm-text]').textContent = fill(t().confirmMove, { day: p.day, time: p.time });
    confirmError.hidden = true;
    btn.closest('details').append(confirmBox);
    confirmBox.hidden = false;
    go.focus();
  }

  $('[data-mb-confirm-back]').addEventListener('click', () => {
    confirmBox.hidden = true;
    days.querySelector('[aria-pressed="true"]')?.focus();
  });

  go.addEventListener('click', async () => {
    if (!api || !view || !picked) return;
    go.disabled = true;
    go.textContent = t().moving;
    confirmError.hidden = true;
    const k = `reschedule:${picked.start}`;
    const r = await api.reschedule(picked.start, view.booking.timeZone, keyFor(k));
    go.disabled = false;
    go.textContent = t().moveConfirm;
    const outcome = outcomeOf(r);
    if (outcome !== 'retry') done(k);
    if (outcome === 'ok') {
      // Fresh actions: the new time may already be inside the cut-off.
      const fresh = await api.me();
      const b = r.data?.booking ?? view.booking;
      render(fresh.kind === 'booking' ? fresh : { ...view, booking: b, state: stateOf(b, view.actions, new Date()) });
      notice(t().moved);
    } else if (outcome === 'slot_taken') {
      void loadSlots(t().slotTaken);
      $('h2', resched).focus();
      return;
    } else if (outcome === 'invalid') invalid();
    else if (outcome === 'refresh') await refresh(t().moveFailed);
    else {
      setText(confirmError, t().moveFailed);
      confirmError.hidden = false;
      go.focus();
      return;
    }
    title.focus();
  });

  retryBtn.addEventListener('click', async () => {
    await load();
    (retryBtn.hidden ? title : retryGo).focus();
  });

  setLang(lang);
  void load();
}

if (typeof document !== 'undefined') init();
