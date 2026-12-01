/**
 * Midnight Pantry — application behavior.
 * All decision rules live in logic.js (PantryLogic); this file owns state,
 * rendering, events, persistence, and demo mode only.
 */
(function () {
  'use strict';

  var L = window.PantryLogic;
  var RECIPES = window.PantryRecipes;
  var STORAGE_KEY = 'midnight-pantry-v1';

  var QUICK_ADD = [
    { name: 'Egg', days: 5 }, { name: 'Milk', days: 4 }, { name: 'Chicken', days: 2 },
    { name: 'Spinach', days: 2 }, { name: 'Tomato', days: 3 }, { name: 'Rice', days: 30 },
    { name: 'Cheese', days: 10 }, { name: 'Potato', days: 14 }, { name: 'Garlic', days: 21 },
    { name: 'Shrimp', days: 1 }, { name: 'Mushroom', days: 3 }, { name: 'Bread', days: 3 }
  ];

  var DEMO_PANTRY = [
    { name: 'Shrimp', qty: '200 g', daysLeft: 0 },
    { name: 'Spinach', qty: '1 bag', daysLeft: 1 },
    { name: 'Egg', qty: '6 pcs', daysLeft: 1 },
    { name: 'Chicken', qty: '2 breasts', daysLeft: 2 },
    { name: 'Mushroom', qty: '1 punnet', daysLeft: 3 },
    { name: 'Tomato', qty: '4 pcs', daysLeft: 4 },
    { name: 'Spring Onion', qty: '1 bunch', daysLeft: 5 },
    { name: 'Cheese', qty: '1 block', daysLeft: 9 },
    { name: 'Rice', qty: '500 g', daysLeft: 30 }
  ];

  var TIER_LABEL = { screaming: 'Screaming', moaning: 'Moaning', whispering: 'Whispering', resting: 'Resting' };
  var DIFFICULTY_LABEL = { 1: 'Easy', 2: 'Medium', 3: 'Ambitious' };

  var store = { pantry: [], pinned: [], bought: [], souls: { items: 0, grams: 0 } };
  var summoned = false;

  var $ = function (id) { return document.getElementById(id); };
  var shelfEl = $('shelf'), shelfEmptyEl = $('shelf-empty');
  var recipesEl = $('recipes'), recipesEmptyEl = $('recipes-empty');
  var shoppingEl = $('shopping'), shoppingEmptyEl = $('shopping-empty');
  var bannerEl = $('rescue-banner'), bannerTextEl = $('rescue-text');
  var soulsCountEl = $('souls-count'), soulsDetailEl = $('souls-detail');
  var copyBtn = $('copy-btn'), copyNote = $('copy-note');

  function uid() { return 'ing-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8); }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function persist() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(store)); } catch (e) { /* storage unavailable */ }
  }

  function load() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return false;
      var data = JSON.parse(raw);
      if (!data || !Array.isArray(data.pantry)) return false;
      store = {
        pantry: data.pantry,
        pinned: Array.isArray(data.pinned) ? data.pinned : [],
        bought: Array.isArray(data.bought) ? data.bought : [],
        souls: data.souls && isFinite(data.souls.items) ? data.souls : { items: 0, grams: 0 }
      };
      return true;
    } catch (e) { return false; }
  }

  function seedDemo() {
    store.pantry = DEMO_PANTRY.map(function (d) {
      return { id: uid(), name: d.name, qty: d.qty, daysLeft: d.daysLeft };
    });
    summoned = true;
  }

  // ---------- rendering ----------

  function renderSouls() {
    var n = store.souls.items;
    soulsCountEl.textContent = n + (n === 1 ? ' soul saved' : ' souls saved');
    soulsDetailEl.textContent = n === 0
      ? 'Cook a summoned recipe to rescue ingredients'
      : '≈ ' + (store.souls.grams / 1000).toFixed(1) + ' kg of food kept out of the bin';
  }

  function renderBanner() {
    var sorted = L.sortPantry(store.pantry);
    var urgent = sorted.filter(function (i) { return L.urgencyTier(i.daysLeft) === 'screaming'; });
    if (!urgent.length) { bannerEl.hidden = true; return; }
    var first = urgent[0];
    bannerTextEl.textContent = 'Rescue mission: ' + first.name + ' expires ' +
      (L.clampDays(first.daysLeft) === 0 ? 'today' : 'tomorrow') +
      (urgent.length > 1 ? ' — and ' + (urgent.length - 1) + ' more ingredient' + (urgent.length > 2 ? 's are' : ' is') + ' screaming.' : '.');
    bannerEl.hidden = false;
  }

  function renderShelf() {
    var sorted = L.sortPantry(store.pantry);
    shelfEmptyEl.hidden = sorted.length > 0;
    shelfEl.innerHTML = sorted.map(function (item) {
      var tier = L.urgencyTier(item.daysLeft);
      var glow = L.urgencyScore(item.daysLeft).toFixed(2);
      var daysText = L.clampDays(item.daysLeft) === 0 ? 'expires today' :
        L.clampDays(item.daysLeft) === 1 ? '1 day left' : L.clampDays(item.daysLeft) + ' days left';
      return '<li class="shelf-item tier-' + tier + '" style="--glow:' + glow + '">' +
        '<span class="flame-dot" aria-hidden="true"></span>' +
        '<span class="ing-main"><span class="ing-name">' + escapeHtml(item.name) + '</span>' +
        '<span class="ing-meta">' + (item.qty ? escapeHtml(item.qty) + ' · ' : '') + daysText + '</span></span>' +
        '<span class="tier-tag">' + TIER_LABEL[tier] + '</span>' +
        '<button type="button" class="remove-btn" data-remove="' + item.id + '" aria-label="Remove ' + escapeHtml(item.name) + '">×</button>' +
        '</li>';
    }).join('');
  }

  function currentMatches() {
    var filterVal = $('time-filter').value;
    var opts = filterVal ? { maxMinutes: Number(filterVal) } : {};
    return L.rankRecipes(RECIPES, store.pantry, opts);
  }

  function renderRecipes() {
    if (!summoned) {
      recipesEl.innerHTML = '';
      recipesEmptyEl.hidden = false;
      recipesEmptyEl.querySelector('p').textContent = 'No spirits answer yet. Add ingredients to the shelf, then summon.';
      return;
    }
    var matches = currentMatches();
    if (!matches.length) {
      recipesEl.innerHTML = '';
      recipesEmptyEl.hidden = false;
      recipesEmptyEl.querySelector('p').textContent = store.pantry.length
        ? 'The spirits found nothing that uses your shelf within that time. Try a longer time limit or add more ingredients.'
        : 'The shelf is empty — stock it first, then summon.';
      return;
    }
    recipesEmptyEl.hidden = true;
    recipesEl.innerHTML = matches.map(function (m) {
      var r = m.recipe;
      var pinned = store.pinned.indexOf(r.id) !== -1;
      var pct = Math.round(m.coverage * 100);
      var haveList = m.used.map(function (i) { return '<span class="have">✓ ' + escapeHtml(i) + '</span>'; }).join(' · ');
      var missList = m.missing.map(function (i) { return '<span class="missing">✗ ' + escapeHtml(i) + '</span>'; }).join(' · ');
      return '<article class="scroll-card">' +
        '<h3>' + escapeHtml(r.spookyName) + '</h3>' +
        '<p class="real-name">' + escapeHtml(r.name) + '</p>' +
        '<p class="blurb">' + escapeHtml(r.blurb) + '</p>' +
        '<div class="scroll-meta"><span>⏱ ' + r.minutes + ' min</span><span>' + DIFFICULTY_LABEL[r.difficulty] + '</span>' +
        (m.urgentUsed ? '<span class="urgent-badge">🔥 rescues ' + m.urgentUsed + ' urgent</span>' : '') + '</div>' +
        '<div><div class="coverage" role="img" aria-label="Pantry coverage ' + pct + ' percent"><div style="width:' + pct + '%"></div></div>' +
        '<span class="coverage-label">' + pct + '% from your shelf</span></div>' +
        '<p class="ing-list">' + haveList + (missList ? '<br>' + missList : '') + '</p>' +
        '<div class="scroll-actions">' +
        '<button type="button" class="btn-seal" data-pin="' + r.id + '" aria-pressed="' + pinned + '">' + (pinned ? '🕯️ Pinned' : 'Pin for shopping') + '</button>' +
        '<button type="button" class="btn-cook" data-cook="' + r.id + '">Cook it 🍳</button>' +
        '</div></article>';
    }).join('');
  }

  function renderShopping() {
    var pinnedMatches = store.pinned
      .map(function (id) {
        var recipe = RECIPES.filter(function (r) { return r.id === id; })[0];
        return recipe ? L.matchRecipe(recipe, store.pantry) : null;
      })
      .filter(Boolean);
    var list = L.buildShoppingList(pinnedMatches);
    shoppingEmptyEl.hidden = list.length > 0;
    copyBtn.hidden = list.length === 0;
    shoppingEl.innerHTML = list.map(function (item) {
      var bought = store.bought.indexOf(item.key) !== -1;
      var forNames = item.forRecipes.map(function (id) {
        var r = RECIPES.filter(function (x) { return x.id === id; })[0];
        return r ? r.spookyName : id;
      }).join(', ');
      return '<li class="' + (bought ? 'bought' : '') + '">' +
        '<input type="checkbox" data-buy="' + escapeHtml(item.key) + '" ' + (bought ? 'checked' : '') +
        ' aria-label="Mark ' + escapeHtml(item.name) + ' as bought">' +
        '<span>' + escapeHtml(item.name) + '</span>' +
        '<span class="for-recipes">for ' + escapeHtml(forNames) + '</span></li>';
    }).join('');
  }

  function renderAll() {
    renderSouls();
    renderBanner();
    renderShelf();
    renderRecipes();
    renderShopping();
  }

  // ---------- celebration ----------

  function celebrate() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var layer = $('bats');
    for (var i = 0; i < 10; i++) {
      var bat = document.createElement('span');
      bat.className = 'bat';
      bat.textContent = '🦇';
      bat.style.left = (30 + Math.random() * 40) + '%';
      bat.style.top = (55 + Math.random() * 20) + '%';
      bat.style.setProperty('--dx', (Math.random() * 40 - 20) + 'vw');
      bat.style.setProperty('--dy', (-(20 + Math.random() * 30)) + 'vh');
      bat.style.setProperty('--rot', (Math.random() * 60 - 30) + 'deg');
      layer.appendChild(bat);
      (function (el) { setTimeout(function () { el.remove(); }, 1700); })(bat);
    }
  }

  // ---------- events ----------

  $('add-form').addEventListener('submit', function (ev) {
    ev.preventDefault();
    var name = $('ing-name').value.trim();
    var qty = $('ing-qty').value.trim();
    var daysRaw = $('ing-days').value;
    var errEl = $('form-error');
    var days = Number(daysRaw);
    if (!name || daysRaw === '' || !isFinite(days) || days < 0) {
      errEl.textContent = 'Give the ingredient a name and a days-left of 0 or more — even ghosts need details.';
      errEl.hidden = false;
      return;
    }
    errEl.hidden = true;
    store.pantry.push({ id: uid(), name: name, qty: qty, daysLeft: Math.floor(days) });
    $('ing-name').value = '';
    $('ing-qty').value = '';
    $('ing-days').value = '';
    $('ing-name').focus();
    persist();
    renderAll();
  });

  $('chip-row').innerHTML = QUICK_ADD.map(function (c) {
    return '<button type="button" class="chip" data-chip="' + escapeHtml(c.name) + '" data-days="' + c.days + '">' + escapeHtml(c.name) + '</button>';
  }).join('');
  $('chip-row').addEventListener('click', function (ev) {
    var btn = ev.target.closest('[data-chip]');
    if (!btn) return;
    $('ing-name').value = btn.getAttribute('data-chip');
    $('ing-days').value = btn.getAttribute('data-days');
    $('ing-qty').focus();
  });

  shelfEl.addEventListener('click', function (ev) {
    var btn = ev.target.closest('[data-remove]');
    if (!btn) return;
    var id = btn.getAttribute('data-remove');
    store.pantry = store.pantry.filter(function (i) { return i.id !== id; });
    persist();
    renderAll();
  });

  $('seed-btn').addEventListener('click', function () {
    seedDemo();
    persist();
    renderAll();
  });

  $('summon-btn').addEventListener('click', function () {
    summoned = true;
    renderRecipes();
  });
  $('time-filter').addEventListener('change', function () {
    if (summoned) renderRecipes();
  });

  recipesEl.addEventListener('click', function (ev) {
    var pinBtn = ev.target.closest('[data-pin]');
    var cookBtn = ev.target.closest('[data-cook]');
    if (pinBtn) {
      var id = pinBtn.getAttribute('data-pin');
      var idx = store.pinned.indexOf(id);
      if (idx === -1) store.pinned.push(id); else store.pinned.splice(idx, 1);
      persist();
      renderRecipes();
      renderShopping();
    }
    if (cookBtn) {
      var recipeId = cookBtn.getAttribute('data-cook');
      var recipe = RECIPES.filter(function (r) { return r.id === recipeId; })[0];
      if (!recipe) return;
      var result = L.cookRecipe(store.pantry, recipe);
      store.pantry = result.pantry;
      store.souls.items += result.rescued.length;
      store.souls.grams += result.grams;
      store.pinned = store.pinned.filter(function (p) { return p !== recipeId; });
      persist();
      renderAll();
      celebrate();
    }
  });

  shoppingEl.addEventListener('change', function (ev) {
    var box = ev.target.closest('[data-buy]');
    if (!box) return;
    var key = box.getAttribute('data-buy');
    var idx = store.bought.indexOf(key);
    if (box.checked && idx === -1) store.bought.push(key);
    if (!box.checked && idx !== -1) store.bought.splice(idx, 1);
    persist();
    renderShopping();
  });

  copyBtn.addEventListener('click', function () {
    var pinnedMatches = store.pinned
      .map(function (id) {
        var recipe = RECIPES.filter(function (r) { return r.id === id; })[0];
        return recipe ? L.matchRecipe(recipe, store.pantry) : null;
      })
      .filter(Boolean);
    var list = L.buildShoppingList(pinnedMatches);
    var text = 'Midnight Pantry shopping list:\n' + list.map(function (i) { return '- ' + i.name; }).join('\n');
    function done() {
      copyNote.hidden = false;
      setTimeout(function () { copyNote.hidden = true; }, 2500);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text); done(); });
    } else {
      fallbackCopy(text);
      done();
    }
  });

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) { /* clipboard unavailable */ }
    ta.remove();
  }

  $('reset-btn').addEventListener('click', function (ev) {
    ev.preventDefault();
    store = { pantry: [], pinned: [], bought: [], souls: { items: 0, grams: 0 } };
    summoned = false;
    persist();
    renderAll();
  });

  // ---------- atmosphere ----------

  (function makeEmbers() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var layer = $('embers');
    for (var i = 0; i < 18; i++) {
      var e = document.createElement('span');
      e.className = 'ember';
      e.style.left = Math.random() * 100 + '%';
      e.style.animationDuration = (7 + Math.random() * 9) + 's';
      e.style.animationDelay = (Math.random() * 10) + 's';
      var s = 3 + Math.random() * 4;
      e.style.width = s + 'px';
      e.style.height = s + 'px';
      layer.appendChild(e);
    }
  })();

  // ---------- init ----------

  var isDemo = /[?&]demo=1\b/.test(window.location.search);
  var hadSaved = load();
  if (isDemo && (!hadSaved || store.pantry.length === 0)) {
    seedDemo();
    persist();
  } else if (isDemo) {
    summoned = true;
  }
  renderAll();
})();
