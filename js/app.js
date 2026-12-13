/* Mise — UI layer */
(function () {
'use strict';
const C = window.Core;
C.init(window.INGREDIENTS_TXT, window.DISHES_RAW);

// ---------------------------------------------------------------- helpers
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTH_FULL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const todayISO = () => iso(new Date());
const addDays = (s, n) => { const d = new Date(s + 'T12:00:00'); d.setDate(d.getDate() + n); return iso(d); };
const dayLabel = s => { const d = new Date(s + 'T12:00:00'); return { dow: DOW[d.getDay()], dm: `${d.getDate()} ${MON[d.getMonth()]}`, wknd: d.getDay() === 0 || d.getDay() === 6 }; };
const enc = encodeURIComponent;

const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } },
};
const K = { plan: 'mise.plan.v1', hist: 'mise.history.v1', pantry: 'mise.pantry.v1', custom: 'mise.custom.v1', settings: 'mise.settings.v1' };

function blankPlan(start, n) { return { start: start || todayISO(), days: Array.from({ length: n || 7 }, () => ({ t: '' })), extras: [], ticks: {}, prepTicks: {} }; }
const SETTINGS_V = 2;
function defaultSettings() {
  return {
    v: SETTINGS_V, people: 1, store: 'none',
    homemade: Object.fromEntries(C.HOMEMADE.map(h => [h.id, h.def])),
    wholes: Object.fromEntries(C.WHOLES.map(w => [w.id, w.def])),
  };
}
function migrateSettings(raw) {
  const d = defaultSettings();
  const s = Object.assign({}, d, raw || {});
  s.homemade = Object.assign({}, d.homemade, s.homemade);
  s.wholes = Object.assign({}, d.wholes, s.wholes);
  if (raw && (raw.v || 1) < 2) { // v2: whole ducks & fish, home-made beef & fish stock on by default
    s.wholes.duck = true; s.wholes.fish = true; s.homemade.beefstock = true; s.homemade.fishstock = true;
  }
  s.v = SETTINGS_V;
  return s;
}
// old category codes in saved custom dishes
const OLD_CAT = { curry: 'stew', sharing: 'feast' };

let plan = store.get(K.plan, null) || blankPlan();
let history = store.get(K.hist, []);
let pantry = store.get(K.pantry, {});
let custom = store.get(K.custom, []);
let settings = migrateSettings(store.get(K.settings, null));
for (const o of custom) { o.cats = String(o.cats || 'main').split(/\s+/).map(c => OLD_CAT[c] || c).join(' '); C.addDish(o); }

const ui = {
  tab: 'plan', pane: 'browse', q: '', cat: '', region: '', cuis: new Set(), prot: '', kit: '', inSeason: false, quick: false, fresh: false, mine: false,
  sort: 'best', seed: Math.random(), target: null, limit: 60, moods: new Set(), parsed: [], dlgId: null, dlgPor: 1, nudge: null,
};

// ---------------------------------------------------------------- state
function dateOf(i) { return addDays(plan.start, i); }
function planMonth() { return new Date(plan.start + 'T12:00:00').getMonth() + 1; }
function cfg() { return { homemade: settings.homemade, wholes: settings.wholes, pantry }; }
function computeNow() { return C.compute(plan, cfg()); }
function ctxNow() { return C.makeCtx(plan, history, planMonth(), todayISO()); }

function logHistory() {
  const today = todayISO();
  const past = new Set();
  plan.days.forEach((d, i) => { const ds = dateOf(i); if (ds <= today) past.add(ds); });
  history = history.filter(h => !past.has(h.d));
  plan.days.forEach((d, i) => { const ds = dateOf(i); if (ds <= today && d.t === 'cook' && d.id) history.push({ d: ds, id: d.id }); });
  history.sort((a, b) => a.d < b.d ? -1 : 1);
  if (history.length > 1500) history = history.slice(-1500);
}
function save() {
  logHistory();
  store.set(K.plan, plan); store.set(K.hist, history); store.set(K.pantry, pantry);
  store.set(K.custom, custom); store.set(K.settings, settings);
}
function firstFree(after) {
  for (let i = (after ?? -1) + 1; i < plan.days.length; i++) { const d = plan.days[i]; if (d.t === '' || (d.t === 'cook' && !d.id)) return i; }
  return -1;
}
function isFree(i) { const d = plan.days[i]; return !!d && (d.t === '' || (d.t === 'cook' && !d.id)); }
function targetIndex() {
  if (ui.target != null && ui.target < plan.days.length && (ui.pinned || isFree(ui.target))) return ui.target;
  return firstFree();
}
function lastAgoText(id, ctx) {
  const a = ctx.lastAgo.get(id);
  if (a == null) return '';
  if (a === 0) return 'had today';
  if (a < 14) return `had ${a}d ago`;
  if (a < 60) return `had ${Math.round(a / 7)}w ago`;
  return `had ${Math.round(a / 30)}mo ago`;
}
let toastT;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('on');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2200);
}
function cuisChip(code) { return `<span class="cz" style="--h:${C.CUISINE_HUE[code] ?? 0}">${esc(C.CUISINES[code])}</span>`; }
function effortDots(e) { return `<span class="eff" title="${C.EFFORT[e]}">${'●'.repeat(e)}${'○'.repeat(3 - e)}</span>`; }
function isNarrow() { return window.matchMedia('(max-width: 900px)').matches; }

// ---------------------------------------------------------------- planning actions
function addToPlan(id, idx, opts) {
  let i = idx ?? targetIndex();
  if (i < 0) { plan.days.push({ t: '' }); i = plan.days.length - 1; }
  const before = leftValue(computeNow());
  const prev = plan.days[i] || {};
  plan.days[i] = { t: 'cook', id, people: opts?.people ?? (prev.t === 'cook' ? prev.people : settings.people) ?? 1, extra: opts?.extra ?? (prev.t === 'cook' ? prev.extra : 0) ?? 0 };
  if (plan.days[i].extra > 0) autoLeftovers(i);
  const nf = firstFree(i);
  ui.target = nf >= 0 ? nf : null; ui.pinned = false;
  makeNudge(id, before);
  save(); renderPlanSide(); renderResults();
  const d = C.DISH.get(id); const L = dayLabel(dateOf(i));
  toast(`${d.name} → ${L.dow} ${L.dm}${ui.nudge ? ' · it leaves some things to use up' : ''}`);
}
function autoLeftovers(i) {
  const n = plan.days[i].extra || 0;
  for (let k = 1; k <= n; k++) { const j = i + k; if (j < plan.days.length && plan.days[j].t === '') plan.days[j] = { t: 'left' }; }
}
function setRhythm(r) {
  const dishes = plan.days.filter(d => d.t === 'cook' && d.id).map(d => ({ id: d.id, people: d.people }));
  plan.days = plan.days.map((d, i) => {
    const cook = r === 'daily' || i % 2 === 0;
    if (!cook) return { t: 'left' };
    const x = dishes.shift();
    return { t: 'cook', id: x ? x.id : null, people: x ? x.people : settings.people, extra: r === 'alt' && i + 1 < plan.days.length ? 1 : 0 };
  });
  ui.target = firstFree(); save(); renderPlanSide(); renderResults();
}

