# 🎃 Midnight Pantry

**Your fridge is haunted by food about to expire. Rescue it — one cursed recipe at a time.**

Midnight Pantry is a haunted-house fridge companion built for **Kiroween 2026 (Costume Contest)**. You list what's in your fridge and how many days each ingredient has left. The app ranks everything by expiry urgency — *Screaming*, *Moaning*, *Whispering*, *Resting* — summons recipes that rescue the most urgent ingredients first, gathers missing ingredients into one shopping scroll, and counts the "souls saved" every time you cook instead of throwing food away.

The spooky design is functional, not decorative: each ingredient's candle-glow intensifies with its urgency, so the shelf reads at a glance from across the kitchen.

## Try it

- **Live demo:** open the GitHub Pages URL for this repo and add `?demo=1` for a pre-stocked haunted shelf.
- **Locally:** `python3 -m http.server 8000` then visit `http://localhost:8000/?demo=1` — or just open `index.html`. No build step, no dependencies, no account.

## How it works

1. **Stock the shelf** — add ingredients with quantities and days-until-expiry (or use quick-add chips).
2. **Read the glow** — ingredients sort by urgency; *Screaming* items (0–1 days left) pulse with candlelight and trigger a rescue-mission banner.
3. **Summon recipes** — 24 everyday dishes wearing Halloween names, ranked by urgent ingredients rescued → pantry coverage → cooking time. Filter by max cooking time.
4. **Pin & shop** — pinning a recipe merges its missing ingredients into one shopping scroll you can check off and copy.
5. **Cook & save souls** — cooking removes the rescued ingredients and adds their estimated weight to your souls-saved counter (with a bat-swarm celebration).

State persists in `localStorage`. `?demo=1` seeds a sample pantry spanning all four urgency tiers for instant evaluation.

## Built with Kiro (spec-driven)

This project was built spec-first with Kiro's workflow:

- **Specs** — [`.kiro/specs/midnight-pantry/`](.kiro/specs/midnight-pantry/) holds `requirements.md` (user stories + acceptance criteria), `design.md` (architecture + seven correctness properties), and `tasks.md` (the implementation plan with per-task requirement traceability).
- **Steering** — [`.kiro/steering/`](.kiro/steering/) pins product voice, tech rules (pure logic in `logic.js`, tests before commits, accessibility bar), and repo structure.
- **Hooks** — [`.kiro/hooks/run-tests-on-save.json`](.kiro/hooks/run-tests-on-save.json) re-runs the test suite whenever the logic core or recipe data changes.
- **Property-based testing** — the ranking/urgency rules are specified as seven correctness properties (monotonicity, tier boundaries, ranking soundness, filter respect, shopping-merge union, cook conservation, normalization invariance) and checked with randomized tests, not just examples.

## Architecture

```
index.html    layout: hero, rescue banner, pantry / summon / shopping panels
styles.css    candlelit theme — flicker, fog, embers, urgency glow tiers
logic.js      pure logic core (urgency, matching, ranking, merge, cook)
recipes.js    24-recipe library (spooky names, real dishes)
app.js        store, rendering, events, persistence, demo mode
tests/        Node test suite (unit + property-style randomized checks)
```

All decision rules live in `logic.js` as pure functions loadable in both browser and Node, so the exact code judges run is the code the tests verify.

## Tests

```bash
node tests/logic.test.js
```

37 checks: unit boundaries plus 500-iteration randomized property checks per property. No framework, no install.

## Accessibility

Real labels and focus states, tap targets ≥ 44px, urgency always shown as text (tier label + days left) in addition to glow, and `prefers-reduced-motion` disables flicker, fog, embers, and celebrations.

## License

MIT — see [LICENSE](LICENSE).
