# Devpost Submission Draft — Midnight Pantry (Kiroween 2026)

> Fill into the Devpost form. Category: **Costume Contest**. Bonus selections: **Best Demo** (automatic consideration), **Blog Prize** (add blog URL once published), Social Blitz optional (needs a social post starting with #KiroweenHackathon26). Best Startup Project: only tick if we decide to present YiBei Studio as the startup with LinkedIn + website.

## Project title

Midnight Pantry

## Tagline

Your fridge is haunted by food about to expire — rescue it, one cursed recipe at a time.

## About the project

### Inspiration

A third of household food waste happens because something at the back of the fridge quietly expired while we cooked something else. Existing "what's in my fridge" apps treat ingredients as a flat list. We wanted the opposite: an app where *urgency is the interface*. Midnight Pantry turns expiry dates into a haunted shelf — ingredients glow like candles, the most desperate ones pulse and scream, and dinner becomes a rescue mission. The Halloween costume isn't decoration; it's the data visualization.

### What it does

- **The Haunted Shelf** — add fridge ingredients with quantities and days-until-expiry. Each gets an urgency tier — *Screaming* (0–1 days), *Moaning* (2–3), *Whispering* (4–6), *Resting* (7+) — rendered as candle-glow intensity plus a text label, sorted most-urgent first. A rescue-mission banner calls out anything expiring today.
- **Summon a Recipe** — 24 everyday dishes wearing Halloween names (Graveyard Fried Rice, Witch's Cauldron Omelette, Midnight Ramen…), ranked by how many urgent ingredients they rescue, then pantry coverage, then cooking time. Each cursed scroll shows matched vs. missing ingredients and a coverage bar. Filter by max cooking time.
- **The Shopping Scroll** — pin recipes and their missing ingredients merge into one de-duplicated shopping list with per-item recipe attribution, check-offs, and copy-to-clipboard.
- **Souls saved** — cooking a recipe removes the rescued ingredients and adds their estimated weight to a running counter, celebrated with a bat swarm. The habit loop is the point: rescue, cook, repeat.
- **Judge-friendly** — no login, no backend, instant `?demo=1` mode with a pre-stocked shelf spanning all four tiers, state persisted in `localStorage`, full keyboard/screen-reader labeling, and `prefers-reduced-motion` support that stills the candles without hiding information.

### How we built it

Spec-driven, with Kiro. Before any code, we wrote the full spec in `.kiro/specs/midnight-pantry/`: `requirements.md` (7 user stories with acceptance criteria), `design.md` (architecture plus seven correctness properties for the ranking engine), and `tasks.md` (implementation plan with requirement traceability per task). Steering docs in `.kiro/steering/` pinned the product voice ("spooky but warm; design must encode urgency"), tech rules (all decision logic as pure functions in `logic.js`, tests before commits), and repo structure.

The app itself is dependency-free vanilla HTML/CSS/JS so judges can open it anywhere static with zero install. All decision rules — urgency tiers, ingredient matching with name normalization, recipe ranking, shopping-list merging, cook accounting — live in `logic.js` as pure functions loadable in both browser and Node. The atmosphere (candle flicker, drifting fog, floating embers, urgency glow) is pure CSS; there are no image assets to fail loading.

The build was structured spec-first in Kiro's format before implementation: requirements, design with seven correctness properties, and a traceable task plan live in `.kiro/specs/midnight-pantry/`, with steering docs in `.kiro/steering/` and a save-hook that re-runs the test suite. A live Kiro session pass (Kiro reading the spec to extend the recipe library and add property tests under the save-hook) was attempted repeatedly from 2026-12-01 to 2026-12-04 but could not complete: the Kiro CLI returned a temporary AWS account suspension (unusual-activity lock; support cases filed 2026-12-01, still unanswered at submission), and after a successful Builder ID sign-in on 2026-12-04, Kiro Web itself was gated behind a paid plan, which we chose not to purchase for a three-day-old account mid-competition. The shipped app, its 37-check suite, and the property tests described below are exactly what the repository contains; nothing in this write-up claims session results that did not happen. The full attempt log is in `SESSION_LOG.md` in the repo.

### Challenges we ran into

- **Ranking that feels right**: "most urgent first" sounds simple until ties pile up. We specified the order formally (urgent-used → coverage → time → id) as a correctness property and let randomized tests hunt for counterexamples.
- **Ingredient matching**: real users type "Eggs", " egg ", "EGGS". Normalization (case, whitespace, simple singularization) is specified as Property 7 and tested for invariance across noisy inputs.
- **Spooky but readable**: early glow experiments made *Resting* items invisible. The fix was a design rule now in steering: motion and glow may amplify urgency, but the tier label and days-left text always carry the same information.
- **Zero-dependency discipline**: no framework, no build step, no runtime network calls — every feature had to earn its place in ~40 KB of JS.

### Accomplishments that we're proud of

- The glow *is* the data: urgency you can read across the kitchen, with text parity for accessibility.
- A logic core verified by 37 checks, including 500-iteration randomized property tests for all seven correctness properties — the exact code judges run is the code the tests verify.
- A complete loop (stock → summon → pin → shop → cook → souls saved) that works cold from a static URL, plus a demo mode that shows the whole story in one click.
- An interface judges will remember: candlelit hero, fog, embers, parchment scroll cards — all CSS, all in service of the function.

### What we learned

- Spec-first development pays off most in the boring places: writing the ranking rules as properties *before* coding turned "does this feel right?" arguments into testable statements.
- Steering docs are force multipliers for consistency — the "design must encode urgency" rule settled a dozen micro-decisions without re-debate.
- Property-based testing catches a different class of bug than examples: our first P7 failure was a pluralization edge ("herbs" → "herbss") no hand-written case would have tried.

### What's next for Midnight Pantry

- Photo-to-pantry: snap your fridge, get a stocked shelf (vision model + expiry estimation).
- Barcode/receipt import for quantities and purchase dates.
- A "rescue streak" and weekly waste report, plus shareable shopping scrolls for households.
- More recipe packs (seasonal hauntings) and dietary filters.

## Built with

Kiro (spec-driven development), HTML5, CSS3 (custom properties, keyframe atmosphere), vanilla JavaScript, Node.js (test suite), GitHub Pages.

## Try it out

- Live app: https://xh18505886588.github.io/midnight-pantry/?demo=1
- Code: https://github.com/xh18505886588/midnight-pantry

## How Kiro was used (Kiroween write-up)

**Spec-driven development.** We structured the build as a Kiro spec before writing code: `requirements.md` with EARS-style acceptance criteria, `design.md` with architecture and seven correctness properties, and `tasks.md` breaking implementation into traceable tasks. Compared with vibe coding, the spec gave every later decision a reference point — when ranking order was disputed, the property settled it; when the UI risked becoming decoration, the steering rule ("design must encode urgency") settled it.

**Steering docs.** Three steering files shaped every generation: product (voice, the urgency-is-the-interface rule), tech (pure-logic architecture, tests-before-commits, accessibility bar), and structure (repo layout, `.kiro/` committed at root). The tech steering rule that all decision logic must live in `logic.js` as pure functions is why the test suite can verify the shipped code directly.

**Agent hooks.** A save-hook (`.kiro/hooks/run-tests-on-save.json`) re-runs the Node suite whenever `logic.js` or `recipes.js` changes, turning the correctness properties into a continuous guardrail during development.

**Property-based testing.** The design doc specifies seven properties (tier monotonicity and boundaries, ranking soundness, filter respect, shopping-merge union, cook conservation, normalization invariance). The suite checks each over 500 randomized inputs with a seeded RNG. PBT caught a real bug examples missed: plural normalization for s-ending ingredients ("herbs").

**Kiro surfaces & session notes.** Spec-driven development artifacts (requirements, design, tasks), steering docs, and the test-on-save hook were authored in Kiro's project format and committed at the repository root. The CLI was installed and signed in on 2026-12-01 and used for session attempts through 2026-12-04; every attempt returned the same temporary AWS suspension, and two AWS support cases (filed 2026-12-01) were still unanswered at submission. Kiro Web sign-in via AWS Builder ID completed on 2026-12-04, but the Web surface requires a paid plan (Pro and above), so no Web session could start on the Free plan. No MCP servers, powers, or custom agents were used. Concrete before/after from the spec process itself: the ranking order was disputed during design and settled by Property 3; the plural-normalization bug ("herbs" → "herbss") was caught by the 500-iteration property test for Property 7 and fixed before shipping. The planned session extension — six more recipes, one idempotency property test, one contrast fix — is documented in `tasks.md` task 7 and `SESSION_LOG.md` as blocked, not silently dropped.

## Testing instructions for judges

1. Open the live app link (demo mode pre-stocks the shelf and summons recipes immediately).
2. Notice the rescue banner and the glowing *Screaming* ingredients (Shrimp, Egg, Spinach).
3. Pin "Midnight Ramen" — the Shopping Scroll gains "noodle". Check it off.
4. Click "Cook it" — the shelf shrinks, souls saved jumps, bats fly.
5. Add your own ingredient with 0 days left and watch it jump to the top of the shelf and re-rank the recipes.
6. Reload the page — everything persists. Try the ≤15 min filter. Toggle your OS reduced-motion setting to see the candles still.