// ---- leftovers-aware suggestions
/* What a plan leaves over, weighted: by-products and spare cuts matter more than half a pack. */
const LEFT_W = { made: 3, whole: 3, pack: 1 };
function leftValue(res) {
  const dayOf = new Map(res.cooks.map(c => [c.d.name, c.i]));
  const m = new Map();
  for (const l of res.left) {
    const w = (LEFT_W[l.kind] || 1) * (l.ing.section === 'herbs' ? 0.3 : 1);
    // a by-product only exists after the dish that makes it
    const day = l.kind === 'made' ? Math.min(...l.from.map(f => dayOf.get(f)).filter(x => x != null), Infinity) : null;
    m.set(l.key, { qty: l.qty, w, day: isFinite(day) ? day : null, kind: l.kind });
  }
  return m;
}
function leftGain(before, after, i) {
  let g = 0;
  for (const [k, b] of before) {
    if (b.day != null && i <= b.day) continue;
    const a = after.get(k);
    g += b.w * (a ? Math.max(0, 1 - a.qty / b.qty) : 1);
  }
  return g;
}
function newLeftPenalty(before, after) { let p = 0; for (const [k, a] of after) if (!before.has(k)) p += a.w * 0.35; return p; }
function slotDay(i) {
  const s = plan.days[i];
  return s && s.t === 'cook' ? { people: s.people || settings.people, extra: s.extra || 0 } : { people: settings.people, extra: 0 };
}
/* Dishes for night i that use up the most of what the rest of the plan leaves over. */
function leftoverPicks(i, n, exclude) {
  const baseDays = plan.days.slice();
  if (i < baseDays.length) baseDays[i] = { t: '' };
  const base = C.compute({ ...plan, days: baseDays }, cfg());
  const before = leftValue(base);
  if (![...before.entries()].some(([, v]) => v.w >= 1 && (v.day == null || v.day < i))) return [];
  const ctx = ctxNow();
  const cand = new Map();
  for (const l of base.left) {
    if (l.ing.section === 'herbs') continue;
    for (const d of C.dishesUsing(l.key)) if (!ctx.planIds.has(d.id) && d.id !== exclude) cand.set(d.id, d);
  }
  const baseRows = new Set(base.rows.map(r => r.key));
  const catN = {};
  baseDays.forEach(x => { const dd = x.t === 'cook' && x.id && C.DISH.get(x.id); if (dd) dd.cats.forEach(c => { catN[c] = (catN[c] || 0) + 1; }); });
  const nb = [baseDays[i - 1], baseDays[i + 1]].map(x => x && x.id && C.DISH.get(x.id)).filter(Boolean);
  const pre = [...cand.values()]
    .map(d => ({ d, s: C.scoreDish(d, ctx) + base.left.filter(l => d.uses.has(l.key)).reduce((a, l) => a + (LEFT_W[l.kind] || 1), 0) + filterBoost(d) }))
    .sort((a, b) => b.s - a.s).slice(0, 30);
  const slot = slotDay(i);
  return pre.map(({ d }) => {
    const days = baseDays.slice(); days[i] = { t: 'cook', id: d.id, people: slot.people, extra: slot.extra };
    const r = C.compute({ ...plan, days }, cfg());
    const after = leftValue(r);
    const gain = leftGain(before, after, i);
    const newRows = r.rows.filter(x => !baseRows.has(x.key)).length;
    const used = [...before.keys()].filter(k => { const b = before.get(k), a = after.get(k); return (b.day == null || b.day < i) && (!a || a.qty < b.qty - 1e-6); });
    const same = d.cats.reduce((a, c) => a + (catN[c] || 0), 0) * 0.6 + (nb.some(x => x.cats[0] === d.cats[0]) ? 1.2 : 0);
    const s = gain * 2 - newRows * 0.2 - newLeftPenalty(before, after) - same + C.scoreDish(d, ctx) * 0.35 + filterBoost(d) + Math.random() * 0.5;
    return { d, s, gain, used };
  }).filter(x => x.gain >= 0.5).sort((a, b) => b.s - a.s).slice(0, n);
}
/* After a pick: everything the plan so far leaves over (not just this dish), and dishes that use most of it. */
const planSig = () => JSON.stringify(plan.days.map(d => [d.t, d.id || '', d.people || 0, d.extra || 0]));
function makeNudge(id, before) {
  const res = computeNow();
  const after = leftValue(res);
  const items = res.left.filter(l => (after.get(l.key) || {}).w >= 1)
    .map(l => ({ text: `${leftQtyText(l)} ${l.key}`, key: l.key, w: after.get(l.key).w, fresh: !before.has(l.key) || l.qty > before.get(l.key).qty + 1e-6 }))
    .sort((a, b) => b.w - a.w || b.fresh - a.fresh);
  if (!items.length) { ui.nudge = null; return; }
  const ti = targetIndex();
  const picks = leftoverPicks(ti >= 0 ? ti : plan.days.length, 3);
  ui.nudge = { from: C.DISH.get(id).name, items, picks: picks.map(p => ({ id: p.d.id, used: p.used })), sig: planSig() };
}
function filterBoost(d) {
  let s = 0;
  if (ui.cat && d.cats.includes(ui.cat)) s += 1;
  if (ui.cuis.size && ui.cuis.has(d.cuisine)) s += 1.5;
  else if (ui.region && d.region === ui.region) s += 1;
  if (ui.prot && d.proteins.has(ui.prot)) s += 1;
  if (ui.kit && d.methods.has(ui.kit)) s += 1;
  return s;
}
function pickFor(i, exclude) {
  // something that uses up what the plan leaves over comes first
  const lp = leftoverPicks(i, 2, exclude);
  if (lp.length && lp[0].gain >= 0.9) return lp[Math.random() < 0.75 || lp.length < 2 ? 0 : 1].d;
  const ctx = ctxNow();
  const res = computeNow();
  const leftKeys = res.left.filter(l => l.ing.section !== 'herbs').map(l => l.key);
  const L = dayLabel(dateOf(i));
  const day = plan.days[i];
  const prevCat = i > 0 && plan.days[i - 1].id && C.DISH.get(plan.days[i - 1].id) ? C.DISH.get(plan.days[i - 1].id).cats[0] : null;
  const scored = C.DISHES.filter(d => d.id !== exclude && !ctx.planIds.has(d.id)).map(d => {
    let s = C.scoreDish(d, ctx) + Math.random() * 2.2;
    if (leftKeys.some(k => d.uses.has(k))) s += 1.2;
    if (d.effort === 3 && !L.wknd) s -= 1.5;
    if (d.effort === 3 && L.wknd) s += 0.5;
    if (day && day.extra > 0 && d.cats.some(c => c === 'stew' || c === 'soup')) s += 0.6;
    if (prevCat && d.cats[0] === prevCat) s -= 0.7;
    s += filterBoost(d);
    return { d, s };
  }).sort((a, b) => b.s - a.s);
  return scored.length ? scored[0].d : null;
}
function fillPlan() {
  let slots = plan.days.map((d, i) => (d.t === 'cook' && !d.id) ? i : -1).filter(i => i >= 0);
  if (!slots.length) slots = plan.days.map((d, i) => d.t === '' ? i : -1).filter(i => i >= 0);
  if (!slots.length) { toast('No empty days to fill — add a day or clear one'); return; }
  let usedUp = 0;
  for (const i of slots) {
    const lp = leftoverPicks(i, 2);
    let d;
    if (lp.length && lp[0].gain >= 0.9) { d = lp[0].d; usedUp++; } else d = pickFor(i);
    if (!d) break;
    const prev = plan.days[i];
    plan.days[i] = { t: 'cook', id: d.id, people: prev.t === 'cook' ? prev.people : settings.people, extra: prev.t === 'cook' ? prev.extra || 0 : 0 };
  }
  ui.nudge = null;
  ui.target = firstFree(); save(); renderPlanSide(); renderResults();
  toast(`Filled ${slots.length} ${C.plural('night', slots.length)}${usedUp ? ` — ${usedUp} chosen to use up leftovers` : ''}. Shake any you don't fancy`);
}
function newWeek() {
  const end = addDays(plan.start, plan.days.length);
  const start = end >= todayISO() ? end : todayISO();
  save();
  plan = blankPlan(start, plan.days.length);
  ui.target = 0; save(); renderAll();
  toast('New week started — last week is in your history');
}

// ---------------------------------------------------------------- browse
function filtered() {
  const q = ui.q.trim();
  const nq = C.norm(q);
  const terms = nq.split(' ').filter(Boolean);
  const ingKey = q.length >= 3 ? C.lookup(q) : null;
  const ctx = ctxNow();
  let list = C.DISHES.filter(d => {
    if (ui.cat && !d.cats.includes(ui.cat)) return false;
    if (ui.cuis.size && !ui.cuis.has(d.cuisine)) return false;
    if (!ui.cuis.size && ui.region && d.region !== ui.region) return false;
    if (ui.prot && !d.proteins.has(ui.prot)) return false;
    if (ui.kit && !d.methods.has(ui.kit)) return false;
    if (ui.inSeason && !C.inSeason(d, ctx.month)) return false;
    if (ui.quick && d.effort > 1) return false;
    if (ui.fresh && (ctx.lastAgo.get(d.id) ?? 999) < 42) return false;
    if (ui.mine && !d.custom) return false;
    if (!terms.length) return true;
    if (ingKey && d.uses.has(ingKey)) return true;
    return terms.every(t => d.text.includes(t));
  });
  const sc = new Map(list.map(d => [d.id, C.scoreDish(d, ctx) + (ingKey && d.items.some(i => i.key === ingKey) ? 3 + Math.min(2, C.amountOf(d, ingKey) / 100) : 0)]));
  if (ui.sort === 'az') list.sort((a, b) => a.name.localeCompare(b.name));
  else if (ui.sort === 'random') { const r = new Map(list.map(d => [d.id, hash(d.id + ui.seed)])); list.sort((a, b) => r.get(a.id) - r.get(b.id)); }
  else if (ui.sort === 'quick') list.sort((a, b) => a.effort - b.effort || sc.get(b.id) - sc.get(a.id));
  else {
    list.sort((a, b) => sc.get(b.id) - sc.get(a.id) || a.name.localeCompare(b.name));
    if (!ui.cuis.size || ui.cuis.size > 1) { // spread cuisines so one doesn't dominate the top
      const seen = new Map(), adj = new Map();
      for (const d of list) { const n = seen.get(d.cuisine) || 0; adj.set(d.id, sc.get(d.id) - n * 0.7); seen.set(d.cuisine, n + 1); }
      list.sort((a, b) => adj.get(b.id) - adj.get(a.id));
    }
  }
  return { list, ingKey, ctx };
}
function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967295; }

function renderChips() {
  $('#catChips').innerHTML = [['', 'All'], ...Object.entries(C.CATS)].map(([k, v]) =>
    `<button class="chip ${ui.cat === k ? 'on' : ''}" data-act="cat" data-k="${k}">${esc(v)}</button>`).join('');
  const count = {};
  for (const d of C.DISHES) { count[d.cuisine] = (count[d.cuisine] || 0) + 1; count[d.region] = (count[d.region] || 0) + 1; }
  const regions = [...C.REGIONS.map(r => [r[0], r[1], r[2]]), ...(count.ww ? [['ww', 'Elsewhere', 280]] : [])];
  $('#regionChips').innerHTML = `<button class="chip ${!ui.region ? 'on' : ''}" data-act="region" data-k="">Everywhere</button>` +
    regions.map(([k, v, h]) => `<button class="chip cz-chip ${ui.region === k ? 'on' : ''}" style="--h:${h}" data-act="region" data-k="${k}">${esc(v)}</button>`).join('');
  const cz = ui.region ? Object.keys(C.CUISINES).filter(k => C.CUISINE_REGION[k] === ui.region && count[k]) : [];
  $('#cuisChips').innerHTML = cz.length > 1 ? cz.map(k =>
    `<button class="chip cz-chip ${ui.cuis.has(k) ? 'on' : ''}" style="--h:${C.CUISINE_HUE[k]}" data-act="cuis" data-k="${k}">${esc(C.CUISINES[k])} <span class="n">${count[k]}</span></button>`).join('') +
    (ui.cuis.size ? `<button class="chip ghost" data-act="cuis-clear">all of ${esc(C.REGION_LABEL[ui.region])}</button>` : '') : '';
  $('#cuisChips').hidden = cz.length <= 1;
  $('#fProt').innerHTML = `<option value="">Any main ingredient</option>` + Object.entries(C.PROTEINS).map(([k, v]) => `<option value="${k}" ${ui.prot === k ? 'selected' : ''}>${esc(v)}</option>`).join('');
  $('#fKit').innerHTML = `<option value="">Any kit</option>` + Object.entries(C.METHODS).map(([k, v]) => `<option value="${k}" ${ui.kit === k ? 'selected' : ''}>${esc(v)}</option>`).join('');
  $('#fProt').classList.toggle('set', !!ui.prot); $('#fKit').classList.toggle('set', !!ui.kit);
  const tg = [['inSeason', 'In season'], ['quick', 'Quick'], ['fresh', "Haven't had lately"]];
  if (custom.length) tg.push(['mine', 'My dishes']);
  $('#toggles').innerHTML = tg.map(([k, v]) => `<button class="chip tog ${ui[k] ? 'on' : ''}" data-act="tog" data-k="${k}">${esc(v)}</button>`).join('');
  const m = planMonth();
  const prod = C.seasonalProduce(m).slice(0, 16);
  $('#seasonStrip').innerHTML = `<span class="label">In season in ${MONTH_FULL[m - 1]}:</span> ` +
    prod.map(i => `<button class="link" data-act="q" data-q="${esc(i.name)}">${esc(i.name)}</button>`).join('<span class="dot">·</span>');
}
function renderResults() {
  const { list, ingKey, ctx } = filtered();
  const ti = targetIndex();
  const tl = ti >= 0 ? dayLabel(dateOf(ti)).dow : 'new day';
  let info = `${list.length} ${C.plural('dish', list.length)}`;
  if (ingKey) info = `Dishes using <b>${esc(ingKey)}</b> · ${list.length}`;
  renderNudge();
  $('#resultsInfo').innerHTML = `<span>${info}</span><span class="tgt">Adding to: <b>${esc(ti >= 0 ? `${dayLabel(dateOf(ti)).dow} ${dayLabel(dateOf(ti)).dm}` : 'a new day')}</b></span>`;
  const m = ctx.month;
  const shown = list.slice(0, ui.limit);
  $('#results').innerHTML = shown.map(d => {
    const ss = C.seasonScore(d, m);
    const sTag = ss >= 1.5 ? '<span class="tag good">in season</span>' : ss < -1 ? '<span class="tag off">out of season</span>' : '';
    const kit = d.kitList.map(k => `<span class="tag kit">${esc(C.KIT[k])}</span>`).join('');
    const la = lastAgoText(d.id, ctx);
    const inPlan = ctx.planIds.has(d.id);
    return `<article class="card ${inPlan ? 'inplan' : ''}" data-act="open" data-id="${d.id}">
      <div class="c-top">${cuisChip(d.cuisine)}${effortDots(d.effort)}</div>
      <h3>${esc(d.name)}</h3>
      <div class="c-meta">${d.cats.map(c => esc(C.CATS[c])).join(' · ')}</div>
      <div class="c-tags">${sTag}${kit}${la ? `<span class="tag hist">${la}</span>` : ''}${d.custom ? '<span class="tag mine">mine</span>' : ''}${inPlan ? '<span class="tag plan">in plan</span>' : ''}</div>
      <button class="add" data-act="add" data-id="${d.id}" title="Add to ${tl}">+ ${esc(tl)}</button>
    </article>`;
  }).join('') + (list.length > ui.limit ? `<button class="more" data-act="more">Show ${Math.min(60, list.length - ui.limit)} more</button>` : '') +
    (!list.length ? `<div class="empty">Nothing matches. ${ui.q ? `Try the <button class="link" data-act="tab" data-tab="wild">Wildcard</button> to ask an AI for a dish using “${esc(ui.q)}”.` : ''}</div>` : '');
}

