/**
 * Midnight Pantry — logic tests.
 * Run: node tests/logic.test.js
 * Covers unit boundaries plus randomized property checks for the seven
 * correctness properties in .kiro/specs/midnight-pantry/design.md.
 */
'use strict';

const L = require('../logic.js');
const RECIPES = require('../recipes.js');

let passed = 0;
let failed = 0;
function check(name, cond, detail) {
  if (cond) { passed += 1; }
  else { failed += 1; console.error('FAIL:', name, detail || ''); }
}

// Seeded RNG (mulberry32) so failures are reproducible.
function rng(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rand = rng(20261031);
const VOCAB = ['egg', 'milk', 'cheese', 'butter', 'chicken', 'beef', 'pork', 'fish', 'shrimp',
  'tofu', 'rice', 'noodle', 'pasta', 'bread', 'potato', 'onion', 'garlic', 'tomato', 'carrot',
  'spinach', 'mushroom', 'bell pepper', 'cucumber', 'lettuce', 'cabbage', 'broccoli', 'corn',
  'peas', 'beans', 'bacon', 'ham', 'sausage', 'yogurt', 'cream', 'lemon', 'apple', 'banana',
  'spring onion', 'ginger', 'herbs'];

function randomPantry(maxItems) {
  const n = 1 + Math.floor(rand() * maxItems);
  const pantry = [];
  for (let i = 0; i < n; i++) {
    pantry.push({
      id: 'p' + i + '-' + Math.floor(rand() * 1e9),
      name: VOCAB[Math.floor(rand() * VOCAB.length)],
      qty: '1',
      daysLeft: Math.floor(rand() * 12)
    });
  }
  return pantry;
}

// ---- Unit: tier boundaries (Property 2) ----
check('tier 0 screaming', L.urgencyTier(0) === 'screaming');
check('tier 1 screaming', L.urgencyTier(1) === 'screaming');
check('tier 2 moaning', L.urgencyTier(2) === 'moaning');
check('tier 3 moaning', L.urgencyTier(3) === 'moaning');
check('tier 4 whispering', L.urgencyTier(4) === 'whispering');
check('tier 6 whispering', L.urgencyTier(6) === 'whispering');
check('tier 7 resting', L.urgencyTier(7) === 'resting');
check('tier negative clamped', L.urgencyTier(-5) === 'screaming');
check('score today is 1', L.urgencyScore(0) === 1);
check('score far future floored', L.urgencyScore(99) === 0.05);

// ---- Unit: normalization (Property 7) ----
check('normalize Eggs', L.normalizeName('Eggs') === 'egg');
check('normalize " egg "', L.normalizeName(' egg ') === 'egg');
check('normalize Tomatoes', L.normalizeName('Tomatoes') === 'tomato');
check('normalize Berries', L.normalizeName('Berries') === 'berry');
check('normalize Spring Onion', L.normalizeName('Spring Onion') === 'spring onion');

// ---- Unit: matching + ranking ----
const pantry1 = [
  { id: 'a', name: 'Eggs', qty: '6', daysLeft: 0 },
  { id: 'b', name: 'rice', qty: '500g', daysLeft: 9 },
  { id: 'c', name: 'spring onion', qty: '1 bunch', daysLeft: 1 }
];
const friedRice = RECIPES.find(r => r.id === 'graveyard-fried-rice');
const m1 = L.matchRecipe(friedRice, pantry1);
check('match uses egg+rice+spring onion', m1.used.length === 3, JSON.stringify(m1));
check('match missing carrot+peas', m1.missing.length === 2);
check('match urgentUsed counts screaming egg+spring onion', m1.urgentUsed === 2);
check('match coverage', Math.abs(m1.coverage - 3 / 5) < 1e-9);

const ranked1 = L.rankRecipes(RECIPES, pantry1, {});
check('ranked non-empty', ranked1.length > 0);
check('top recipe uses urgent ingredients', ranked1[0].urgentUsed >= 1);
check('ranked excludes zero-use recipes', ranked1.every(m => m.used.length > 0));
const rankedFast = L.rankRecipes(RECIPES, pantry1, { maxMinutes: 15 });
check('time filter respected', rankedFast.every(m => m.recipe.minutes <= 15));

// ---- Unit: shopping merge (Property 5) ----
const list1 = L.buildShoppingList([m1, L.matchRecipe(RECIPES.find(r => r.id === 'witchs-omelette'), pantry1)]);
const keys1 = list1.map(i => i.key);
check('shopping has no duplicates', new Set(keys1).size === keys1.length);
check('shopping contains carrot', keys1.includes('carrot'));
check('shopping contains cheese (from omelette)', keys1.includes('cheese'));

// ---- Unit: cook conservation (Property 6) ----
const cooked = L.cookRecipe(pantry1, friedRice);
check('cook rescues 3', cooked.rescued.length === 3, JSON.stringify(cooked));
check('cook leaves 0 of the matched names', cooked.pantry.length === 0);
check('cook grams positive', cooked.grams > 0);

// ---- Property checks (randomized) ----
const ITER = 500;

// Property 1: score monotonicity + tier order
let p1 = true;
for (let i = 0; i < ITER; i++) {
  const a = Math.floor(rand() * 20);
  const b = a + Math.floor(rand() * 10);
  if (L.urgencyScore(a) < L.urgencyScore(b)) p1 = false;
  if (L.tierRank(L.urgencyTier(a)) > L.tierRank(L.urgencyTier(b))) p1 = false;
}
check('P1 monotonicity', p1);

// Property 3+4: ranking soundness and filter respect
let p3 = true;
for (let i = 0; i < ITER; i++) {
  const pantry = randomPantry(10);
  const maxMinutes = [10, 15, 20, 30, 60][Math.floor(rand() * 5)];
  const ranked = L.rankRecipes(RECIPES, pantry, { maxMinutes });
  for (let j = 0; j < ranked.length; j++) {
    const m = ranked[j];
    if (m.used.length === 0) p3 = false;
    if (m.recipe.minutes > maxMinutes) p3 = false;
    if (Math.abs(m.coverage - m.used.length / m.recipe.ingredients.length) > 1e-9) p3 = false;
    if (j > 0 && ranked[j - 1].urgentUsed < m.urgentUsed) p3 = false;
  }
}
check('P3+P4 ranking soundness & filter', p3);

// Property 5: shopping merge equals set union of missing
let p5 = true;
for (let i = 0; i < ITER; i++) {
  const pantry = randomPantry(8);
  const ranked = L.rankRecipes(RECIPES, pantry, {});
  const pinned = ranked.slice(0, 3);
  const list = L.buildShoppingList(pinned);
  const expected = new Set();
  pinned.forEach(m => m.missing.forEach(ing => expected.add(L.normalizeName(ing))));
  const got = new Set(list.map(x => x.key));
  if (expected.size !== got.size) p5 = false;
  expected.forEach(k => { if (!got.has(k)) p5 = false; });
  if (list.length !== got.size) p5 = false; // duplicates check
}
check('P5 shopping merge = union', p5);

// Property 6: cook conservation
let p6 = true;
for (let i = 0; i < ITER; i++) {
  const pantry = randomPantry(9);
  const recipe = RECIPES[Math.floor(rand() * RECIPES.length)];
  const res = L.cookRecipe(pantry, recipe);
  const origIds = new Set(pantry.map(x => x.id));
  const rescuedIds = new Set(res.rescued.map(x => x.id));
  const remainIds = new Set(res.pantry.map(x => x.id));
  if (rescuedIds.size + remainIds.size !== origIds.size) p6 = false;
  rescuedIds.forEach(id => { if (remainIds.has(id)) p6 = false; if (!origIds.has(id)) p6 = false; });
  const grams = res.rescued.reduce((s, x) => s + L.estimateWeight(x), 0);
  if (grams !== res.grams) p6 = false;
}
check('P6 cook conservation', p6);

// Property 7: normalization invariance of matching
let p7 = true;
for (let i = 0; i < ITER; i++) {
  const pantry = randomPantry(8);
  const noisy = pantry.map(x => ({
    ...x,
    name: ' ' + x.name.toUpperCase() + (/s$/i.test(x.name) ? '' : 'S') + ' '
  }));
  const r1 = L.rankRecipes(RECIPES, pantry, {}).map(m => m.recipe.id + ':' + m.used.length);
  const r2 = L.rankRecipes(RECIPES, noisy, {}).map(m => m.recipe.id + ':' + m.used.length);
  if (JSON.stringify(r1) !== JSON.stringify(r2)) p7 = false;
}
check('P7 normalization invariance', p7);

// Recipe library sanity
check('24 recipes', RECIPES.length === 24, 'got ' + RECIPES.length);
check('recipe ids unique', new Set(RECIPES.map(r => r.id)).size === RECIPES.length);
check('all recipe ingredients in vocab', RECIPES.every(r =>
  r.ingredients.every(ing => VOCAB.map(v => L.normalizeName(v)).includes(L.normalizeName(ing)))));

console.log(`\nMidnight Pantry logic tests: ${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
