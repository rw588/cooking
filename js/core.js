/* Core: ingredient catalogue, dish parsing, shopping-list maths, scoring. No DOM. */
(function (G) {
'use strict';

const CUISINES = {
  gb: 'British', fr: 'French', it: 'Italian', es: 'Spanish', at: 'Austrian', gr: 'Greek',
  tr: 'Turkish', ma: 'Moroccan', me: 'Middle Eastern', ir: 'Iranian', cn: 'Chinese',
  in: 'Indian', th: 'Thai', jp: 'Japanese', vn: 'Vietnamese', caf: 'Central African', ww: 'Wider world'
};
const CUISINE_HUE = { gb: 215, fr: 250, it: 140, es: 20, at: 0, gr: 200, tr: 350, ma: 30, me: 45, ir: 170, cn: 5, in: 35, th: 100, jp: 330, vn: 160, caf: 60, ww: 280 };
const CATS = { soup: 'Soups', curry: 'Curries, stews & rice', pasta: 'Pasta & noodles', main: 'Mains', sharing: 'Dumplings & sharing' };
const CAT_ALIAS = { noodle: 'pasta', noodles: 'pasta', dumpling: 'sharing', dumplings: 'sharing', stew: 'curry', rice: 'curry', mains: 'main' };
const SECTIONS = [
  ['veg', 'Fruit & veg'], ['herbs', 'Fresh herbs'], ['meat', 'Meat'], ['fish', 'Fish & seafood'],
  ['dairy', 'Dairy & eggs'], ['chilled', 'Chilled & deli'], ['bakery', 'Bakery'], ['frozen', 'Frozen'],
  ['world', 'World foods'], ['tins', 'Tins & jars'], ['dry', 'Rice, pasta, pulses & nuts'], ['baking', 'Baking'],
  ['spice', 'Spices'], ['sauce', 'Oils, vinegars & sauces'], ['alcohol', 'Wine & cooking alcohol'], ['other', 'Other']
];
const SECTION_LABEL = Object.fromEntries(SECTIONS);
const PERISHABLE = new Set(['veg', 'meat', 'fish', 'dairy', 'chilled', 'bakery']);
const KIT = { sv: 'Sous vide', pc: 'Pressure cooker', pm: 'Pasta machine', mg: 'Meat grinder', mx: 'Stand mixer', sr: 'Sushi roller' };
const SEASONS = { spr: [3, 4, 5], sum: [6, 7, 8], aut: [9, 10, 11], win: [12, 1, 2] };
const SEASON_LABEL = { spr: 'spring', sum: 'summer', aut: 'autumn', win: 'winter', all: 'all year' };
const EFFORT = { 1: 'Quick', 2: 'An evening', 3: 'Project' };

/* Things you can make yourself instead of buying. per = amount one batch of `uses` makes. */
const HOMEMADE = [
  { id: 'pasta', label: 'Fresh egg pasta', def: true, items: [['fresh egg pasta', 125, '00 flour 100, eggs 1']] },
  { id: 'ramen', label: 'Ramen noodles', def: true, items: [['fresh ramen noodles', 130, 'strong white flour 100, bicarbonate of soda']] },
  { id: 'udon', label: 'Udon noodles', def: false, items: [['udon noodles', 200, 'plain flour 120']] },
  { id: 'tofu', label: 'Tofu (from dried soybeans)', def: true, items: [['tofu', 400, 'dried soybeans 170, nigari'], ['silken tofu', 300, 'dried soybeans 110, nigari']] },
  { id: 'stock', label: 'Chicken stock (from carcasses)', def: true, items: [['chicken stock', 1500, 'chicken carcass 1, onion 1, carrot 1, celery 1, bay leaves']] },
  { id: 'bread', label: 'Bread: sourdough, pitta, naan, baguette', def: true, items: [['sourdough bread', 800, 'strong white flour 500'], ['pitta', 6, 'plain flour 400, dried yeast'], ['naan', 2, 'plain flour 160, greek yogurt 60, dried yeast'], ['baguette', 1, 'strong white flour 150, dried yeast']] },
  { id: 'hummus', label: 'Hummus', def: true, items: [['hummus', 400, 'dried chickpeas 150, tahini, lemon 1, garlic 1']] },
  { id: 'wrappers', label: 'Dumpling wrappers', def: false, items: [['dumpling wrappers', 30, 'plain flour 200']] },
  { id: 'mince', label: 'Grind my own mince', def: false, items: [['beef mince', 100, 'beef chuck 105'], ['pork mince', 100, 'pork shoulder 105'], ['lamb mince', 100, 'lamb shoulder 110']] },
];

/* Whole-bird butchery: legs/thighs/breasts are bought as whole birds, leaving a carcass. */
const WHOLES = [
  { id: 'chicken', label: 'Buy whole chickens and joint them', def: true, whole: 'whole chicken',
    leg: [['chicken legs', 1], ['chicken thighs', 180]], breast: [['chicken breast', 170]],
    yields: [['chicken carcass', 1]], spareLeg: ['chicken legs', 1], spareBreast: ['chicken breast', 170] },
  { id: 'duck', label: 'Buy whole ducks and joint them', def: false, whole: 'whole duck',
    leg: [['duck legs', 1]], breast: [['duck breast', 1]],
    yields: [['duck carcass', 1], ['duck fat', 150]], spareLeg: ['duck legs', 1], spareBreast: ['duck breast', 1] },
];

const SIMILAR = {
  'chicken legs': ['chicken thighs'], 'chicken thighs': ['chicken legs'], 'cooked chicken': ['chicken thighs', 'chicken legs'],
  'cooked lamb': ['lamb mince', 'diced lamb'], 'cooked duck': ['duck legs'], 'duck legs': ['cooked duck'],
};

// ---------------------------------------------------------------- utils
function norm(s) {
  return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9'() -]/g, ' ').replace(/\s+/g, ' ').trim();
}
function slug(s) { return norm(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
function uniq(a) { return [...new Set(a)]; }
function round(n, d = 1) { const f = 10 ** d; return Math.round(n * f) / f; }

// ---------------------------------------------------------------- ingredients
const ING = new Map();
const LOOKUP = new Map();

function register(ing, aliases) {
  ING.set(ing.name, ing);
  LOOKUP.set(norm(ing.name), ing.name);
  for (const a of aliases || []) { const n = norm(a); if (n && !LOOKUP.has(n)) LOOKUP.set(n, ing.name); }
}
function parseMonths(s) {
  const set = new Set();
  for (const r of s.split(',')) {
    const [a, b] = r.split('-').map(Number);
    if (!b) { set.add(a); continue; }
    let m = a;
    for (let k = 0; k < 12; k++) { set.add(m); if (m === b) break; m = m % 12 + 1; }
  }
  return set;
}
function loadIngredients(txt) {
  for (let line of txt.split('\n')) {
    line = line.trim();
    if (!line || line.startsWith('#')) continue;
    const [name, section, unit, pack, flags = ''] = line.split('|').map(s => s.trim());
    const ing = { name, section, unit: unit || 'g', pantry: null, keeps: false, by: false, months: null, w: null, pack: null, packLabel: '' };
    const pm = (pack || '').match(/^([\d.]+)\s*(.*)$/);
    if (pm) { ing.pack = +pm[1]; ing.packLabel = pm[2] || 'pack'; }
    let aliases = [];
    for (const t of flags.split(';').map(s => s.trim()).filter(Boolean)) {
      if (t === 'P') ing.pantry = 'have';
      else if (t === 'T') ing.pantry = 'buy';
      else if (t === 'K') ing.keeps = true;
      else if (t === 'B') ing.by = true;
      else if (t.startsWith('m:')) ing.months = parseMonths(t.slice(2));
      else if (t.startsWith('w:')) ing.w = +t.slice(2);
      else if (t.startsWith('a:')) aliases = t.slice(2).split(',').map(s => s.trim());
      else if (t.startsWith('b:')) { const [per, list] = t.slice(2).split('='); ing.fallbackRaw = { per: +per, list }; }
    }
    register(ing, aliases);
  }
  for (const ing of ING.values()) if (ing.fallbackRaw) {
    ing.fallback = { per: ing.fallbackRaw.per, uses: parseItems(ing.fallbackRaw.list), text: ing.fallbackRaw.list };
  }
}
function lookup(name) {
  const n = norm(name);
  if (!n) return null;
  if (LOOKUP.has(n)) return LOOKUP.get(n);
  for (const v of [n.replace(/es$/, ''), n.replace(/s$/, ''), n + 's', n + 'es', n.replace(/ies$/, 'y')]) if (LOOKUP.has(v)) return LOOKUP.get(v);
  return null;
}
function guessSection(name) {
  const n = norm(name);
  const R = [
    [/chicken|beef|pork|lamb|duck|veal|sausage|mince|goat|venison|bacon|ham\b|steak|turkey|rabbit/, 'meat'],
    [/fish|salmon|cod|prawn|shrimp|squid|crab|clam|mussel|tuna|mackerel|scallop|anchov|oyster|lobster|bream|bass/, 'fish'],
    [/cheese|milk|cream|yog|butter|egg/, 'dairy'],
    [/basil|mint|coriander|parsley|dill|chive|tarragon|chervil|sorrel|shiso|herb/, 'herbs'],
    [/sauce|oil|vinegar|ketchup/, 'sauce'],
    [/flour|sugar|yeast/, 'baking'],
    [/rice|noodle|pasta|lentil|dried|nut|seed/, 'dry'],
    [/powder|ground|spice/, 'spice'],
    [/tin|can|paste|jar/, 'tins'],
    [/wine|sake|beer|brandy|cognac|rum/, 'alcohol'],
  ];
  for (const [re, s] of R) if (re.test(n)) return s;
  return 'veg';
}
function ensureIng(name, unit) {
  const k = lookup(name);
  if (k) return ING.get(k);
  const clean = norm(name);
  const ing = { name: clean, section: guessSection(clean), unit: unit || 'pc', adhoc: true, months: null, pantry: null, keeps: false, pack: null, packLabel: '' };
  register(ing, []);
  return ing;
}

/* Convert a quantity in unit u into the ingredient's catalogue unit. Returns null for "some". */
function toUnit(ing, qty, u) {
  if (qty == null) return null;
  if (!u) return qty;
  u = u.toLowerCase().replace(/\.$/, '');
  const U = ing.unit;
  const pieceW = ing.w || (U === 'clove' ? 5 : 150);
  if (u === 'g' || u === 'gram' || u === 'grams') return (U === 'pc' || U === 'clove') ? qty / pieceW : qty;
  if (u === 'kg') return toUnit(ing, qty * 1000, 'g');
  if (u === 'ml') return (U === 'pc' || U === 'clove') ? qty / pieceW : qty;
  if (u === 'l' || u.startsWith('litre') || u.startsWith('liter')) return toUnit(ing, qty * 1000, 'ml');
  if (u.startsWith('tbsp') || u.startsWith('tablespoon')) return (ing.pantry || U === 'pc' || U === 'clove') ? null : qty * 15;
  if (u.startsWith('tsp') || u.startsWith('teaspoon')) return (ing.pantry || U === 'pc' || U === 'clove') ? null : qty * 5;
  if (/^(tin|can|jar|pack|packet|bag|pot|carton|block|ball|tub)s?$/.test(u)) return ing.pack ? qty * ing.pack : qty;
  if (u.startsWith('bunch')) return U === 'g' ? qty * (ing.pack || 30) : U === 'pc' && ing.pack ? qty * ing.pack : qty;
  if (u.startsWith('clove')) return U === 'clove' ? qty : qty * 5;
  if (u === 'pinch' || u === 'dash' || u === 'splash' || u === 'handful') return U === 'g' && u === 'handful' && ing.section === 'herbs' ? qty * 10 : null;
  // pieces: pc, x, whole, piece, stick, stalk, head, sheet, fillet, large, small...
  if (U === 'g' || U === 'ml') return qty * (ing.w || 100);
  return qty;
}

/* "chicken thighs 200, soy sauce, whole chicken =1, lamb shoulder 450@1800, tofu 300g" */
const ITEM_RE = /^(.*?)\s+(=)?(\d+(?:\.\d+)?|\d+\/\d+)\s*(g|kg|ml|l|pc|x|tbsp|tsp|cloves?|tins?|cans?|bunch(?:es)?|packs?)?(?:@(\d+(?:\.\d+)?))?$/i;
function parseItems(str) {
  const out = [];
  for (let s of String(str || '').split(',')) {
    s = s.trim();
    if (!s) continue;
    const m = s.match(ITEM_RE);
    let raw = s, qty = null, fixed = false, min = null, unit = '';
    if (m) {
      raw = m[1]; fixed = !!m[2];
      qty = m[3].includes('/') ? m[3].split('/').reduce((a, b) => +a / +b) : +m[3];
      unit = m[4] || ''; min = m[5] ? +m[5] : null;
    }
    const ing = ensureIng(raw, unit === 'g' || unit === 'kg' ? 'g' : unit === 'ml' || unit === 'l' ? 'ml' : 'pc');
    qty = toUnit(ing, qty, unit);
    out.push({ key: ing.name, as: norm(raw) !== norm(ing.name) ? raw.trim() : null, qty, fixed, min });
  }
  return out;
}
function parseMakes(str) {
  const out = [];
  for (let s of String(str || '').split(',')) {
    s = s.trim();
    if (!s) continue;
    const m = s.match(/^(.*?)\s+(\d+(?:\.\d+)?)(?:-(\d+(?:\.\d+)?)p)?$/);
    if (!m) continue;
    out.push({ key: ensureIng(m[1]).name, base: +m[2], per: m[3] ? +m[3] : 0 });
  }
  return out;
}

// ---------------------------------------------------------------- dishes
const DISH = new Map();
let DISHES = [];
let HM = []; // HOMEMADE with parsed uses

function addUses(key, set, depth) {
  set.add(key);
  if (depth > 3) return;
  for (const h of HM) for (const it of h.items) if (it.key === key) for (const u of it.uses) addUses(u.key, set, depth + 1);
}
function buildDish(o) {
  const d = Object.assign({}, o);
  d.id = o.id || slug(o.name);
  d.cuisine = CUISINES[o.cuisine] ? o.cuisine : 'ww';
  d.cats = uniq(String(o.cats || 'main').split(/\s+/).map(c => CAT_ALIAS[c] || c).filter(c => CATS[c]));
  if (!d.cats.length) d.cats = ['main'];
  d.seasonList = String(o.seasons || 'all').split(/\s+/).filter(s => SEASONS[s] || s === 'all');
  if (!d.seasonList.length) d.seasonList = ['all'];
  d.allYear = d.seasonList.includes('all');
  d.months = new Set(d.allYear ? [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] : d.seasonList.flatMap(s => SEASONS[s]));
  d.kitList = String(o.kit || '').split(/\s+/).filter(k => KIT[k]);
  d.effort = Math.min(3, Math.max(1, +o.effort || 2));
  d.note = o.note || '';
  d.items = parseItems(o.ings || '');
  d.makes = parseMakes(o.makes || '');
  d.uses = new Set();
  for (const it of d.items) addUses(it.key, d.uses, 0);
  d.text = norm([o.name, CUISINES[d.cuisine], ...d.items.map(i => i.key + ' ' + (i.as || '')), ...d.cats.map(c => CATS[c])].join(' '));
  return d;
}
function fromRaw(a) {
  const [name, cuisine, cats, seasons, effort, kit, ings, makes, note] = a;
  return { name, cuisine, cats, seasons, effort, kit, ings, makes, note };
}
function addDish(o) {
  const d = buildDish(o);
  if (DISH.has(d.id) && !o.custom) d.id += '-2';
  DISH.set(d.id, d);
  DISHES = [...DISH.values()];
  return d;
}
function removeDish(id) { DISH.delete(id); DISHES = [...DISH.values()]; }

function init(ingTxt, rawDishes) {
  loadIngredients(ingTxt);
  HM = HOMEMADE.map(h => ({ ...h, items: h.items.map(([k, per, uses]) => ({ key: ensureIng(k).name, per, uses: parseItems(uses) })) }));
  for (const a of rawDishes) addDish(fromRaw(a));
}

// ---------------------------------------------------------------- formatting
function plural(w, n) {
  if (n === 1 || !w) return w;
  if (/(x|ch|sh|s)$/.test(w)) return w + 'es';
  return w + 's';
}
function fmtQty(q, unit) {
  if (q == null) return '';
  if (unit === 'g' || unit === 'ml') {
    const big = unit === 'g' ? 'kg' : 'l';
    if (q >= 1000) return round(q / 1000, q % 1000 === 0 ? 0 : 2) + ' ' + big;
    return Math.round(q) + ' ' + unit;
  }
  if (unit === 'clove') { const r = round(q, 1); return r + ' ' + plural('clove', r); }
  return '× ' + round(q, 1);
}
function packInfo(ing, qty) {
  if (qty == null || qty <= 1e-6) return { text: '', surplus: 0, n: 0 };
  if (ing.pack) {
    const n = Math.max(1, Math.ceil(qty / ing.pack - 0.1));
    const surplus = n * ing.pack - qty;
    let text;
    if (ing.unit === 'g' || ing.unit === 'ml') text = `${n} × ${fmtQty(ing.pack, ing.unit)} ${ing.packLabel}`;
    else if (ing.pack === 1) text = `× ${n}`;
    else if (ing.unit === 'clove') text = `${n} ${plural(ing.packLabel, n)}`;
    else text = `${n} ${plural(ing.packLabel, n)} of ${ing.pack}`;
    return { n, text, surplus: Math.max(0, surplus), buyQty: n * ing.pack };
  }
  if (ing.unit === 'g' || ing.unit === 'ml') {
    const step = qty < 100 ? 10 : qty < 1000 ? 50 : 100;
    const r = Math.ceil(qty / step - 1e-9) * step;
    return { text: '~' + fmtQty(r, ing.unit), surplus: 0, buyQty: r };
  }
  const r = Math.max(1, Math.ceil(qty - 0.15));
  return { text: ing.unit === 'clove' ? fmtQty(r, 'clove') : '× ' + r, surplus: Math.max(0, r - qty), buyQty: r };
}
function cap(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
function displayName(key, asList) {
  const extra = (asList || []).filter(a => norm(a) !== norm(key));
  return cap(key) + (extra.length ? ` (${uniq(extra.map(a => a.toLowerCase())).join(', ')})` : '');
}

// ---------------------------------------------------------------- planning maths
function portionsOf(day) { return (day.people || 1) + (day.extra || 0); }

/* cfg: { homemade:{id:bool}, wholes:{id:bool}, pantry:{key:'have'|'low'|'buy'} } */
function compute(plan, cfg) {
  cfg = cfg || {};
  const homemadeOn = cfg.homemade || {};
  const wholesOn = cfg.wholes || {};
  const pantry = cfg.pantry || {};
  const need = new Map(), prod = new Map();
  const N = k => { let n = need.get(k); if (!n) { n = { key: k, qty: 0, some: false, dishes: new Set(), as: new Set() }; need.set(k, n); } return n; };
  const add = (k, q, dishes, as) => {
    const n = N(k);
    if (q == null) n.some = true; else n.qty += q;
    for (const d of dishes) n.dishes.add(d);
    if (as) n.as.add(as);
  };
  const addProd = (k, q, from) => { let p = prod.get(k); if (!p) { p = { key: k, qty: 0, from: new Set() }; prod.set(k, p); } p.qty += q; p.from.add(from); };
  const covered = [], homemade = [], wholes = [], fallbacks = [], spares = [];
  const cooks = [];

  (plan.days || []).forEach((day, i) => {
    if (day.t !== 'cook' || !day.id) return;
    const d = DISH.get(day.id);
    if (!d) return;
    const por = portionsOf(day);
    cooks.push({ i, d, por });
    for (const it of d.items) {
      let q = it.qty == null ? null : (it.fixed ? it.qty : it.qty * por);
      if (q != null && it.min) { q = Math.max(q, it.min); if (ING.get(it.key).unit === 'pc') q = Math.ceil(q - 1e-9); }
      add(it.key, q, [d.name], it.as);
    }
    for (const m of d.makes) { const q = m.base - (m.per || 0) * por; if (q > 0) addProd(m.key, q, d.name); }
  });

  const net = () => {
    for (const [k, p] of prod) {
      const n = need.get(k);
      if (!n || p.qty <= 1e-6) continue;
      if (n.qty <= 1e-6) { if (n.some) { covered.push({ key: k, qty: null, from: [...p.from], dishes: [...n.dishes] }); need.delete(k); } continue; }
      const use = Math.min(n.qty, p.qty);
      n.qty -= use; p.qty -= use;
      covered.push({ key: k, qty: use, from: [...p.from], dishes: [...n.dishes] });
      if (n.qty <= 1e-6) need.delete(k);
    }
  };
  const expandHomemade = () => {
    for (let pass = 0; pass < 4; pass++) {
      let changed = false;
      for (const h of HM) {
        if (!homemadeOn[h.id]) continue;
        for (const hi of h.items) {
          const n = need.get(hi.key);
          if (!n) continue;
          need.delete(hi.key); changed = true;
          const qty = n.qty > 0 ? n.qty : hi.per;
          homemade.push({ key: hi.key, label: h.label, qty: n.qty > 0 ? n.qty : null, dishes: [...n.dishes] });
          const sc = qty / hi.per;
          for (const u of hi.uses) add(u.key, u.qty == null ? null : u.qty * sc, n.dishes, null);
        }
      }
      if (!changed) break;
    }
  };
  const doFallback = skip => {
    for (const [k, n] of [...need]) {
      const ing = ING.get(k);
      if (!ing || !ing.fallback || (skip && skip.has(k))) continue;
      need.delete(k);
      const qty = n.qty > 0 ? n.qty : ing.fallback.per;
      fallbacks.push({ key: k, qty: n.qty, dishes: [...n.dishes], text: ing.fallback.text });
      const sc = qty / ing.fallback.per;
      for (const u of ing.fallback.uses) add(u.key, u.qty == null ? null : u.qty * sc, n.dishes, null);
    }
  };
  const doWholes = () => {
    for (const w of WHOLES) {
      if (!wholesOn[w.id]) continue;
      let legs = 0, br = 0; const dishes = new Set(), restore = [];
      for (const [k, div] of w.leg) { const n = need.get(k); if (n && n.qty > 0) { legs += n.qty / div; n.dishes.forEach(x => dishes.add(x)); restore.push(n); need.delete(k); } }
      for (const [k, div] of w.breast) { const n = need.get(k); if (n && n.qty > 0) { br += n.qty / div; n.dishes.forEach(x => dishes.add(x)); restore.push(n); need.delete(k); } }
      if (legs + br < 0.95) { // not worth a whole bird: put the cuts back
        restore.forEach(r => need.set(r.key, r));
        continue;
      }
      const cnt = Math.max(1, Math.ceil(legs / 2 - 0.1), Math.ceil(br / 2 - 0.1));
      add(w.whole, cnt, dishes, null);
      for (const [k, q] of w.yields) addProd(k, q * cnt, `jointing ${cnt} whole ${plural(w.id, cnt)}`);
      const spLeg = Math.floor(2 * cnt - legs + 0.2), spBr = Math.floor(2 * cnt - br + 0.2);
      wholes.push({ id: w.id, whole: w.whole, n: cnt, legs: round(legs, 1), breasts: round(br, 1), spareLegs: spLeg, spareBreasts: spBr, dishes: [...dishes] });
      if (spLeg > 0) spares.push({ key: w.spareLeg[0], qty: spLeg * w.spareLeg[1], from: `whole ${w.id}` });
      if (spBr > 0) spares.push({ key: w.spareBreast[0], qty: spBr * w.spareBreast[1], from: `whole ${w.id}` });
    }
  };
  const wholeProducts = new Set(WHOLES.filter(w => wholesOn[w.id]).flatMap(w => w.yields.map(y => y[0])));

  net(); expandHomemade(); net();
  doFallback(wholeProducts); expandHomemade(); net();
  doWholes(); net();
  doFallback(null); expandHomemade(); net();

  // ---- split into shopping rows / cupboard checks
  const rows = [], cupboard = [];
  for (const [k, n] of need) {
    if (n.qty <= 1e-6 && !n.some) continue;
    const ing = ING.get(k) || ensureIng(k);
    let state = null;
    if (ing.pantry) {
      state = pantry[k] || ing.pantry;
      if (state === 'have') { cupboard.push({ key: k, ing, dishes: [...n.dishes] }); continue; }
    }
    const qty = n.qty > 1e-6 ? n.qty : null;
    rows.push({ key: k, ing, qty, dishes: [...n.dishes], as: [...n.as], buy: packInfo(ing, qty), restock: state === 'low' });
  }
  for (const [k, st] of Object.entries(pantry)) {
    if (st !== 'low' || need.has(k)) continue;
    const ing = ING.get(k);
    if (!ing) continue;
    rows.push({ key: k, ing, qty: null, dishes: [], as: [], buy: { text: 'restock', surplus: 0 }, restock: true });
  }

  // ---- leftovers to use up
  const left = new Map();
  const addLeft = (key, qty, kind, from) => {
    const ing = ING.get(key);
    if (!ing || qty <= 1e-6) return;
    const l = left.get(key) || { key, qty: 0, kind, from: new Set(), ing };
    l.qty += qty; if (from) l.from.add(from); left.set(key, l);
  };
  for (const r of rows) {
    const ing = r.ing, sp = r.buy.surplus || 0;
    if (!sp || !PERISHABLE.has(ing.section) || ing.keeps) continue;
    if (ing.pack) {
      const frac = sp / ing.pack;
      if (frac >= 0.3 && (ing.unit === 'g' || ing.unit === 'ml' || sp >= 1)) addLeft(r.key, sp, 'pack', 'pack size');
    } else if (ing.unit === 'pc' && sp >= 0.4) addLeft(r.key, sp, 'pack', 'whole one bought');
  }
  for (const [k, p] of prod) if (p.qty > 1e-6) for (const f of p.from) addLeft(k, p.qty / p.from.size, 'made', f);
  for (const s of spares) addLeft(s.key, s.qty, 'whole', s.from);

  return { rows, cupboard, covered, homemade, wholes, fallbacks, left: [...left.values()].map(l => ({ ...l, from: [...l.from] })), cooks };
}

// ---------------------------------------------------------------- leftovers between nights
function allocLeftovers(days) {
  const pool = [];
  const res = days.map(day => {
    if (day.t === 'cook' && day.id && day.extra > 0) { pool.push({ id: day.id, n: day.extra }); return null; }
    if (day.t === 'left') { const p = pool.find(x => x.n > 0); if (p) { p.n--; return p.id; } return false; }
    return null;
  });
  return { perDay: res, spare: pool.filter(p => p.n > 0) };
}

// ---------------------------------------------------------------- scoring
function seasonScore(d, month) {
  let s = d.months.has(month) ? (d.allYear ? 0.6 : 2) : -2;
  for (const it of d.items) {
    const ing = ING.get(it.key);
    if (ing && ing.months && ing.section !== 'tins') s += ing.months.has(month) ? 0.35 : -0.5;
  }
  return s;
}
function inSeason(d, month) { return d.months.has(month) && seasonScore(d, month) > -0.5; }
function makeCtx(plan, history, month, today) {
  const lastAgo = new Map();
  const t = today ? new Date(today + 'T12:00:00') : new Date();
  for (const h of history || []) {
    const ago = Math.round((t - new Date(h.d + 'T12:00:00')) / 864e5);
    if (ago < 0) continue;
    if (!lastAgo.has(h.id) || lastAgo.get(h.id) > ago) lastAgo.set(h.id, ago);
  }
  const planIds = new Set(), planCuis = new Map();
  for (const day of (plan && plan.days) || []) if (day.t === 'cook' && day.id && DISH.has(day.id)) {
    planIds.add(day.id); const c = DISH.get(day.id).cuisine; planCuis.set(c, (planCuis.get(c) || 0) + 1);
  }
  return { month, lastAgo, planIds, planCuis };
}
function scoreDish(d, ctx) {
  let s = seasonScore(d, ctx.month);
  const ago = ctx.lastAgo.get(d.id);
  if (ago != null) { if (ago < 10) s -= 5; else if (ago < 28) s -= 2.5; else if (ago < 60) s -= 0.8; }
  if (ctx.planIds.has(d.id)) s -= 8;
  s -= (ctx.planCuis.get(d.cuisine) || 0) * 1.5;
  return s;
}
function dishesUsing(key) {
  const keys = [key, ...(SIMILAR[key] || [])];
  return DISHES.filter(d => keys.some(k => d.uses.has(k)));
}
function amountOf(d, key) {
  const it = d.items.find(i => i.key === key);
  return it && it.qty ? it.qty : 0;
}
function indirectUse(d, key) {
  let f = 0;
  for (const it of d.items) for (const h of HM) for (const hi of h.items)
    if (hi.key === it.key && hi.uses.some(u => u.key === key)) f += (it.qty || 0) / hi.per;
  return f;
}
function ideasFor(key, ctx, n) {
  return dishesUsing(key).filter(d => !ctx.planIds.has(d.id))
    .map(d => ({ d, s: scoreDish(d, ctx) + (d.items.some(i => i.key === key) ? 2 : 0) + Math.min(2.5, indirectUse(d, key) * 5) + (key.includes('carcass') && d.cats.includes('soup') ? 1 : 0) }))
    .sort((a, b) => b.s - a.s).slice(0, n || 3).map(x => x.d);
}
function seasonalProduce(month) {
  return [...ING.values()].filter(i => i.months && i.months.has(i.months.size ? month : 0) && i.months.size < 12 && ['veg', 'fish', 'meat', 'tins'].includes(i.section))
    .sort((a, b) => a.months.size - b.months.size);
}

G.Core = {
  CUISINES, CUISINE_HUE, CATS, SECTIONS, SECTION_LABEL, KIT, SEASONS, SEASON_LABEL, EFFORT, HOMEMADE, WHOLES, PERISHABLE,
  ING, DISH, get DISHES() { return DISHES; },
  init, addDish, removeDish, buildDish, parseItems, lookup, ensureIng, norm, slug, cap, plural, round,
  fmtQty, packInfo, displayName, compute, allocLeftovers, portionsOf,
  seasonScore, inSeason, makeCtx, scoreDish, dishesUsing, ideasFor, amountOf, seasonalProduce,
};
})(typeof window !== 'undefined' ? window : globalThis);
