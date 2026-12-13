/* Core: ingredient catalogue, dish parsing, shopping-list maths, scoring. No DOM. */
(function (G) {
'use strict';

/* Cuisines, grouped into regions. Hues are spread within each region so neighbours look related. */
const REGIONS = [
  ['brit', 'British Isles', 215, { gb: 'British', ie: 'Irish' }],
  ['weu', 'Western Europe', 250, { fr: 'French', it: 'Italian', es: 'Spanish', pt: 'Portuguese', de: 'German', at: 'Austrian', ch: 'Swiss', be: 'Belgian & Dutch', nd: 'Nordic' }],
  ['eeu', 'Central & Eastern Europe', 290, { cz: 'Czech & Slovak', hu: 'Hungarian', pl: 'Polish', ua: 'Ukrainian & Russian', bk: 'Balkan', gr: 'Greek', ge: 'Georgian' }],
  ['mena', 'Middle East & North Africa', 35, { tr: 'Turkish', me: 'Levantine & Arab', ir: 'Persian', ma: 'Moroccan & Maghreb' }],
  ['sas', 'South Asia', 15, { in: 'Indian', pk: 'Pakistani', lk: 'Sri Lankan', np: 'Nepali & Himalayan' }],
  ['eas', 'East Asia', 345, { cn: 'Chinese', jp: 'Japanese', kr: 'Korean' }],
  ['sea', 'Southeast Asia', 120, { th: 'Thai', vn: 'Vietnamese', my: 'Malaysian & Singaporean', id: 'Indonesian', ph: 'Filipino', mm: 'Burmese' }],
  ['afr', 'Africa', 60, { wa: 'West African', caf: 'Central African', et: 'Ethiopian & East African', za: 'Southern African' }],
  ['ame', 'The Americas', 175, { us: 'American', mx: 'Mexican', cb: 'Caribbean', pe: 'Peruvian', sa: 'South American' }],
];
const CUISINES = {}, CUISINE_HUE = {}, CUISINE_REGION = {};
for (const [rid, , hue, list] of REGIONS) {
  const ks = Object.keys(list);
  ks.forEach((k, i) => { CUISINES[k] = list[k]; CUISINE_REGION[k] = rid; CUISINE_HUE[k] = Math.round(hue - 18 + (ks.length > 1 ? 36 * i / (ks.length - 1) : 18) + 360) % 360; });
}
CUISINES.ww = 'Elsewhere'; CUISINE_REGION.ww = 'ww'; CUISINE_HUE.ww = 280;
const REGION_LABEL = Object.fromEntries(REGIONS.map(r => [r[0], r[1]]));

/* Base meal types: things that are roughly the same to shop for and cook. */
const CATS = {
  soup: 'Soups & broths', stew: 'Curries & stews', rice: 'Rice dishes', pasta: 'Pasta & noodles', pizza: 'Pizza & flatbreads',
  dumpling: 'Dumplings', pie: 'Pies, bakes & gratins', roast: 'Roasts', grill: 'Grills, kebabs & steaks', wok: 'Stir-fries',
  fried: 'Fried & crispy', salad: 'Salads & bowls', wrap: 'Wraps, buns & tacos', eggs: 'Eggs & pancakes', feast: 'Sharing & feasts', main: 'Other mains',
};
const CAT_ALIAS = {
  curry: 'stew', curries: 'stew', stews: 'stew', braise: 'stew', sharing: 'feast', noodle: 'pasta', noodles: 'pasta', dumplings: 'dumpling',
  mains: 'main', flatbread: 'pizza', bake: 'pie', bakes: 'pie', gratin: 'pie', kebab: 'grill', bbq: 'grill', stirfry: 'wok', 'stir-fry': 'wok',
  bowl: 'salad', sandwich: 'wrap', bun: 'wrap', taco: 'wrap', pancake: 'eggs', risotto: 'rice', paella: 'rice', roasts: 'roast', soups: 'soup',
};
const SECTIONS = [
  ['veg', 'Fruit & veg'], ['herbs', 'Fresh herbs'], ['meat', 'Meat'], ['fish', 'Fish & seafood'],
  ['dairy', 'Dairy & eggs'], ['chilled', 'Chilled & deli'], ['bakery', 'Bakery'], ['frozen', 'Frozen'],
  ['world', 'World foods'], ['tins', 'Tins & jars'], ['dry', 'Rice, pasta, pulses & nuts'], ['baking', 'Baking'],
  ['spice', 'Spices'], ['sauce', 'Oils, vinegars & sauces'], ['alcohol', 'Wine & cooking alcohol'], ['other', 'Other']
];
const SECTION_LABEL = Object.fromEntries(SECTIONS);
const PERISHABLE = new Set(['veg', 'meat', 'fish', 'dairy', 'chilled', 'bakery']);
const KIT = { sv: 'Sous vide', pc: 'Pressure cooker', sc: 'Slow cooker', pm: 'Pasta machine', mg: 'Meat grinder', mx: 'Stand mixer', sr: 'Sushi roller' };
/* How it's cooked — for the kitchen-kit filter. Derived per dish (see methodsOf). */
const METHODS = { hob: 'Hob only', oven: 'Oven', cold: 'Cold / no-cook', sv: 'Sous vide', pc: 'Pressure cooker', sc: 'Slow cooker', mx: 'Stand mixer', pm: 'Pasta machine', mg: 'Meat grinder', sr: 'Sushi roller' };
const PROTEINS = { veg: 'Veg-led', fish: 'Fish & seafood', chicken: 'Chicken & turkey', duck: 'Duck', pork: 'Pork', beef: 'Beef & veal', lamb: 'Lamb & goat', game: 'Game' };
const SEASONS = { spr: [3, 4, 5], sum: [6, 7, 8], aut: [9, 10, 11], win: [12, 1, 2] };
const SEASON_LABEL = { spr: 'spring', sum: 'summer', aut: 'autumn', win: 'winter', all: 'all year' };
const EFFORT = { 1: 'Quick', 2: 'An evening', 3: 'Project' };

/* Things you can make yourself instead of buying.
   item: [makes, per batch, raw ingredients, lead days before eating, keeps (days), to-do wording]
   Group lead/keep/task are the defaults for its items. */
const HOMEMADE = [
  { id: 'stock', label: 'Chicken stock (from carcasses)', def: true, freeze: true, lead: 1, keep: 4, task: 'Make chicken stock',
    items: [['chicken stock', 1500, 'chicken carcass 1, onion 1, carrot 1, celery 1, bay leaves']] },
  { id: 'beefstock', label: 'Beef stock (from roasted bones)', def: true, freeze: true, lead: 1, keep: 4, task: 'Roast bones and make beef stock (pressure cooker 2h, or a long simmer)',
    items: [['beef stock', 1500, 'beef bones 1000, onion 1, carrot 1, celery 1, tomato purée, bay leaves']] },
  { id: 'fishstock', label: 'Fish stock (from frames)', def: true, freeze: true, lead: 1, keep: 2, task: 'Make fish stock from the frames (30 min, don\'t boil)',
    items: [['fish stock', 1000, 'fish frame 2, onion 0.5, celery 1, fennel 0.3, white wine 100, bay leaves']] },
  { id: 'pasta', label: 'Fresh egg pasta', def: true, lead: 0, keep: 2, task: 'Make egg pasta dough',
    items: [['fresh egg pasta', 125, '00 flour 100, eggs 1']] },
  { id: 'ramen', label: 'Ramen noodles', def: true, lead: 1, keep: 3, task: 'Make ramen noodles (rest overnight)',
    items: [['fresh ramen noodles', 130, 'strong white flour 100, bicarbonate of soda']] },
  { id: 'udon', label: 'Udon noodles', def: false, lead: 0, keep: 1, task: 'Make udon dough (rest 2h)',
    items: [['udon noodles', 200, 'plain flour 120']] },
  { id: 'tofu', label: 'Tofu (from dried soybeans)', def: true, lead: 1, keep: 4, task: 'Make tofu',
    items: [['tofu', 400, 'dried soybeans 170, nigari'], ['silken tofu', 300, 'dried soybeans 110, nigari']] },
  { id: 'bread', label: 'Bread: sourdough, pitta, naan, baguette', def: true, lead: 0, keep: 3, task: 'Bake',
    items: [['sourdough bread', 800, 'strong white flour 500', 1, 4, 'Feed the starter and mix the sourdough (bake tomorrow)'], ['pitta', 6, 'plain flour 400, dried yeast', 0, 2, 'Make pitta'],
      ['naan', 2, 'plain flour 160, greek yogurt 60, dried yeast', 0, 1, 'Make naan dough'], ['baguette', 1, 'strong white flour 150, dried yeast', 1, 1, 'Make a poolish for baguettes (bake tomorrow)']] },
  { id: 'hummus', label: 'Hummus', def: true, lead: 1, keep: 4, task: 'Cook chickpeas and make hummus',
    items: [['hummus', 400, 'dried chickpeas 150, tahini, lemon 1, garlic 1']] },
  { id: 'tortillas', label: 'Corn tortillas (masa harina)', def: false, lead: 0, keep: 1, task: 'Press tortillas',
    items: [['corn tortillas', 12, 'masa harina 300']] },
  { id: 'wrappers', label: 'Dumpling wrappers', def: false, lead: 0, keep: 1, task: 'Make dumpling wrappers',
    items: [['dumpling wrappers', 30, 'plain flour 200']] },
  { id: 'mince', label: 'Grind my own mince', def: false, lead: 0, keep: 1, task: 'Grind mince',
    items: [['beef mince', 100, 'beef chuck 105'], ['pork mince', 100, 'pork shoulder 105'], ['lamb mince', 100, 'lamb shoulder 110']] },
];

/* Whole animals: cuts are bought as the whole thing and broken down at home, leaving bones for stock.
   parts: [label, pieces per animal, [[cut, amount per piece], …], spare cut] */
const WHOLES = [
  { id: 'chicken', label: 'Whole chickens, jointed at home', def: true, whole: 'whole chicken', noun: 'chicken', verb: 'Joint',
    parts: [['legs', 2, [['chicken legs', 1], ['chicken thighs', 180]], ['chicken legs', 1]], ['breasts', 2, [['chicken breast', 170]], ['chicken breast', 170]]],
    yields: [['chicken carcass', 1]], bones: 'carcass' },
  { id: 'duck', label: 'Whole ducks, jointed at home', def: true, whole: 'whole duck', noun: 'duck', verb: 'Joint',
    parts: [['legs', 2, [['duck legs', 1]], ['duck legs', 1]], ['breasts', 2, [['duck breast', 1]], ['duck breast', 1]]],
    yields: [['duck carcass', 1], ['duck fat', 150]], bones: 'carcass' },
  { id: 'fish', label: 'Whole white fish, filleted at home', def: true, whole: 'whole fish', noun: 'fish', verb: 'Fillet',
    parts: [['fillets', 2, [['white fish fillet', 110]], ['white fish fillet', 110]]],
    yields: [['fish frame', 1]], bones: 'frame' },
];

const SIMILAR = {
  'chicken legs': ['chicken thighs'], 'chicken thighs': ['chicken legs'], 'cooked chicken': ['chicken thighs', 'chicken legs'],
  'cooked lamb': ['lamb mince', 'diced lamb'], 'cooked duck': ['duck legs'], 'duck legs': ['cooked duck'],
  'duck carcass': ['chicken carcass'], 'fish frame': ['fish stock'],
};

/* Things to soak ahead: days before the cook. */
const SOAK = { 'dried chickpeas': 1, 'dried haricot beans': 1, 'dried fava beans': 1, 'dried soybeans': 1, 'urad dal': 1, 'glutinous rice': 1, 'salt cod': 2 };

// ---------------------------------------------------------------- protein & method tags
const NOT_PROTEIN = /stock|carcass|bones|frame|dashi|fish sauce|anchov|shrimp paste|dried shrimp|bonito|katsuobushi|oyster sauce|fat|dripping|gelatin|squid ink/;
const PROTEIN_RE = [
  ['duck', /duck|goose/], ['chicken', /chicken|turkey|poussin|guinea fowl/],
  ['game', /venison|rabbit|pheasant|partridge|pigeon|grouse|wild boar|hare/],
  ['lamb', /lamb|mutton|goat|hogget/],
  ['beef', /beef|veal|steak|oxtail|brisket|bresaola|short ribs|sirloin|ribeye/],
  ['pork', /pork|bacon|pancetta|ham\b|ham hock|chorizo|sausage|guanciale|prosciutto|serrano|speck|nduja|morcilla|gammon|bratwurst|kielbasa|knuckle|trotters|char siu/],
];
function proteinsOf(d) {
  const out = new Set();
  for (const it of d.items) {
    const ing = ING.get(it.key);
    if (!ing || NOT_PROTEIN.test(it.key)) continue;
    if (ing.section === 'fish' || it.key === 'tinned tuna') { out.add('fish'); continue; }
    if (!['meat', 'chilled', 'frozen'].includes(ing.section)) continue;
    for (const [p, re] of PROTEIN_RE) if (re.test(it.key)) { out.add(p); break; }
  }
  if (!out.size) out.add('veg');
  return out;
}
const OVEN_NAME = /roast|baked|\bbake|lasagn|gratin|moussaka|pastitsio|\bpie\b|tart|cannelloni|confit|papillote|pizza|flammkuchen|focaccia|tray ?bake|kleftiko|cassoulet|parmigiana|b[oö]rek|pastilla|pide|lahmacun|manakish|calzone|khachapuri|wellington|en croute|clay ?pot|tian|dauphinois|enchilada|empanada|pastel|bobotie|strudel|quiche|galette|hasselback/;
const SV_CUT = /steak|sirloin|beef fillet|duck breast|chicken breast|pork tenderloin|pork loin|lamb chops|salmon fillet|pork belly|short ribs|char siu/;
const TOUGH = /ham hock|oxtail|beef shin|short ribs|lamb shank|beef chuck|pork knuckle|goat|pork shoulder|lamb shoulder|veal shin|pork trotters|diced lamb|venison|rabbit|split peas|dried chickpeas|dried haricot|dried fava|dried soybeans|beef bones|pork bones|lamb neck/;
function methodsOf(d, kitTokens) {
  const m = new Set(kitTokens.filter(k => METHODS[k] && k !== 'hob' && k !== 'oven'));
  const keys = d.items.map(i => i.key).join(' | ');
  const name = norm(d.name);
  const cold = kitTokens.includes('cold');
  const oven = !cold && (kitTokens.includes('ov') || kitTokens.includes('oven') || d.cats.some(c => c === 'roast' || c === 'pie' || c === 'pizza') || OVEN_NAME.test(name));
  if (cold) m.add('cold');
  if (oven) m.add('oven');
  if (!cold && !oven) m.add('hob');
  if (!cold && SV_CUT.test(keys) && !d.cats.some(c => ['stew', 'wok', 'fried', 'dumpling', 'pie', 'rice'].includes(c))) m.add('sv');
  if (!cold && TOUGH.test(keys) && d.cats.some(c => ['stew', 'soup', 'roast', 'main', 'feast', 'rice'].includes(c))) { m.add('pc'); m.add('sc'); }
  if (d.cats.includes('pizza') && !/pancake|crepe|galette/.test(name)) m.add('mx');
  if (/fresh egg pasta|fresh ramen noodles/.test(keys)) m.add('pm');
  if (/sushi rice/.test(keys) && /maki|roll|futomaki|uramaki/.test(name)) m.add('sr');
  return m;
}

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
  const kitTokens = String(o.kit || '').split(/\s+/).filter(Boolean);
  d.kitList = kitTokens.filter(k => KIT[k]);
  d.effort = Math.min(3, Math.max(1, +o.effort || 2));
  d.note = o.note || '';
  d.items = parseItems(o.ings || '');
  d.makes = parseMakes(o.makes || '');
  d.uses = new Set();
  for (const it of d.items) addUses(it.key, d.uses, 0);
  d.region = CUISINE_REGION[d.cuisine];
  d.proteins = proteinsOf(d);
  d.methods = methodsOf(d, kitTokens);
  d.text = norm([o.name, CUISINES[d.cuisine], REGION_LABEL[d.region] || '', ...d.items.map(i => i.key + ' ' + (i.as || '')), ...d.cats.map(c => CATS[c])].join(' '));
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
  HM = HOMEMADE.map(h => ({ ...h, items: h.items.map(([k, per, uses, lead, keep, task]) => ({
    key: ensureIng(k).name, per, uses: parseItems(uses), lead: lead ?? h.lead ?? 0, keep: keep ?? h.keep ?? 2, freeze: !!h.freeze, task: task || h.task || 'Make ' + k })) }));
  for (const a of rawDishes) addDish(fromRaw(a));
}

// ---------------------------------------------------------------- formatting
function plural(w, n) {
  if (n === 1 || !w || /fish$/.test(w)) return w;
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
  const N = k => { let n = need.get(k); if (!n) { n = { key: k, qty: 0, some: false, dishes: new Set(), as: new Set(), days: new Set(), byDay: new Map() }; need.set(k, n); } return n; };
  const add = (k, q, dishes, as, days, perDay) => {
    const n = N(k);
    if (q == null) n.some = true; else n.qty += q;
    for (const d of dishes) n.dishes.add(d);
    if (as) n.as.add(as);
    for (const d of days || []) n.days.add(d);
    if (perDay) for (const [d, v] of perDay) n.byDay.set(d, (n.byDay.get(d) || 0) + v);
  };
  const addProd = (k, q, from, day) => {
    let p = prod.get(k); if (!p) { p = { key: k, qty: 0, from: new Set(), day: Infinity }; prod.set(k, p); }
    p.qty += q; p.from.add(from); p.day = Math.min(p.day, day ?? Infinity);
  };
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
      add(it.key, q, [d.name], it.as, [i], [[i, q == null ? 0 : q]]);
    }
    for (const m of d.makes) { const q = m.base - (m.per || 0) * por; if (q > 0) addProd(m.key, q, d.name, i); }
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
          homemade.push({ key: hi.key, label: h.label, qty: n.qty > 0 ? n.qty : null, dishes: [...n.dishes], days: [...n.days], byDay: n.byDay, hi });
          const sc = qty / hi.per;
          for (const u of hi.uses) add(u.key, u.qty == null ? null : u.qty * sc, n.dishes, null, n.days);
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
      // a small shortfall on bones you already have: stretch the stock rather than buy more
      const have = prod.get(k);
      if (have && have.from.size && n.qty > 0 && n.qty < 0.4 * ing.fallback.per) { covered.push({ key: k, qty: null, from: [...have.from], dishes: [...n.dishes], stretch: true }); continue; }
      const qty = n.qty > 0 ? n.qty : ing.fallback.per;
      fallbacks.push({ key: k, qty: n.qty, dishes: [...n.dishes], text: ing.fallback.text });
      const sc = qty / ing.fallback.per;
      for (const u of ing.fallback.uses) add(u.key, u.qty == null ? null : u.qty * sc, n.dishes, null, n.days);
    }
  };
  const doWholes = () => {
    for (const w of WHOLES) {
      if (!wholesOn[w.id]) continue;
      const dishes = new Set(), days = new Set(), restore = [], parts = [];
      let pieces = 0;
      for (const [label, per, cuts, spare] of w.parts) {
        let used = 0; const pd = new Set();
        for (const [k, div] of cuts) {
          const n = need.get(k);
          if (!n || n.qty <= 0) continue;
          used += n.qty / div; n.dishes.forEach(x => { dishes.add(x); pd.add(x); }); n.days.forEach(x => days.add(x));
          restore.push(n); need.delete(k);
        }
        pieces += used;
        parts.push({ label, per, used, spare, dishes: [...pd] });
      }
      if (pieces < 0.95) { restore.forEach(r => need.set(r.key, r)); continue; } // not worth a whole one
      const cnt = Math.max(1, ...parts.map(p => Math.ceil(p.used / p.per - 0.1)));
      add(w.whole, cnt, dishes, null, days);
      const first = Math.min(...days);
      for (const [k, q] of w.yields) addProd(k, q * cnt, `${w.verb.toLowerCase()}ing ${cnt} ${plural(w.whole, cnt)}`, first);
      const out = { id: w.id, label: w.label, whole: w.whole, noun: w.noun, verb: w.verb, bones: w.bones, n: cnt, dishes: [...dishes], days: [...days].sort((a, b) => a - b), parts: [] };
      for (const p of parts) {
        const sp = Math.floor(p.per * cnt - p.used + 0.2);
        out.parts.push({ label: p.label, used: round(p.used, 1), spare: sp, dishes: p.dishes });
        if (sp > 0) spares.push({ key: p.spare[0], qty: sp * p.spare[1], from: `whole ${w.noun}` });
      }
      wholes.push(out);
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

  const tasks = prepTasks(cooks, homemade, wholes, prod);
  return { rows, cupboard, covered, homemade, wholes, fallbacks, tasks, left: [...left.values()].map(l => ({ ...l, from: [...l.from] })), cooks };
}

// ---------------------------------------------------------------- to-do list
/* How many days ahead a dish's prep note wants doing. null = not a prep instruction. */
function noteLead(note) {
  const n = norm(note);
  if (/(\b2|two)\s*(-|to)?\s*(3|three)?\s*days|48 ?h/.test(n)) return 2;
  if (/(\b3|three)\s*(-|to)?\s*(5|five)?\s*days|a week|several days/.test(n)) return 3;
  if (/overnight|day before|night before|day ahead|the day ahead|24 ?h|previous day|a day in advance|night ahead/.test(n)) return 1;
  if (/\b\d+ ?(h|hr|hrs|hours?)\b|hours ahead|in the morning|that morning|marinate|brine|cure|rest the dough|prove/.test(n)) return 0;
  return null;
}
function qtyText(key, q) {
  const ing = ING.get(key);
  if (!ing || q == null || q <= 0) return '';
  return ing.unit === 'pc' ? '× ' + round(q, 1) : fmtQty(q, ing.unit);
}
function prepTasks(cooks, homemade, wholes, prod) {
  const tasks = [];
  const T = (day, kind, id, text, forList) => tasks.push({ day, kind, id, text, for: uniq(forList || []) });
  const dishOn = new Map(); for (const c of cooks) dishOn.set(c.i, c.d.name);

  // soaks for dishes
  for (const c of cooks) for (const it of c.d.items) if (SOAK[it.key]) {
    const q = it.qty == null ? null : (it.fixed ? it.qty : it.qty * c.por);
    T(c.i - SOAK[it.key], 'soak', `soak|${it.key}|${c.d.id}|${c.i}`, `Soak ${it.key}${q ? ' (' + qtyText(it.key, q) + ')' : ''}${SOAK[it.key] > 1 ? ', changing the water' : ' overnight'}`, [c.d.name]);
  }

  // homemade batches: one batch per keep-window
  const batchDays = new Map(); // ingredient made -> earliest batch day
  for (const h of homemade) {
    const hi = h.hi;
    const days = [...(h.byDay && h.byDay.size ? h.byDay.keys() : h.days)].sort((a, b) => a - b);
    if (!days.length) continue;
    // a by-product it relies on (carcass, frame) — not before it exists
    const avail = Math.max(-Infinity, ...hi.uses.map(u => prod.get(u.key)).filter(p => p && isFinite(p.day) && !/^(joint|fillet)/.test([...p.from][0] || '')).map(p => p.day));
    let k = 0;
    while (k < days.length) {
      let day = days[k] - hi.lead;
      let note = '';
      if (isFinite(avail) && avail > day) { if (avail <= days[k]) day = avail; else note = ' (the bones come later in the week, so use some from the freezer)'; }
      const batch = [];
      // stock freezes: one batch for the week, freeze what's for later
      while (k < days.length && (hi.freeze || days[k] <= day + hi.keep)) batch.push(days[k++]);
      if (hi.freeze && batch.some(d => d > day + hi.keep)) note += '; freeze what\'s for later in the week';
      if (!batch.length) batch.push(days[k++]);
      const q = batch.reduce((a, d) => a + (h.byDay.get(d) || 0), 0);
      const forList = batch.map(d => dishOn.get(d)).filter(Boolean);
      const amt = !q ? '' : q < hi.per * 0.6 ? ` — one batch (you need ${qtyText(h.key, q)})` : ' — ' + qtyText(h.key, q);
      T(day, 'make', `make|${h.key}|${batch[0]}`, `${hi.task}${amt}${note}`, forList);
      if (!batchDays.has(h.key) || day < batchDays.get(h.key)) batchDays.set(h.key, day);
      for (const u of hi.uses) if (SOAK[u.key]) T(day - SOAK[u.key], 'soak', `soak|${u.key}|${h.key}|${batch[0]}`, `Soak ${u.key} for the ${h.key}`, forList);
    }
  }

  // breaking down whole animals: on the first day a cut or its bones are needed
  for (const w of wholes) {
    const yields = (WHOLES.find(x => x.id === w.id) || { yields: [] }).yields.map(y => y[0]);
    const stockDays = homemade.filter(h => h.hi.uses.some(u => yields.includes(u.key))).map(h => batchDays.get(h.key)).filter(d => d != null);
    const day = Math.min(w.days[0] ?? 0, ...stockDays);
    const cuts = w.parts.filter(p => p.used > 0).map(p => `${p.label} for ${p.dishes.join(', ')}`);
    const spare = w.parts.filter(p => p.spare > 0).map(p => `${p.spare} spare ${p.label.replace(/s$/, p.spare > 1 ? 's' : '')}`);
    const bones = stockDays.length ? `${w.bones}${w.n > 1 ? 's' : ''} for stock` : `freeze the ${w.bones}${w.n > 1 ? 's' : ''} for stock`;
    const later = w.days.filter(d => d - day >= 2).length ? '; freeze or wrap what you need later in the week' : '';
    T(day, 'joint', `joint|${w.id}|${day}`, `${w.verb} ${w.n} ${plural(w.whole, w.n)}: ${cuts.join('; ')}${spare.length ? '; ' + spare.join(', ') : ''}; ${bones}${later}`, w.dishes);
  }

  // dishes' own prep-ahead notes
  for (const c of cooks) {
    if (!c.d.note) continue;
    const lead = noteLead(c.d.note);
    if (lead == null) continue;
    T(c.i - lead, 'note', `note|${c.d.id}|${c.i}`, `${c.d.name}: ${c.d.note}`, [c.d.name]);
  }

  const ORDER = { soak: 0, joint: 1, make: 2, note: 3 };
  return tasks.sort((a, b) => a.day - b.day || ORDER[a.kind] - ORDER[b.kind]);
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
    .map(d => ({ d, s: scoreDish(d, ctx) + (d.items.some(i => i.key === key) ? 2 : 0) + Math.min(2.5, indirectUse(d, key) * 5) + (/carcass|frame/.test(key) && d.cats.includes('soup') ? 1 : 0) }))
    .sort((a, b) => b.s - a.s).slice(0, n || 3).map(x => x.d);
}
function seasonalProduce(month) {
  return [...ING.values()].filter(i => i.months && i.months.has(i.months.size ? month : 0) && i.months.size < 12 && ['veg', 'fish', 'meat', 'tins'].includes(i.section))
    .sort((a, b) => a.months.size - b.months.size);
}

G.Core = {
  REGIONS, REGION_LABEL, CUISINE_REGION, METHODS, PROTEINS, SOAK, noteLead,
  CUISINES, CUISINE_HUE, CATS, SECTIONS, SECTION_LABEL, KIT, SEASONS, SEASON_LABEL, EFFORT, HOMEMADE, WHOLES, PERISHABLE,
  ING, DISH, get DISHES() { return DISHES; },
  init, addDish, removeDish, buildDish, parseItems, lookup, ensureIng, norm, slug, cap, plural, round,
  fmtQty, packInfo, displayName, compute, allocLeftovers, portionsOf,
  seasonScore, inSeason, makeCtx, scoreDish, dishesUsing, ideasFor, amountOf, seasonalProduce,
};
})(typeof window !== 'undefined' ? window : globalThis);