function renderNudge() {
  const el = $('#nudge');
  const n = ui.nudge;
  if (!n || n.sig !== planSig()) { ui.nudge = null; el.innerHTML = ''; el.hidden = true; return; }
  el.hidden = false;
  const MAX = 8;
  const shown = n.items.slice(0, MAX).map(it => `<span class="lo ${it.fresh ? 'fresh' : ''}" ${it.fresh ? `title="new from ${esc(n.from)}"` : ''}>${esc(it.text)}</span>`).join(', ');
  const more = n.items.length > MAX ? ` and ${n.items.length - MAX} more` : '';
  el.innerHTML = `<div class="nudge-t">So far this week leaves ${shown}${more}. <span class="muted small">(highlighted: new from ${esc(n.from)})</span></div>
    ${n.picks.length ? `<div class="nudge-t">These would use the most of it:</div>
    <div class="ideas">${n.picks.map(p => { const d = C.DISH.get(p.id); return d ? `<button class="idea" data-act="add" data-id="${d.id}">+ ${esc(d.name)} <span class="uses">uses ${esc(p.used.join(', '))}</span></button>` : ''; }).join('')}</div>`
    : `<div class="muted small">Nothing in the library uses these up well — try <button class="link" data-act="tab" data-tab="wild">Wildcard</button>.</div>`}
    <button class="x" data-act="nudge-close" aria-label="Dismiss">✕</button>`;
}

// ---------------------------------------------------------------- week panel
function renderPlanSide() {
  const res = computeNow();
  const ctx = ctxNow();
  const alloc = C.allocLeftovers(plan.days);
  const ti = targetIndex();
  const today = todayISO();
  const todoLine = t => `<li class="${plan.prepTicks[t.id] ? 'done' : ''}" data-act="prep-tick" data-id="${esc(t.id)}"><span class="box"></span>${esc(t.text)}</li>`;
  const early = res.tasks.filter(t => t.day < 0);
  const rows = plan.days.map((day, i) => {
    const ds = dateOf(i), L = dayLabel(ds);
    const d = day.id ? C.DISH.get(day.id) : null;
    const todos = res.tasks.filter(t => t.day === i);
    const todoHtml = todos.length ? `<ul class="todos">${todos.map(todoLine).join('')}</ul>` : '';
    let body = '';
    if (day.t === 'cook' && d) {
      body = `<button class="dish-name" data-act="open" data-id="${d.id}">${esc(d.name)}</button>
        <div class="dline">${cuisChip(d.cuisine)} ${effortDots(d.effort)} ${d.note ? `<span class="prep" title="${esc(d.note)}">prep</span>` : ''}</div>
        <div class="steppers">
          <span class="st"><span class="lbl">eating</span><button data-act="people" data-i="${i}" data-d="-1">−</button><b>${day.people || 1}</b><button data-act="people" data-i="${i}" data-d="1">+</button></span>
          <span class="st"><span class="lbl">for later</span><button data-act="extra" data-i="${i}" data-d="-1">−</button><b>${day.extra || 0}</b><button data-act="extra" data-i="${i}" data-d="1">+</button></span>
        </div>`;
    } else if (day.t === 'cook') {
      body = `<span class="muted">Cooking — pick a dish ${isNarrow() ? '' : '←'}</span>
        <div class="steppers"><span class="st"><span class="lbl">eating</span><button data-act="people" data-i="${i}" data-d="-1">−</button><b>${day.people || 1}</b><button data-act="people" data-i="${i}" data-d="1">+</button></span>
        <span class="st"><span class="lbl">for later</span><button data-act="extra" data-i="${i}" data-d="-1">−</button><b>${day.extra || 0}</b><button data-act="extra" data-i="${i}" data-d="1">+</button></span></div>`;
    } else if (day.t === 'left') {
      const src = alloc.perDay[i];
      body = src ? `<span class="left">Leftovers · ${esc(C.DISH.get(src)?.name || '')}</span>` : `<span class="warn">Leftovers — none planned yet (set “for later” on an earlier night)</span>`;
    } else if (day.t === 'out') {
      body = `<span class="muted">Night off</span>`;
    } else {
      body = `<span class="muted">${i === ti ? 'Pick a dish, or mark leftovers / off' : '—'}</span>`;
    }
    return `<li class="day t-${day.t || 'none'} ${i === ti ? 'target' : ''} ${ds < today ? 'past' : ''}" data-act="target" data-i="${i}">
      <div class="date"><b>${L.dow}</b><span>${L.dm}</span></div>
      <div class="body">${body}${todoHtml}</div>
      <div class="acts">
        <div class="seg">
          <button class="${day.t === 'cook' ? 'on' : ''}" data-act="type" data-i="${i}" data-t="cook" title="Cook">Cook</button>
          <button class="${day.t === 'left' ? 'on' : ''}" data-act="type" data-i="${i}" data-t="left" title="Eat leftovers">Left</button>
          <button class="${day.t === 'out' ? 'on' : ''}" data-act="type" data-i="${i}" data-t="out" title="Night off / out">Off</button>
        </div>
        <div class="mini">
          <button data-act="dice" data-i="${i}" title="Suggest something">⟳</button>
          <button data-act="clear-day" data-i="${i}" title="Clear">✕</button>
        </div>
      </div>
    </li>`;
  }).join('');

  const cooks = plan.days.filter(d => d.t === 'cook' && d.id);
  const portions = cooks.reduce((a, d) => a + C.portionsOf(d), 0);
  const nLeft = plan.days.filter(d => d.t === 'left').length;
  const spare = alloc.spare.reduce((a, p) => a + p.n, 0);
  const sum = `${cooks.length} ${C.plural('cook', cooks.length)} · ${portions} ${C.plural('portion', portions)} · ${nLeft} leftover ${C.plural('night', nLeft)}` +
    (spare ? ` · <span class="good">${spare} spare for the freezer</span>` : '');

  $('#week').innerHTML = `
    <div class="week-head">
      <div class="wh-row">
        <label class="start">Week from <input type="date" id="startDate" value="${plan.start}"></label>
        <span class="st daycount"><span class="lbl">days</span><button data-act="days" data-d="-1">−</button><b>${plan.days.length}</b><button data-act="days" data-d="1">+</button></span>
      </div>
      <div class="wh-row rhythm">
        <button class="chip" data-act="rhythm" data-r="daily" title="Cook every night">Cook daily</button>
        <button class="chip" data-act="rhythm" data-r="alt" title="Cook 2 portions, leftovers the next night">Cook 2 · skip a day</button>
        <button class="chip accent" data-act="fill" title="Fill the empty nights: first with dishes that use up what the plan leaves over (stock from a carcass, the other fillet, half a pack), then with seasonal, varied ideas">✦ Fill the gaps</button>
      </div>
    </div>
    ${early.length ? `<div class="early"><b>Before ${esc(dayLabel(plan.start).dow)}</b><ul class="todos">${early.map(todoLine).join('')}</ul></div>` : ''}
    <ol class="days">${rows}</ol>
    <div class="week-sum">${sum}</div>
    <div class="week-actions">
      <button class="primary" data-act="tab" data-tab="list">Shopping list →</button>
      <button data-act="save-plan" title="Download this plan as a file">Save plan</button>
      <button data-act="open-file" title="Open a saved plan file">Open…</button>
      <button data-act="new-week">New week</button>
      <button class="ghost" data-act="clear-plan">Clear</button>
    </div>
    ${renderLeftovers(res, ctx, 3)}`;
  const n = cooks.length;
  $('#weekCount').textContent = n ? n : '';
  updateListBadge(res);
  updateTodoBadge(res);
}
function leftQtyText(l) {
  const u = l.ing.unit;
  if (u === 'g' || u === 'ml') return C.fmtQty(l.qty, u);
  const r = C.round(l.qty, l.qty < 1 ? 1 : 0);
  return r + '×';
}
function renderLeftovers(res, ctx, n) {
  const items = res.left.filter(l => l.ing.section !== 'herbs')
    .map(l => ({ ...l, ideas: C.ideasFor(l.key, ctx, n) }))
    .sort((a, b) => (a.kind === 'pack') - (b.kind === 'pack'));
  if (!items.length) return '';
  const withIdeas = items.filter(l => l.ideas.length), rest = items.filter(l => !l.ideas.length);
  const lis = withIdeas.map(l => {
    const src = l.kind === 'made' ? `from ${esc(l.from.join(', '))}` : l.kind === 'whole' ? 'spare from jointing' : 'rest of the pack';
    return `<li><div class="lo-h"><b>${esc(leftQtyText(l))} ${esc(l.key)}</b> <span class="muted">${src}</span></div>
      <div class="ideas">${l.ideas.map(d => `<button class="idea" data-act="add" data-id="${d.id}" title="Add to the next free night">+ ${esc(d.name)}</button>`).join('')}</div></li>`;
  }).join('');
  const also = rest.length ? `<p class="small muted">Also spare: ${rest.map(l => esc(`${leftQtyText(l)} ${l.key}`)).join(', ')}</p>` : '';
  return `<section class="leftovers"><h3>Use it up</h3><p class="muted small">Leftovers and spare packs this plan creates. Add one of these later in the week and it's taken off the list.</p><ul>${lis}</ul>${also}</section>`;
}

