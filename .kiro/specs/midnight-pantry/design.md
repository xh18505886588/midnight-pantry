# Design — Midnight Pantry

## Overview

Midnight Pantry is a dependency-free single-page web app (HTML + CSS + vanilla JS) so it can be hosted anywhere static — GitHub Pages for judging — with zero install friction. All state lives in the browser (`localStorage`); there is no backend, no account, and no network call at runtime, which keeps the demo bulletproof for judges.

The design separates **pure logic** (urgency tiers, recipe ranking, shopping-list merging, souls-saved accounting) into `logic.js`, which is unit- and property-tested under Node, from **rendering** in `app.js`. Recipe data lives in `recipes.js`. This split is deliberate: the ranking rules are the product's brain, and they are specified as correctness properties below so Kiro's property-based testing workflow can verify them.

## Architecture

```
index.html      — semantic layout: header (candlelit title), rescue banner,
                  pantry panel, summon panel, shopping panel, souls counter
styles.css      — haunted theme: CSS variables, candle flicker keyframes,
                  fog layers, ember particles, glow tiers, reduced-motion rules
logic.js        — pure functions (UMD-style export for browser + Node tests)
recipes.js      — built-in recipe library (data only)
app.js          — state store, rendering, event wiring, persistence, demo mode
tests/          — Node test suite for logic.js (unit + property-style checks)
```

Data flow: user events → `app.js` updates the in-memory store → derived views recomputed via `logic.js` pure functions → DOM re-rendered → store persisted to `localStorage`.

## Components and Interfaces

### logic.js (pure, tested)

- `urgencyTier(daysLeft)` → `'screaming' | 'moaning' | 'whispering' | 'resting'`
- `urgencyScore(daysLeft)` → number in [0, 1], 1 = expires today; used for glow intensity and ranking
- `sortPantry(pantry)` → pantry sorted by daysLeft asc, then name asc (stable, deterministic)
- `matchRecipe(recipe, pantryNames)` → `{ used: string[], missing: string[], coverage: number }`
- `rankRecipes(recipes, pantry, { maxMinutes })` → ranked array of `{ recipe, used, missing, coverage, urgentUsed }`; recipes using zero pantry ingredients are excluded
- `buildShoppingList(pinnedMatches)` → merged, de-duplicated missing-ingredient list with per-item recipe sources
- `cookRecipe(pantry, recipe)` → `{ pantry: remaining, rescued: ingredient[] }`
- `estimateWeight(ingredient)` → grams estimate from a lookup table with a sane default

Ingredient matching is name-normalized (lowercase, trimmed, simple singularization) so "Eggs" in the pantry matches "egg" in a recipe.

### recipes.js

24 recipes. Each: `{ id, spookyName, name, minutes, difficulty (1–3), ingredients: string[], blurb }`. Ingredient names use the same normalized vocabulary as quick-add chips so matching is reliable. Recipes are everyday dishes (omelette, fried rice, soup, pasta…) wearing Halloween names — the joke lands because the dish is real.

### app.js

- Store: `{ pantry: [], pinned: Set<recipeId>, bought: Set<item>, souls: { items: 0, grams: 0 } }`
- Rendering: template-string renderers per panel; event delegation on panels.
- Demo mode: `?demo=1` seeds 9 ingredients across all tiers, pins nothing, summons immediately.
- Persistence: `localStorage` key `midnight-pantry-v1`; demo mode does not overwrite a real saved pantry unless the store is empty.

### Visual design (Costume Contest core)

- Palette: background `#14101d` → `#1e1626` radial vignette; surface `#241a30`; ink `#f3e9d2` (candlelit parchment); accent pumpkin `#ff8c42`; ember `#ffb347`; ghost mint `#9fe8c9` for "saved" states.
- Candle flicker: two layered radial gradients with independent flicker keyframes (opacity + scale jitter), positioned as sconces left/right of the header.
- Fog: two wide, blurred gradient layers translating slowly in opposite directions at the bottom of the viewport.
- Embers: a lightweight canvas-free approach — 18 absolutely-positioned dots with CSS float animations and randomized inline custom properties.
- Urgency glow: each pantry card gets `--glow` from `urgencyScore`; box-shadow and a small flame glyph scale with it. *Screaming* cards pulse.
- Recipe cards styled as aged scrolls: parchment gradient, torn-edge mask (CSS mask with radial notches), wax-seal pin button.
- Typography: display serif ("Playfair Display" via Google Fonts with Georgia fallback) for headings; system sans for body. Fonts degrade gracefully offline.
- Reduced motion: `@media (prefers-reduced-motion: reduce)` kills flicker/fog/embers/pulse; information is never carried by motion alone (tier label + days text always present).

## Data Models

```js
Ingredient  = { id: string, name: string, qty: string, daysLeft: number }
Recipe      = { id: string, spookyName: string, name: string, minutes: number,
                difficulty: 1|2|3, ingredients: string[], blurb: string }
Match       = { recipe: Recipe, used: string[], missing: string[],
                coverage: number, urgentUsed: number }
Store       = { pantry: Ingredient[], pinned: string[], bought: string[],
                souls: { items: number, grams: number } }
```

## Correctness Properties

These are written for property-based testing; the Node suite in `tests/` checks them over generated inputs.

1. **Tier monotonicity**: for any `a < b`, `urgencyScore(a) >= urgencyScore(b)`, and tier order respects daysLeft order.
2. **Tier boundaries**: daysLeft ∈ {0,1} → screaming; {2,3} → moaning; {4,5,6} → whispering; ≥7 → resting; negative input is clamped to 0.
3. **Ranking soundness**: every ranked recipe uses ≥1 pantry ingredient; `coverage = used / recipe.ingredients.length`; a recipe using more urgent ingredients never ranks below one using fewer, all else equal.
4. **Filter respect**: with `maxMinutes = m`, every ranked recipe has `minutes <= m`.
5. **Shopping merge**: the shopping list equals the set union of missing ingredients across pinned recipes — no duplicates, nothing extra, nothing lost.
6. **Cook conservation**: after `cookRecipe`, rescued ∩ remaining = ∅, rescued ∪ remaining = original pantry (by id), and souls counters increase by exactly the rescued count/weight.
7. **Normalization**: matching is case/whitespace/plural-insensitive: `matchRecipe` gives identical results for "Eggs", " egg ", and "EGGS".

## Error Handling

- Invalid form input (empty name, negative or non-numeric days) → inline hint, no state change.
- Corrupt or absent `localStorage` → fall back to empty store; never throw on load.
- Clipboard API unavailable → shopping list falls back to a selectable textarea.
- No network dependencies at runtime; Google Fonts is progressive enhancement only.

## Testing Strategy

- `tests/logic.test.js` runs under plain Node (`node tests/logic.test.js`), no framework dependency: unit cases for boundaries + randomized property checks (seeded RNG, 500 iterations per property).
- Manual browser verification: demo mode renders all tiers, summon → pin → shop → cook loop works, persistence survives reload, reduced-motion and narrow-viewport checks.
- A Kiro agent hook (`.kiro/hooks/run-tests-on-save.json`) re-runs the Node suite whenever `logic.js` or `recipes.js` is saved during development.
