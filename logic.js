/**
 * Midnight Pantry — pure logic core.
 * Loaded in the browser as `window.PantryLogic` and in Node via module.exports.
 * Every rule here is specified in .kiro/specs/midnight-pantry/design.md
 * (Correctness Properties 1–7) and verified by tests/logic.test.js.
 */
(function (global) {
  'use strict';

  var TIERS = ['screaming', 'moaning', 'whispering', 'resting'];

  function clampDays(daysLeft) {
    var d = Number(daysLeft);
    if (!isFinite(d) || d < 0) return 0;
    return d;
  }

  /** Requirement 2.2–2.3: urgency tier from days-until-expiry. */
  function urgencyTier(daysLeft) {
    var d = clampDays(daysLeft);
    if (d <= 1) return 'screaming';
    if (d <= 3) return 'moaning';
    if (d <= 6) return 'whispering';
    return 'resting';
  }

  /** Urgency score in [0,1]; 1 = expires today. Monotonic non-increasing in daysLeft. */
  function urgencyScore(daysLeft) {
    var d = clampDays(daysLeft);
    if (d <= 0) return 1;
    if (d >= 14) return 0.05;
    return Math.max(0.05, 1 - d / 14);
  }

  function tierRank(tier) {
    return TIERS.indexOf(tier);
  }

  /** Requirement 2.1: most urgent first; name breaks ties deterministically. */
  function sortPantry(pantry) {
    return pantry.slice().sort(function (a, b) {
      var dd = clampDays(a.daysLeft) - clampDays(b.daysLeft);
      if (dd !== 0) return dd;
      return String(a.name).localeCompare(String(b.name));
    });
  }

  /** Property 7: matching is case/whitespace/plural-insensitive. */
  function normalizeName(name) {
    var n = String(name == null ? '' : name).trim().toLowerCase().replace(/\s+/g, ' ');
    if (n.length > 3 && n.endsWith('oes')) n = n.slice(0, -2);       // tomatoes -> tomato
    else if (n.length > 3 && n.endsWith('ies')) n = n.slice(0, -3) + 'y'; // berries -> berry
    else if (n.length > 2 && n.endsWith('s') && !n.endsWith('ss')) n = n.slice(0, -1); // eggs -> egg
    return n;
  }

  function pantryIndex(pantry) {
    var idx = {};
    pantry.forEach(function (item) {
      var key = normalizeName(item.name);
      if (!idx[key] || clampDays(item.daysLeft) < clampDays(idx[key].daysLeft)) idx[key] = item;
    });
    return idx;
  }

  /** Requirement 3.2: which of a recipe's ingredients the pantry covers. */
  function matchRecipe(recipe, pantry) {
    var idx = pantryIndex(pantry);
    var used = [];
    var missing = [];
    var urgentUsed = 0;
    recipe.ingredients.forEach(function (ing) {
      var key = normalizeName(ing);
      if (idx[key]) {
        used.push(ing);
        var tier = urgencyTier(idx[key].daysLeft);
        if (tier === 'screaming' || tier === 'moaning') urgentUsed += 1;
      } else {
        missing.push(ing);
      }
    });
    return {
      recipe: recipe,
      used: used,
      missing: missing,
      coverage: recipe.ingredients.length ? used.length / recipe.ingredients.length : 0,
      urgentUsed: urgentUsed
    };
  }

  /**
   * Requirement 3.1 + 3.4: rank by urgent ingredients used, then coverage,
   * then shorter time. Recipes using zero pantry ingredients are excluded.
   */
  function rankRecipes(recipes, pantry, options) {
    var maxMinutes = options && isFinite(options.maxMinutes) ? options.maxMinutes : Infinity;
    return recipes
      .filter(function (r) { return r.minutes <= maxMinutes; })
      .map(function (r) { return matchRecipe(r, pantry); })
      .filter(function (m) { return m.used.length > 0; })
      .sort(function (a, b) {
        if (b.urgentUsed !== a.urgentUsed) return b.urgentUsed - a.urgentUsed;
        if (b.coverage !== a.coverage) return b.coverage - a.coverage;
        if (a.recipe.minutes !== b.recipe.minutes) return a.recipe.minutes - b.recipe.minutes;
        return String(a.recipe.id).localeCompare(String(b.recipe.id));
      });
  }

  /** Requirement 4.1 / Property 5: union of missing ingredients across pinned recipes. */
  function buildShoppingList(pinnedMatches) {
    var byKey = {};
    var order = [];
    pinnedMatches.forEach(function (m) {
      m.missing.forEach(function (ing) {
        var key = normalizeName(ing);
        if (!byKey[key]) {
          byKey[key] = { name: ing, key: key, forRecipes: [] };
          order.push(byKey[key]);
        }
        if (byKey[key].forRecipes.indexOf(m.recipe.id) === -1) byKey[key].forRecipes.push(m.recipe.id);
      });
    });
    return order;
  }

  /** Estimated grams per pantry item, for the souls-saved counter. */
  var WEIGHT_GRAMS = {
    egg: 60, milk: 250, cheese: 80, butter: 50, chicken: 300, beef: 300, pork: 300,
    fish: 250, shrimp: 150, tofu: 150, rice: 200, noodle: 150, pasta: 150, bread: 120,
    potato: 150, onion: 120, garlic: 30, tomato: 130, carrot: 80, spinach: 80,
    mushroom: 80, pepper: 120, cucumber: 150, lettuce: 100, cabbage: 200, broccoli: 150,
    corn: 150, pea: 100, bean: 120, bacon: 80, ham: 100, sausage: 100, yogurt: 150,
    cream: 100, lemon: 80, apple: 150, banana: 120, herb: 20, spring_onion: 30, ginger: 30
  };

  function estimateWeight(ingredient) {
    var key = normalizeName(ingredient && ingredient.name).replace(/\s+/g, '_');
    return WEIGHT_GRAMS[key] || 100;
  }

  /**
   * Requirement 5.1–5.2 / Property 6: cooking removes the pantry items a recipe
   * uses (one pantry entry per matched ingredient name) and reports what was rescued.
   */
  function cookRecipe(pantry, recipe) {
    var wanted = {};
    recipe.ingredients.forEach(function (ing) { wanted[normalizeName(ing)] = true; });
    var rescued = [];
    var remaining = [];
    var consumed = {};
    sortPantry(pantry).forEach(function (item) {
      var key = normalizeName(item.name);
      if (wanted[key] && !consumed[key]) {
        consumed[key] = true;
        rescued.push(item);
      } else {
        remaining.push(item);
      }
    });
    var grams = rescued.reduce(function (sum, item) { return sum + estimateWeight(item); }, 0);
    return { pantry: remaining, rescued: rescued, grams: grams };
  }

  var api = {
    TIERS: TIERS,
    clampDays: clampDays,
    urgencyTier: urgencyTier,
    urgencyScore: urgencyScore,
    tierRank: tierRank,
    sortPantry: sortPantry,
    normalizeName: normalizeName,
    matchRecipe: matchRecipe,
    rankRecipes: rankRecipes,
    buildShoppingList: buildShoppingList,
    estimateWeight: estimateWeight,
    cookRecipe: cookRecipe
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  global.PantryLogic = api;
})(typeof window !== 'undefined' ? window : globalThis);