// ---------------------------------------------------------------- shopping list
function storeLink(key, as) {
  const term = (as && as[0]) || key;
  const s = settings.store;
  if (s === 'waitrose') return `https://www.waitrose.com/ecom/shop/search?searchTerm=${enc(term)}`;
  if (s === 'ocado') return `https://www.ocado.com/search?entry=${enc(term)}`;
  if (s === 'tesco') return `https://www.tesco.com/groceries/en-GB/search?query=${enc(term)}`;
  return null;
}
function grouped(rows) {
  const by = new Map();
  for (const r of rows) { const s = r.ing.section || 'other'; if (!by.has(s)) by.set(s, []); by.get(s).push(r); }
  return C.SECTIONS.filter(([k]) => by.has(k)).map(([k, label]) => [k, label, by.get(k).sort((a, b) => a.key.localeCompare(b.key))]);
}
function rangeText() {
  const a = dayLabel(plan.start), b = dayLabel(dateOf(plan.days.length - 1));
  return `${a.dow} ${a.dm} – ${b.dow} ${b.dm}`;
}
function updateListBadge(res) {
  res = res || computeNow();
  const n = res.rows.filter(r => !plan.ticks[r.key]).length + plan.extras.filter(e => !e.done).length;
  $('#listCount').textContent = n || '';
}
function renderList() {
  const res = computeNow();
  const v = $('#view-list');
  const cooks = plan.days.map((d, i) => ({ d, i })).filter(x => x.d.t === 'cook' && x.d.id);
  if (!cooks.length && !plan.extras.length) {
    v.innerHTML = `<div class="empty big"><h2>Nothing planned yet</h2><p>Pick some dinners on the <button class="link" data-act="tab" data-tab="plan">Plan</button> tab and the shopping list builds itself.</p></div>`;
    updateListBadge(res); return;
  }
  const dinners = plan.days.map((d, i) => {
    const L = dayLabel(dateOf(i));
    if (d.t === 'cook' && d.id) return `<li><b>${L.dow}</b> ${esc(C.DISH.get(d.id)?.name)} <span class="muted">×${C.portionsOf(d)}</span></li>`;
    if (d.t === 'left') return `<li class="muted"><b>${L.dow}</b> leftovers</li>`;
    if (d.t === 'out') return `<li class="muted"><b>${L.dow}</b> night off</li>`;
    return '';
  }).join('');
  const secs = grouped(res.rows).map(([k, label, rows]) => `
    <section class="sec"><h3>${esc(label)}</h3><ul class="items">${rows.map(r => {
      const link = storeLink(r.key, r.as);
      const need = r.qty != null ? `need ${C.fmtQty(r.qty, r.ing.unit).replace('× ', '')}` : (r.restock ? 'running low' : 'as needed');
      return `<li class="item ${plan.ticks[r.key] ? 'done' : ''}" data-act="tick" data-key="${esc(r.key)}">
        <span class="box"></span>
        <span class="nm">${esc(C.displayName(r.key, r.as))}${r.restock ? ' <span class="tag off">restock</span>' : ''}</span>
        <span class="buy">${esc(r.buy.text || '')}</span>
        ${link ? `<a class="shop" href="${link}" target="_blank" rel="noopener" title="Search ${esc(settings.store)}">↗</a>` : ''}
        <span class="sub">${esc(need)}${r.dishes.length ? ' · ' + esc(r.dishes.join(', ')) : ''}</span>
      </li>`;
    }).join('')}</ul></section>`).join('');

  const extras = `<section class="sec extras"><h3>Extras</h3><ul class="items">${plan.extras.map((e, i) => `
      <li class="item ${e.done ? 'done' : ''}" data-act="tick-extra" data-i="${i}"><span class="box"></span><span class="nm">${esc(e.text)}</span><button class="x" data-act="del-extra" data-i="${i}">✕</button></li>`).join('')}</ul>
      <form class="addx" data-form="extra"><input id="extraIn" placeholder="Add anything else… (kitchen roll, wine for friends)"><button>Add</button></form></section>`;

  const notes = [];
  if (res.wholes.length) notes.push(...res.wholes.map(w => `<li><b>${w.n} ${esc(C.plural(w.whole, w.n))}</b> to ${esc(w.verb.toLowerCase())}: ${w.parts.filter(p => p.used > 0).map(p => `${esc(p.label)} for ${esc(p.dishes.join(', '))}`).join('; ')}${w.parts.filter(p => p.spare > 0).map(p => ` · ${p.spare} spare ${esc(p.label)}`).join('')} · ${esc(w.bones)} → stock</li>`));
  if (res.covered.length) notes.push(...mergeCovered(res.covered).map(c => `<li>Covered by your own cooking: <b>${esc(c.key)}</b>${c.qty ? ` (${esc(fmtAny(c.key, c.qty))})` : ''} from ${esc(c.from.join(', '))} → ${esc(c.dishes.join(', '))}${c.stretch ? ' <span class="muted">(slightly short — stretch the stock with a little water)</span>' : ''}</li>`));
  if (res.homemade.length) notes.push(`<li>Making yourself: ${res.homemade.map(h => `<b>${esc(h.key)}</b>${h.qty ? ' ' + esc(fmtAny(h.key, h.qty)) : ''}`).join(', ')} <span class="muted">(change in Settings)</span></li>`);
  if (res.fallbacks.length) notes.push(...res.fallbacks.map(f => `<li>No ${esc(f.key)} planned, so buying instead: ${esc(f.text)} <span class="muted">(for ${esc(f.dishes.join(', '))})</span></li>`));

  const cup = res.cupboard.sort((a, b) => a.key.localeCompare(b.key));
  v.innerHTML = `
    <div class="list-head">
      <div><h2>Shopping list</h2><p class="muted">${rangeText()} · ${cooks.length} ${C.plural('cook', cooks.length)}</p></div>
      <div class="list-actions">
        <button class="primary" data-act="copy">Copy</button>
        <button data-act="whatsapp">WhatsApp</button>
        ${navigator.share ? '<button data-act="share">Share…</button>' : ''}
        <button data-act="txt">Download .txt</button>
        <label class="storesel">Links <select id="storeSel">
          ${[['none', 'none'], ['waitrose', 'Waitrose'], ['ocado', 'Ocado'], ['tesco', 'Tesco']].map(([k, l]) => `<option value="${k}" ${settings.store === k ? 'selected' : ''}>${l}</option>`).join('')}
        </select></label>
      </div>
    </div>
    <ul class="dinners">${dinners}</ul>
    <div class="list-grid">
      <div class="list-main">${secs}${extras}
        <p class="muted small">Tap an item to tick it off. Ticked items are left out when you copy or send the list.</p>
      </div>
      <aside class="list-side">
        ${cup.length ? `<section class="sec cupboard-check"><h3>From your cupboard <span class="muted">(${cup.length})</span></h3>
          <p class="muted small">Assumed in stock. Tap anything you're out of to add it to the list.</p>
          <div class="cupchips">${cup.map(c => `<button class="chip" data-act="pantry" data-key="${esc(c.key)}" data-s="low" title="${esc(c.dishes.join(', '))}">${esc(c.key)}</button>`).join('')}</div></section>` : ''}
        ${notes.length ? `<section class="sec notes"><h3>How this list was worked out</h3><ul>${notes.join('')}</ul></section>` : ''}
        ${renderLeftovers(res, ctxNow(), 2)}
      </aside>
    </div>`;
  updateListBadge(res);
}
function mergeCovered(cov) {
  const m = new Map();
  for (const c of cov) {
    const x = m.get(c.key) || { key: c.key, qty: 0, from: new Set(), dishes: new Set() };
    x.qty += c.qty || 0; x.stretch = x.stretch || c.stretch; c.from.forEach(f => x.from.add(f)); c.dishes.forEach(d => x.dishes.add(d)); m.set(c.key, x);
  }
  return [...m.values()].map(x => ({ ...x, from: [...x.from], dishes: [...x.dishes] }));
}
function fmtAny(key, q) {
  const ing = C.ING.get(key);
  if (!ing) return C.round(q) + '';
  if (ing.unit === 'pc') return C.round(q, 1) + '';
  return C.fmtQty(q, ing.unit);
}
function listText() {
  const res = computeNow();
  const out = [`🛒 Shopping · ${rangeText()}`, ''];
  const dn = plan.days.map((d, i) => {
    const L = dayLabel(dateOf(i));
    if (d.t === 'cook' && d.id) return `${L.dow}  ${C.DISH.get(d.id)?.name} (${C.portionsOf(d)})`;
    if (d.t === 'left') return `${L.dow}  leftovers`;
    if (d.t === 'out') return `${L.dow}  –`;
    return null;
  }).filter(Boolean);
  if (dn.length) out.push(...dn, '');
  for (const [, label, rows] of grouped(res.rows)) {
    const live = rows.filter(r => !plan.ticks[r.key]);
    if (!live.length) continue;
    out.push(label.toUpperCase());
    for (const r of live) out.push(`- ${C.displayName(r.key, r.as)}${r.buy.text ? ': ' + r.buy.text : ''}`);
    out.push('');
  }
  const ex = plan.extras.filter(e => !e.done);
  if (ex.length) { out.push('EXTRAS'); ex.forEach(e => out.push('- ' + e.text)); out.push(''); }
  return out.join('\n').trim() + '\n';
}
function download(name, text, type) {
  const blob = new Blob([text], { type: type || 'text/plain' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
async function copyText(t) {
  try { await navigator.clipboard.writeText(t); toast('Copied to clipboard'); }
  catch (e) {
    const ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); toast('Copied to clipboard'); } catch (e2) { toast('Copy failed'); }
    ta.remove();
  }
}

// ---------------------------------------------------------------- to do
const TODO_ICON = { soak: '💧', joint: '🔪', make: '🍲', note: '⏱' };
function todoGroups(res) {
  const by = new Map();
  for (const t of res.tasks) { const k = Math.max(-1, t.day); if (!by.has(k)) by.set(k, []); by.get(k).push(t); }
  return [...by.entries()].sort((a, b) => a[0] - b[0]).map(([k, list]) => {
    const L = dayLabel(dateOf(Math.max(0, k)));
    const cook = k >= 0 && plan.days[k] && plan.days[k].t === 'cook' && plan.days[k].id ? C.DISH.get(plan.days[k].id)?.name : '';
    return { k, title: k < 0 ? `Before ${L.dow} ${L.dm}` : `${L.dow} ${L.dm}`, cook, list };
  });
}
function updateTodoBadge(res) {
  res = res || computeNow();
  const n = res.tasks.filter(t => !plan.prepTicks[t.id]).length;
  $('#todoCount').textContent = n || '';
}
function renderTodo() {
  const res = computeNow();
  const v = $('#view-todo');
  if (!res.tasks.length) {
    v.innerHTML = `<div class="empty big"><h2>Nothing to do ahead</h2><p>Stocks, soaking, marinating, filleting and jointing show up here once you plan dishes that need them.</p></div>`;
    updateTodoBadge(res); return;
  }
  v.innerHTML = `
    <div class="list-head">
      <div><h2>Prep to do</h2><p class="muted">${rangeText()} · what to do on which day so each dinner is ready. Stocks, soaks and marinades go the day before.</p></div>
      <div class="list-actions">
        <button class="primary" data-act="todo-copy">Copy</button>
        <button data-act="todo-whatsapp">WhatsApp</button>
        <button data-act="todo-txt">Download .txt</button>
      </div>
    </div>
    <div class="todo-days">${todoGroups(res).map(g => `<section class="sec"><h3>${esc(g.title)}${g.cook ? ` <span class="muted">· cooking ${esc(g.cook)}</span>` : ''}</h3>
      <ul class="items">${g.list.map(t => `<li class="item ${plan.prepTicks[t.id] ? 'done' : ''}" data-act="prep-tick" data-id="${esc(t.id)}"><span class="box"></span>
        <span class="nm">${TODO_ICON[t.kind] || ''} ${esc(t.text)}</span>${t.for.length && t.kind !== 'note' ? `<span class="sub">for ${esc(t.for.join(', '))}</span>` : ''}</li>`).join('')}</ul></section>`).join('')}</div>
    <p class="muted small">Tap to tick off. Ticked items are left out when you copy or send.</p>`;
  updateTodoBadge(res);
}
function todoText() {
  const res = computeNow();
  const out = [`📋 Prep · ${rangeText()}`, ''];
  for (const g of todoGroups(res)) {
    const live = g.list.filter(t => !plan.prepTicks[t.id]);
    if (!live.length) continue;
    out.push(g.title.toUpperCase() + (g.cook ? ` (${g.cook})` : ''));
    live.forEach(t => out.push(`- ${t.text}`));
    out.push('');
  }
  return out.join('\n').trim() + '\n';
}

// ---------------------------------------------------------------- cupboard
function pantryState(key) { const ing = C.ING.get(key); return pantry[key] || (ing && ing.pantry) || 'buy'; }
function buildCupboard() {
  $('#view-cupboard').innerHTML = `
    <div class="page-head"><div><h2>Cupboard</h2>
      <p class="muted">What you keep in. <b>Have</b> items stay off the list. Mark <b>Low</b> to restock on the next shop. <b>Buy as needed</b> items go on the list only when a dish needs them.</p></div>
      <div class="head-actions"><input id="cupQ" type="search" placeholder="Filter…"><button data-act="cup-reset">Reset to defaults</button></div></div>
    <div id="cupList" class="cup-grid"></div>`;
}
function renderCupboard() {
  if (!$('#cupList')) buildCupboard();
  const q = C.norm($('#cupQ').value || '');
  const items = [...C.ING.values()].filter(i => i.pantry && (!q || C.norm(i.name).includes(q)));
  const by = grouped(items.map(ing => ({ key: ing.name, ing })));
  $('#cupList').innerHTML = by.map(([k, label, rows]) => `<section class="sec"><h3>${esc(label)}</h3><ul class="cup">${rows.map(r => {
    const s = pantryState(r.key);
    return `<li class="s-${s}"><span class="nm">${esc(r.key)}</span><span class="seg">
      <button class="${s === 'have' ? 'on' : ''}" data-act="pantry" data-key="${esc(r.key)}" data-s="have">Have</button>
      <button class="${s === 'low' ? 'on low' : ''}" data-act="pantry" data-key="${esc(r.key)}" data-s="low">Low</button>
      <button class="${s === 'buy' ? 'on' : ''}" data-act="pantry" data-key="${esc(r.key)}" data-s="buy" title="Buy only when a dish needs it">As needed</button>
    </span></li>`;
  }).join('')}</ul></section>`).join('');
}

// ---------------------------------------------------------------- wildcard (AI prompt)
const MOODS = ['comforting', 'fresh & light', 'quick weeknight', 'weekend project', 'impress friends', 'uses my kit', 'vegetarian', 'fiery'];
function buildWild() {
  $('#view-wild').innerHTML = `
    <div class="page-head"><div><h2>Wildcard</h2>
      <p class="muted">For when the library isn't enough. Build a prompt, ask Claude or ChatGPT, paste the answer back, and the dishes join your library and shopping list.</p></div></div>
    <div class="wild-grid">
      <div class="wild-form">
        <label>Type <select id="wType"><option value="">Any dinner</option>${Object.entries(C.CATS).map(([k, v]) => `<option value="${k}">${esc(v)}</option>`).join('')}</select></label>
        <label>Cuisine <select id="wCuis"><option value="">Anywhere in the world</option><option value="new">One I haven't cooked lately</option>
          ${C.REGIONS.map(([rid, label, , list]) => `<optgroup label="${esc(label)}"><option value="r:${rid}">Anywhere in ${esc(label)}</option>${Object.entries(list).map(([k, v]) => `<option value="${k}">${esc(v)}</option>`).join('')}</optgroup>`).join('')}
          <option value="beyond">Somewhere I've never cooked</option></select></label>
        <label>Main ingredient <select id="wProt"><option value="">Anything</option>${Object.entries(C.PROTEINS).map(([k, v]) => `<option value="${k}">${esc(v)}</option>`).join('')}</select></label>
        <label>Cooked with <select id="wKit"><option value="">Anything</option>${Object.entries(C.METHODS).map(([k, v]) => `<option value="${k}">${esc(v)}</option>`).join('')}</select></label>
        <label>How many <select id="wN"><option>3</option><option>4</option><option>5</option></select></label>
        <div class="chips" id="wMoods">${MOODS.map(m => `<button class="chip tog" data-act="mood" data-m="${esc(m)}">${esc(m)}</button>`).join('')}</div>
        <label class="chk"><input type="checkbox" id="wLeft" checked> Use up this plan's leftovers</label>
        <label>Anything else <input id="wExtra" placeholder="e.g. I bought a celeriac; no pork; something for 4"></label>
      </div>
      <div class="wild-prompt">
        <textarea id="wPrompt" rows="14" spellcheck="false"></textarea>
        <div class="btnrow"><button class="primary" data-act="w-copy">Copy prompt</button>
          <a class="btn" id="wClaude" target="_blank" rel="noopener">Ask Claude ↗</a>
          <a class="btn" id="wGPT" target="_blank" rel="noopener">Ask ChatGPT ↗</a></div>
      </div>
    </div>
    <h3>Paste the answer</h3>
    <textarea id="wReply" rows="8" placeholder="Paste the reply here: it should contain DISH: … INGREDIENTS: … END blocks"></textarea>
    <div class="btnrow"><button class="primary" data-act="w-parse">Read dishes</button></div>
    <div id="wOut" class="grid"></div>`;
  ['wType', 'wCuis', 'wN', 'wLeft', 'wExtra', 'wProt', 'wKit'].forEach(id => $('#' + id).addEventListener('input', updatePrompt));
  updatePrompt();
}
function buildPrompt() {
  const m = planMonth();
  const type = $('#wType').value, cu = $('#wCuis').value, n = $('#wN').value;
  const typeTxt = type ? C.CATS[type].toLowerCase().replace(/&/g, 'or') + ' ' : '';
  const cuisList = Object.entries(C.CUISINES).filter(([k]) => k !== 'ww').map(([, v]) => v);
  const ctx = ctxNow();
  let cuTxt = ' from anywhere in the world (home-style regional cooking welcome, not just the famous dishes)';
  if (cu === 'beyond') {
    const cooked = new Set(history.map(h => C.DISH.get(h.id)?.cuisine).filter(Boolean));
    cuTxt = ' from a cuisine I have not cooked' + (cooked.size ? ` (I've recently cooked ${[...cooked].map(k => C.CUISINES[k]).join(', ')})` : '') + ' — surprise me';
  } else if (cu.startsWith('r:')) cuTxt = ` from ${C.REGION_LABEL[cu.slice(2)]} (any country there; regional, home-style dishes welcome)`;
  else if (cu === 'new') {
    const recentC = new Set(history.filter(h => (ctx.lastAgo.get(h.id) ?? 999) < 45).map(h => C.DISH.get(h.id)?.cuisine).filter(Boolean));
    const fresh = Object.keys(C.CUISINES).filter(k => k !== 'ww' && !recentC.has(k)).map(k => C.CUISINES[k]);
    cuTxt = ` from cuisines I haven't cooked lately: ${(fresh.length ? fresh : cuisList).join(', ')}`;
  } else if (cu) cuTxt = ` from ${C.CUISINES[cu]} cuisine (regional, home-style dishes welcome, not just the famous ones)`;
  const lines = [];
  lines.push(`I'm a keen home cook in the UK planning dinners for the week starting ${dayLabel(plan.start).dm} (${MONTH_FULL[m - 1]}). I cook properly, from scratch and authentically (I make my own tofu, sourdough, fresh pasta, ramen, pickles and ice cream). Kit: good Japanese knives, steel pans, sous vide, pressure cooker, pasta machine, stand mixer, meat grinder, sushi roller, ice cream churner.`);
  lines.push('');
  lines.push(`Suggest ${n} ${typeTxt}dinner ideas${cuTxt}.`);
  if (ui.moods.size) lines.push(`Mood: ${[...ui.moods].join(', ')}.`);
  const wp = $('#wProt').value, wk = $('#wKit').value;
  if (wp) lines.push(wp === 'veg' ? 'Vegetable-led, no meat or fish as the main event.' : `Built around ${C.PROTEINS[wp].toLowerCase()}. I buy whole birds and whole fish and joint/fillet them myself.`);
  if (wk) lines.push({ hob: 'Hob only, no oven.', oven: 'Something that uses the oven.', cold: 'Served cold or no-cook.', sv: 'Something that makes good use of my sous vide.', pc: 'Something that suits my pressure cooker.', sc: 'Something for the slow cooker.', mx: 'Something that uses the stand mixer (doughs).', pm: 'Something using my pasta machine.', mg: 'Something using my meat grinder.', sr: 'Something using my sushi roller.' }[wk]);
  if ($('#wLeft').checked) {
    const left = computeNow().left.filter(l => l.ing.section !== 'herbs').map(l => `${leftQtyText(l)} ${l.key}`);
    if (left.length) lines.push(`I'll have these left over, so use some of them: ${left.join(', ')}.`);
  }
  const extra = $('#wExtra').value.trim();
  if (extra) lines.push(extra.endsWith('.') ? extra : extra + '.');
  lines.push(`In season in the UK now: ${C.seasonalProduce(m).slice(0, 14).map(i => i.name).join(', ')}.`);
  const recent = [...new Set([...history.filter(h => (ctx.lastAgo.get(h.id) ?? 999) < 28).map(h => h.id), ...ctx.planIds])].map(id => C.DISH.get(id)?.name).filter(Boolean);
  if (recent.length) lines.push(`Already eaten or planned recently, so avoid these: ${recent.join('; ')}.`);
  lines.push('Include at least one dish I might not know. It is just me, so I usually cook 1–2 portions.');
  lines.push('');
  lines.push('Reply ONLY in this exact format, one block per dish. Quantities are for ONE portion, metric. Mark spices, sauces and oils as "cupboard".');
  lines.push('');
  lines.push(`DISH: <name>
CUISINE: <the country or region>
TYPE: <one or two of: ${Object.values(C.CATS).join(' | ')}>
SEASON: <All year, or any of Spring, Summer, Autumn, Winter>
EFFORT: <Quick | Evening | Project>
WHY: <one line on why it's worth making>
PREP AHEAD: <what to do the day before, or None>
INGREDIENTS:
- chicken thighs: 200 g
- onion: 1
- soy sauce: cupboard
END`);
  return lines.join('\n');
}
function updatePrompt() {
  if (!$('#wPrompt')) return;
  const p = buildPrompt();
  $('#wPrompt').value = p;
  $('#wClaude').href = 'https://claude.ai/new?q=' + enc(p);
  $('#wGPT').href = 'https://chatgpt.com/?q=' + enc(p);
  $('#wMoods').querySelectorAll('[data-m]').forEach(b => b.classList.toggle('on', ui.moods.has(b.dataset.m)));
}
const CUIS_SYN = [
  [/irish|ireland/, 'ie'], [/british|english|scottish|welsh|scotland|wales/, 'gb'], [/portug|brazil/, 'pt'], [/czech|slovak|bohemia|moravia/, 'cz'],
  [/hungar|magyar/, 'hu'], [/polish|poland/, 'pl'], [/ukrain|russia|belarus|baltic|lithuan|latvia|eston/, 'ua'],
  [/serbia|croat|bosnia|sloven|montenegr|macedon|albania|bulgar|romania|balkan/, 'bk'], [/georgia|armenia|azerbaij|caucas/, 'ge'],
  [/german|bavaria|swabia|alsace/, 'de'], [/swiss|switzerland/, 'ch'], [/belgi|dutch|netherland|flemish/, 'be'],
  [/swed|norw|danish|denmark|finn|finland|nordic|scandinav|iceland/, 'nd'],
  [/korea/, 'kr'], [/malays|singapor|penang|nyonya|peranakan/, 'my'], [/indonesia|bali|java|sumatra|padang/, 'id'], [/filipino|philippin/, 'ph'],
  [/burm|myanmar/, 'mm'], [/pakistan|lahor|karachi|peshawar/, 'pk'], [/sri lanka|ceylon/, 'lk'], [/nepal|tibet|bhutan|himalaya/, 'np'],
  [/nigeria|ghana|senegal|ivory|ivoir|west african|sierra leone|liberia|gambia|mali/, 'wa'], [/ethiopia|eritrea|kenya|tanzan|uganda|somal|swahili|east african/, 'et'],
  [/south africa|cape malay|zimbab|mozambi|namib|botswana|zambia/, 'za'], [/mexic|oaxaca|yucat/, 'mx'],
  [/jamaica|trinidad|cuba|caribbean|puerto ric|haiti|domini|barbad/, 'cb'], [/peru/, 'pe'],
  [/argentin|colombia|venezuel|chile|uruguay|bolivia|ecuador|paraguay|south america/, 'sa'], [/american|usa|united states|cajun|creole|southern|texas|new england/, 'us'],
  [/lebanese|syrian|palestin|jordan|israeli|egypt|levant|arab|iraqi|yemen|saudi|gulf|middle/, 'me'], [/persian|iran/, 'ir'],
  [/cameroon|congo|central african|gabon|chad/, 'caf'], [/basque|catalan|spanish|spain|andalu|galicia/, 'es'],
  [/sichuan|cantonese|hunan|chinese|taiwan|china|yunnan|shanghai/, 'cn'], [/austria|viennese|tyrol/, 'at'], [/turk|ottoman|anatolia/, 'tr'], [/moroc|maghreb|tunisia|algeria|libya/, 'ma'],
  [/indian|india|keral|goan|punjab|bengal|tamil|gujarat|rajasthan|hyderabad/, 'in'], [/thai|isaan/, 'th'], [/japan/, 'jp'], [/vietnam/, 'vn'], [/greek|greece|cretan|cypr/, 'gr'],
  [/french|franc|provenc|lyon|breton|burgund|normand/, 'fr'], [/ital|sicil|roman|tuscan|neapol|sardin|venet|puglia|ligur|piedmont/, 'it'],
];
function matchCuisine(v) { const n = C.norm(v); for (const [re, k] of CUIS_SYN) if (re.test(n)) return k; return 'ww'; }
function matchCats(v) {
  const n = C.norm(v), c = [];
  const R = [['soup', /soup|broth/], ['stew', /curry|curries|stew|braise|tagine|khoresh/], ['rice', /rice|risotto|paella|pilaf|pilau|biryani/],
    ['pasta', /pasta|noodle/], ['pizza', /pizza|flatbread|flammkuchen|tarte flamb/], ['dumpling', /dumpling/], ['pie', /pie|bake|gratin/],
    ['roast', /roast/], ['grill', /grill|kebab|steak|bbq|barbecue/], ['wok', /stir|wok/], ['fried', /fried|crisp/], ['salad', /salad|bowl/],
    ['wrap', /wrap|bun|taco|sandwich/], ['eggs', /egg|pancake|omelette/], ['feast', /sharing|feast|mezze|tapas/]];
  for (const [k, re] of R) if (re.test(n)) c.push(k);
  if (!c.length) c.push('main');
  return c.join(' ');
}
function matchSeasons(v) {
  const n = C.norm(v);
  if (/all|year|any/.test(n)) return 'all';
  const s = [];
  if (/spring/.test(n)) s.push('spr'); if (/summer/.test(n)) s.push('sum');
  if (/autumn|fall/.test(n)) s.push('aut'); if (/winter/.test(n)) s.push('win');
  return s.join(' ') || 'all';
}
const UNIT_MAP = { g: 'g', gram: 'g', grams: 'g', gr: 'g', kg: 'kg', kilo: 'kg', kilos: 'kg', ml: 'ml', millilitre: 'ml', millilitres: 'ml', l: 'l', litre: 'l', litres: 'l', liter: 'l',
  tbsp: 'tbsp', tablespoon: 'tbsp', tablespoons: 'tbsp', tsp: 'tsp', teaspoon: 'tsp', teaspoons: 'tsp', clove: 'cloves', cloves: 'cloves',
  tin: 'tin', tins: 'tin', can: 'tin', cans: 'tin', bunch: 'bunch', bunches: 'bunch', pack: 'pack', packs: 'pack', packet: 'pack' };
function ingToDSL(s) {
  s = s.replace(/\(.*?\)/g, '').replace(/\*/g, '').trim();
  let name, q = '';
  const ci = s.indexOf(':');
  if (ci > 0) { name = s.slice(0, ci); q = s.slice(ci + 1); }
  else {
    const m = s.match(/^([\d.\/½¼¾]+)\s*([a-zA-Z]+)?\s+(?:of\s+)?(.+)$/);
    if (m && (UNIT_MAP[(m[2] || '').toLowerCase()] || !m[2])) { q = m[1] + ' ' + (m[2] || ''); name = m[3]; }
    else if (m) { q = m[1]; name = (m[2] + ' ' + m[3]); }
    else name = s;
  }
  name = name.split(',')[0].replace(/[;=@]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
  if (!name) return null;
  q = q.trim().toLowerCase();
  if (!q || /cupboard|taste|pinch|splash|some|drizzle|dash|optional|to serve/.test(q)) return name;
  const m = q.match(/(\d+(?:\.\d+)?(?:\/\d+)?|½|¼|¾)\s*-?\s*(?:\d+(?:\.\d+)?\s*)?([a-z]+)?/);
  if (!m) return name;
  let n = m[1] === '½' ? 0.5 : m[1] === '¼' ? 0.25 : m[1] === '¾' ? 0.75 : m[1].includes('/') ? m[1].split('/').reduce((a, b) => +a / +b) : +m[1];
  const u = UNIT_MAP[m[2] || ''] || '';
  return `${name} ${C.round(n, 3)}${u}`;
}
function parseAI(text) {
  const out = [];
  const parts = String(text).replace(/\r/g, '').split(/^[ \t>#*_\-\d.]*DISH[*_ ]*:/mi).slice(1);
  for (const p of parts) {
    const lines = p.split('\n');
    const name = lines[0].replace(/[*_#]/g, '').trim();
    const o = { name, cuisine: 'ww', cats: 'main', seasons: 'all', effort: 2, kit: '', ings: '', makes: '', note: '', why: '' };
    let inIng = false; const ings = [];
    for (const raw of lines.slice(1)) {
      const l = raw.replace(/\*\*/g, '').trim();
      if (/^END\b/i.test(l)) break;
      const f = l.match(/^[-*•]?\s*(CUISINE|TYPE|SEASONS?|EFFORT|WHY|PREP AHEAD|PREP|INGREDIENTS)[^:]*:\s*(.*)$/i);
      if (f) {
        const k = f[1].toUpperCase(), v = f[2].trim();
        inIng = k === 'INGREDIENTS';
        if (k === 'CUISINE') o.cuisine = matchCuisine(v);
        else if (k === 'TYPE') o.cats = matchCats(v);
        else if (k.startsWith('SEASON')) o.seasons = matchSeasons(v);
        else if (k === 'EFFORT') o.effort = /quick|easy|fast/i.test(v) ? 1 : /project|weekend|long|involved/i.test(v) ? 3 : 2;
        else if (k === 'WHY') o.why = v;
        else if (k.startsWith('PREP')) o.note = /^none\.?$/i.test(v) ? '' : v;
        continue;
      }
      if (inIng) { const m = l.match(/^(?:[-*•]|\d+[.)])\s*(.+)$/); if (m) { const t = ingToDSL(m[1]); if (t) ings.push(t); } }
    }
    o.ings = ings.join(', ');
    if (name && ings.length) out.push(o);
  }
  return out;
}
function renderParsed() {
  $('#wOut').innerHTML = ui.parsed.map((o, i) => {
    const d = C.buildDish(o);
    const buy = d.items.filter(it => !C.ING.get(it.key).pantry).map(it => it.key);
    return `<article class="card parsed">
      <div class="c-top">${cuisChip(d.cuisine)}${effortDots(d.effort)}</div>
      <h3>${esc(d.name)}</h3>
      ${o.why ? `<p class="why">${esc(o.why)}</p>` : ''}
      <div class="c-meta">${d.cats.map(c => esc(C.CATS[c])).join(' · ')} · ${d.items.length} ingredients</div>
      <p class="small muted">${esc(buy.join(', '))}</p>
      ${o.saved ? '<p class="good small">Saved to My dishes ✓</p>' : `<div class="btnrow"><button data-act="w-save" data-i="${i}">Save</button><button class="primary" data-act="w-save-add" data-i="${i}">Save & add to plan</button></div>`}
    </article>`;
  }).join('') || '<p class="muted">No dishes found. Check the reply uses DISH:, INGREDIENTS: and END.</p>';
}
function saveCustom(o) {
  const c = Object.assign({}, o, { id: 'c-' + C.slug(o.name) + '-' + Math.random().toString(36).slice(2, 6), custom: true });
  delete c.saved;
  custom.push(c); C.addDish(c); save();
  return c.id;
}

// ---------------------------------------------------------------- settings
const TEMPLATE = `DISH: My tonkotsu (house version)
CUISINE: Japanese
TYPE: Pasta or noodles, Soup
SEASON: Winter, Autumn
EFFORT: Project
PREP AHEAD: Broth the day before
INGREDIENTS:
- pork trotters: 1
- pork belly: 150 g
- fresh ramen noodles: 130 g
- eggs: 1
- soy sauce: cupboard
END`;
function renderSettings() {
  const ctx = ctxNow();
  const recent = [...history].reverse().slice(0, 40);
  $('#view-settings').innerHTML = `
    <div class="page-head"><div><h2>Settings</h2><p class="muted">Everything is saved in this browser. Use Backup to move it between your laptop and phone.</p></div></div>
    <div class="set-grid">
      <section class="sec"><h3>I make these myself</h3>
        <p class="muted small">The list buys the raw ingredients instead, e.g. flour and eggs rather than fresh pasta.</p>
        ${C.HOMEMADE.map(h => `<label class="chk"><input type="checkbox" data-hm="${h.id}" ${settings.homemade[h.id] ? 'checked' : ''}> ${esc(h.label)}</label>`).join('')}
        <h3>Whole birds &amp; fish</h3>
        <p class="muted small">Recipes that need legs, thighs, breasts or white fish fillets get the whole bird or fish instead. Spare cuts and the bones show up as leftovers, and the carcass or frame feeds your home-made stock. The To do tab says when to joint, fillet and make stock.</p>
        ${C.WHOLES.map(w => `<label class="chk"><input type="checkbox" data-wh="${w.id}" ${settings.wholes[w.id] ? 'checked' : ''}> ${esc(w.label)}</label>`).join('')}
        <h3>Default</h3>
        <span class="st"><span class="lbl">people eating</span><button data-act="def-people" data-d="-1">−</button><b>${settings.people}</b><button data-act="def-people" data-d="1">+</button></span>
      </section>
      <section class="sec"><h3>My dishes <span class="muted">(${custom.length})</span></h3>
        <ul class="plain">${custom.map(c => `<li><button class="link" data-act="open" data-id="${c.id}">${esc(c.name)}</button> <span class="muted">${esc(C.CUISINES[C.DISH.get(c.id)?.cuisine] || '')}</span> <button class="x" data-act="del-custom" data-id="${c.id}">✕</button></li>`).join('') || '<li class="muted">None yet. Add your own below, or use the Wildcard tab.</li>'}</ul>
        <h3>Add your own dish</h3>
        <p class="muted small">Same format as the Wildcard. Quantities are for one portion. Paste several blocks to add several dishes.</p>
        <textarea id="customIn" rows="12" spellcheck="false">${esc(TEMPLATE)}</textarea>
        <div class="btnrow"><button class="primary" data-act="add-custom">Add dish</button></div>
      </section>
      <section class="sec"><h3>Recently eaten</h3>
        <p class="muted small">Filled in automatically from your plan as the days pass. Used to keep suggestions varied.</p>
        <ul class="plain hist">${recent.map(h => { const L = dayLabel(h.d); return `<li><span class="muted">${L.dow} ${L.dm}</span> ${esc(C.DISH.get(h.id)?.name || h.id)} <button class="x" data-act="del-hist" data-d="${h.d}" data-id="${esc(h.id)}">✕</button></li>`; }).join('') || '<li class="muted">Nothing yet.</li>'}</ul>
        ${history.length ? '<button class="ghost" data-act="clear-hist">Clear history</button>' : ''}
        <h3>Backup</h3>
        <div class="btnrow"><button data-act="backup">Export everything (.json)</button><button data-act="open-file">Import…</button></div>
        <p class="muted small">${C.DISHES.length} dishes · ${C.ING.size} ingredients · ${Object.keys(pantry).length} cupboard overrides · ${ctx.lastAgo.size} dishes in history</p>
      </section>
    </div>`;
}

// ---------------------------------------------------------------- dish dialog
function openDish(id) {
  const d = C.DISH.get(id);
  if (!d) return;
  ui.dlgId = id;
  if (ui.dlgPor == null || ui.dlgLast !== id) ui.dlgPor = settings.people;
  ui.dlgLast = id;
  renderDialog();
  const dlg = $('#dlg');
  if (!dlg.open) dlg.showModal();
}
function renderDialog() {
  const d = C.DISH.get(ui.dlgId);
  const por = ui.dlgPor;
  const ctx = ctxNow();
  const buy = [], cup = [];
  for (const it of d.items) {
    const ing = C.ING.get(it.key);
    let q = it.qty == null ? null : (it.fixed ? it.qty : it.qty * por);
    if (q != null && it.min) { q = Math.max(q, it.min); if (ing.unit === 'pc') q = Math.ceil(q); }
    const nm = C.displayName(it.key, it.as ? [it.as] : []);
    const qt = q == null ? '' : ing.unit === 'pc' ? '× ' + C.round(q, 2) : C.fmtQty(q, ing.unit);
    if (ing.pantry && pantryState(it.key) === 'have') cup.push(nm);
    else buy.push(`<li><span>${esc(nm)}</span><span class="q">${esc(qt)}</span></li>`);
  }
  const makes = d.makes.map(m => { const q = m.base - m.per * por; return q > 0 ? `${fmtAny(m.key, q)} ${m.key}` : null; }).filter(Boolean);
  const ti = targetIndex();
  const opts = plan.days.map((day, i) => {
    const L = dayLabel(dateOf(i));
    const cur = day.t === 'cook' && day.id ? C.DISH.get(day.id)?.name : day.t === 'left' ? 'leftovers' : day.t === 'out' ? 'off' : 'free';
    return `<option value="${i}" ${i === ti ? 'selected' : ''}>${L.dow} ${L.dm} · ${esc(cur)}</option>`;
  }).join('') + `<option value="-1" ${ti < 0 ? 'selected' : ''}>+ a new day</option>`;
  const la = lastAgoText(d.id, ctx);
  const q = enc(d.name + ' recipe');
  $('#dlg').innerHTML = `<div class="dlg">
    <header><div>${cuisChip(d.cuisine)} <span class="muted">${esc(C.REGION_LABEL[d.region] || '')} · ${d.cats.map(c => esc(C.CATS[c])).join(' · ')}</span><h2>${esc(d.name)}</h2></div>
      <button class="x big" data-act="close-dlg" aria-label="Close">✕</button></header>
    ${d.why ? `<p class="why">${esc(d.why)}</p>` : ''}
    ${d.note ? `<p class="note"><b>Prep ahead:</b> ${esc(d.note)}</p>` : ''}
    <div class="facts">
      <span><b>Season</b> ${d.seasonList.map(s => C.SEASON_LABEL[s]).join(', ')}</span>
      <span><b>Effort</b> ${C.EFFORT[d.effort]}</span>
      <span><b>Cooked with</b> ${[...d.methods].map(k => C.METHODS[k]).join(', ')}</span>
      <span><b>Main</b> ${[...d.proteins].map(k => C.PROTEINS[k]).join(', ')}</span>
      <span><b>Last had</b> ${la ? la.replace('had ', '') : 'never'}</span>
    </div>
    <div class="por"><span class="st"><span class="lbl">portions</span><button data-act="dlg-por" data-d="-1">−</button><b>${por}</b><button data-act="dlg-por" data-d="1">+</button></span></div>
    <div class="dl-cols">
      <div><h4>To buy</h4><ul class="ing">${buy.join('')}</ul></div>
      <div>${cup.length ? `<h4>From the cupboard</h4><p class="small">${esc(cup.join(', '))}</p>` : ''}
        ${makes.length ? `<h4>Leaves you with</h4><p class="small">${esc(makes.join(', '))}</p>` : ''}
        <h4>Find a recipe</h4><p class="links"><a href="https://www.google.com/search?q=${q}" target="_blank" rel="noopener">Google ↗</a> <a href="https://www.youtube.com/results?search_query=${q}" target="_blank" rel="noopener">YouTube ↗</a></p>
      </div>
    </div>
    <footer>
      <select id="dlgDay">${opts}</select>
      <button class="primary" data-act="dlg-add">Add to plan</button>
      ${d.custom ? `<button class="ghost" data-act="del-custom" data-id="${d.id}">Delete dish</button>` : ''}
    </footer>
  </div>`;
}

// ---------------------------------------------------------------- files
function savePlanFile() {
  const used = new Set(plan.days.map(d => d.id).filter(Boolean));
  download(`mise-plan-${plan.start}.json`, JSON.stringify({ app: 'mise', kind: 'plan', v: 1, plan, custom: custom.filter(c => used.has(c.id)) }, null, 1), 'application/json');
}
function backup() {
  download(`mise-backup-${todayISO()}.json`, JSON.stringify({ app: 'mise', kind: 'backup', v: 1, plan, history, pantry, custom, settings }, null, 1), 'application/json');
}
function importFile(file) {
  const r = new FileReader();
  r.onload = () => {
    try {
      const o = JSON.parse(r.result);
      if (o.app !== 'mise') throw new Error('not a mise file');
      const mergeCustom = list => { for (const c of list || []) if (!C.DISH.has(c.id)) { custom.push(c); C.addDish(c); } };
      if (o.kind === 'plan') { mergeCustom(o.custom); plan = o.plan; toast('Plan opened'); }
      else if (o.kind === 'backup') {
        if (!confirm('Replace everything in this browser with the backup?')) return;
        for (const c of custom) C.removeDish(c.id);
        custom = []; mergeCustom(o.custom);
        plan = o.plan || plan; history = o.history || []; pantry = o.pantry || {};
        settings = migrateSettings(o.settings);
        toast('Backup restored');
      }
      plan.extras = plan.extras || []; plan.ticks = plan.ticks || {}; plan.prepTicks = plan.prepTicks || {};
      ui.target = null; save(); renderAll();
    } catch (e) { alert('Could not read that file: ' + e.message); }
  };
  r.readAsText(file);
}

// ---------------------------------------------------------------- rendering
function setTab(t) {
  ui.tab = t;
  document.querySelectorAll('[data-tab]').forEach(b => { if (b.closest('.tabs')) b.classList.toggle('on', b.dataset.tab === t); });
  document.querySelectorAll('.view').forEach(v => v.classList.toggle('on', v.id === 'view-' + t));
  if (t === 'list') renderList();
  if (t === 'todo') renderTodo();
  if (t === 'cupboard') renderCupboard();
  if (t === 'wild') { if (!$('#wPrompt')) buildWild(); else updatePrompt(); }
  if (t === 'settings') renderSettings();
  if (t === 'plan') { renderPlanSide(); renderResults(); }
  window.scrollTo({ top: 0 });
}
function setPane(p) {
  ui.pane = p;
  $('.planner').dataset.pane = p;
  document.querySelectorAll('[data-pane]').forEach(b => { if (b.tagName === 'BUTTON') b.classList.toggle('on', b.dataset.pane === p); });
}
function renderAll() {
  renderChips(); renderResults(); renderPlanSide();
  if (ui.tab !== 'plan') setTab(ui.tab);
}

// ---------------------------------------------------------------- events
document.addEventListener('click', e => {
  if (e.target.closest('a.shop')) return;
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const a = el.dataset.act;
  const i = el.dataset.i != null ? +el.dataset.i : null;
  const day = i != null ? plan.days[i] : null;
  if (el.tagName === 'A') return;
  switch (a) {
    case 'tab': setTab(el.dataset.tab); break;
    case 'pane': setPane(el.dataset.pane); break;
    case 'cat': ui.cat = el.dataset.k; ui.limit = 60; renderChips(); renderResults(); break;
    case 'cuis': { const k = el.dataset.k; ui.cuis.has(k) ? ui.cuis.delete(k) : ui.cuis.add(k); ui.limit = 60; renderChips(); renderResults(); break; }
    case 'cuis-clear': ui.cuis.clear(); renderChips(); renderResults(); break;
    case 'region': ui.region = ui.region === el.dataset.k ? '' : el.dataset.k; ui.cuis.clear(); ui.limit = 60; renderChips(); renderResults(); break;
    case 'nudge-close': ui.nudge = null; renderNudge(); break;
    case 'fill-left': fillPlan(); break;
    case 'tog': ui[el.dataset.k] = !ui[el.dataset.k]; renderChips(); renderResults(); break;
    case 'q': ui.q = el.dataset.q; $('#q').value = ui.q; renderResults(); if (isNarrow()) setPane('browse'); break;
    case 'more': ui.limit += 60; renderResults(); break;
    case 'shuffle': ui.sort = 'random'; ui.seed = Math.random(); $('#sort').value = 'random'; renderResults(); break;
    case 'open': e.preventDefault(); openDish(el.dataset.id); break;
    case 'add': e.stopPropagation(); addToPlan(el.dataset.id); if (ui.tab === 'list') renderList(); break;
    case 'target':
      ui.target = i; ui.pinned = true; renderPlanSide(); renderResults();
      if (isNarrow() && (day.t === '' || (day.t === 'cook' && !day.id))) setPane('browse');
      break;
    case 'type': e.stopPropagation();
      if (day.t === el.dataset.t) plan.days[i] = { t: '' };
      else if (el.dataset.t === 'cook') plan.days[i] = { t: 'cook', id: day.id || null, people: day.people || settings.people, extra: day.extra || 0 };
      else plan.days[i] = { t: el.dataset.t };
      save(); renderPlanSide(); renderResults(); break;
    case 'people': case 'extra': e.stopPropagation(); {
      const k = a, dd = +el.dataset.d;
      day[k] = Math.max(k === 'people' ? 1 : 0, Math.min(12, (day[k] || (k === 'people' ? 1 : 0)) + dd));
      if (k === 'extra' && dd > 0) autoLeftovers(i);
      save(); renderPlanSide(); break; }
    case 'dice': e.stopPropagation(); {
      const pick = pickFor(i, day.id);
      if (pick) { plan.days[i] = { t: 'cook', id: pick.id, people: day.t === 'cook' ? day.people : settings.people, extra: day.t === 'cook' ? day.extra || 0 : 0 }; save(); renderPlanSide(); renderResults(); }
      break; }
    case 'clear-day': e.stopPropagation(); plan.days[i] = { t: '' }; ui.target = i; save(); renderPlanSide(); renderResults(); break;
    case 'days': {
      const dd = +el.dataset.d;
      if (dd > 0 && plan.days.length < 21) plan.days.push({ t: '' });
      if (dd < 0 && plan.days.length > 1) plan.days.pop();
      ui.target = null; save(); renderPlanSide(); renderResults(); break; }
    case 'rhythm': setRhythm(el.dataset.r); break;
    case 'fill': fillPlan(); break;
    case 'new-week': if (confirm('Start a new, empty week after this one?')) newWeek(); break;
    case 'clear-plan': if (confirm('Clear every day in this plan?')) { plan = blankPlan(plan.start, plan.days.length); ui.target = 0; save(); renderAll(); } break;
    case 'save-plan': savePlanFile(); break;
    case 'open-file': $('#fileIn').click(); break;
    case 'backup': backup(); break;
    case 'tick': plan.ticks[el.dataset.key] = !plan.ticks[el.dataset.key]; save(); el.classList.toggle('done'); updateListBadge(); break;
    case 'tick-extra': plan.extras[i].done = !plan.extras[i].done; save(); el.classList.toggle('done'); updateListBadge(); break;
    case 'del-extra': e.stopPropagation(); plan.extras.splice(i, 1); save(); renderList(); break;
    case 'copy': copyText(listText()); break;
    case 'prep-tick': e.stopPropagation(); plan.prepTicks[el.dataset.id] = !plan.prepTicks[el.dataset.id]; save(); el.classList.toggle('done'); updateTodoBadge(); break;
    case 'todo-copy': copyText(todoText()); break;
    case 'todo-whatsapp': window.open('https://wa.me/?text=' + enc(todoText()), '_blank', 'noopener'); break;
    case 'todo-txt': download(`prep-${plan.start}.txt`, todoText()); break;
    case 'whatsapp': window.open('https://wa.me/?text=' + enc(listText()), '_blank', 'noopener'); break;
    case 'share': navigator.share({ title: 'Shopping list', text: listText() }).catch(() => {}); break;
    case 'txt': download(`shopping-${plan.start}.txt`, listText()); break;
    case 'pantry': {
      const key = el.dataset.key, s = el.dataset.s, ing = C.ING.get(key);
      if (ing && ing.pantry === s) delete pantry[key]; else pantry[key] = s;
      save();
      if (ui.tab === 'list') { renderList(); toast(`${key} added to the list`); } else renderCupboard();
      break; }
    case 'cup-reset': if (confirm('Reset every cupboard item to its default?')) { pantry = {}; save(); renderCupboard(); } break;
    case 'mood': { const m = el.dataset.m; ui.moods.has(m) ? ui.moods.delete(m) : ui.moods.add(m); updatePrompt(); break; }
    case 'w-copy': copyText($('#wPrompt').value); break;
    case 'w-parse': ui.parsed = parseAI($('#wReply').value); renderParsed(); break;
    case 'w-save': case 'w-save-add': {
      const o = ui.parsed[i]; const id = saveCustom(o); o.saved = true;
      if (a === 'w-save-add') addToPlan(id); else toast('Saved to My dishes');
      renderParsed(); renderChips(); break; }
    case 'add-custom': {
      const list = parseAI($('#customIn').value);
      if (!list.length) { alert('Could not read a dish. Use the DISH: / INGREDIENTS: / END format.'); break; }
      list.forEach(saveCustom); toast(`Added ${list.length} ${C.plural('dish', list.length)}`); renderSettings(); renderChips(); renderResults(); break; }
    case 'del-custom':
      if (!confirm('Delete this dish from My dishes?')) break;
      custom = custom.filter(c => c.id !== el.dataset.id); C.removeDish(el.dataset.id);
      plan.days.forEach((d, k) => { if (d.id === el.dataset.id) plan.days[k] = { t: '' }; });
      save(); if ($('#dlg').open) $('#dlg').close(); renderAll(); if (ui.tab === 'settings') renderSettings(); break;
    case 'del-hist': history = history.filter(h => !(h.d === el.dataset.d && h.id === el.dataset.id)); store.set(K.hist, history); renderSettings(); break;
    case 'clear-hist': if (confirm('Clear your eating history?')) { history = []; store.set(K.hist, history); renderSettings(); } break;
    case 'def-people': settings.people = Math.max(1, Math.min(12, settings.people + +el.dataset.d)); save(); renderSettings(); break;
    case 'close-dlg': $('#dlg').close(); break;
    case 'dlg-por': ui.dlgPor = Math.max(1, Math.min(12, ui.dlgPor + +el.dataset.d)); renderDialog(); break;
    case 'dlg-add': {
      const di = +$('#dlgDay').value;
      const people = Math.min(ui.dlgPor, settings.people), extra = Math.max(0, ui.dlgPor - people);
      addToPlan(ui.dlgId, di < 0 ? plan.days.push({ t: '' }) - 1 : di, { people, extra });
      $('#dlg').close(); if (ui.tab === 'list') renderList(); break; }
  }
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.id === 'startDate' && t.value) { plan.start = t.value; save(); renderChips(); renderPlanSide(); renderResults(); }
  else if (t.id === 'storeSel') { settings.store = t.value; save(); renderList(); }
  else if (t.id === 'fProt' || t.id === 'fKit') { ui[t.id === 'fProt' ? 'prot' : 'kit'] = t.value; ui.limit = 60; renderChips(); renderResults(); }
  else if (t.id === 'sort') { ui.sort = t.value; if (t.value === 'random') ui.seed = Math.random(); renderResults(); }
  else if (t.dataset.hm) { settings.homemade[t.dataset.hm] = t.checked; save(); updateListBadge(); updateTodoBadge(); }
  else if (t.dataset.wh) { settings.wholes[t.dataset.wh] = t.checked; save(); updateListBadge(); updateTodoBadge(); }
  else if (t.id === 'fileIn' && t.files[0]) { importFile(t.files[0]); t.value = ''; }
});
document.addEventListener('submit', e => {
  if (e.target.dataset.form === 'extra') {
    e.preventDefault();
    const v = $('#extraIn').value.trim();
    if (v) { plan.extras.push({ text: v }); save(); renderList(); $('#extraIn').focus(); }
  }
});
document.addEventListener('input', e => {
  if (e.target.id === 'q') { ui.q = e.target.value; ui.limit = 60; renderResults(); }
  if (e.target.id === 'cupQ') renderCupboard();
});
document.addEventListener('keydown', e => {
  if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); setTab('plan'); setPane('browse'); $('#q').focus(); }
});
$('#dlg').addEventListener('click', e => { if (e.target === $('#dlg')) $('#dlg').close(); });

// ---------------------------------------------------------------- boot
plan.extras = plan.extras || []; plan.ticks = plan.ticks || {}; plan.prepTicks = plan.prepTicks || {};
save();
setPane(isNarrow() && plan.days.some(d => d.t) ? 'week' : 'browse');
renderAll();
})();
