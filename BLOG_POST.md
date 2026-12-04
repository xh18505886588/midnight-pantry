# Blog Post Draft — Kiroween 2026 (Blog Prize)

> Publish on a third-party platform (e.g. dev.to, Medium, Hashnode) during the submission period. Must mention it is written as part of the Kiroween 2026 hackathon. Add the published URL to the Devpost form. Finalize the Kiro-session paragraph with real details after the session.

---

# I Built a Haunted Fridge App Spec-First with Kiro — Here's What the Spec Caught

*This post was written as part of the Kiroween 2026 hackathon.*

Every fridge has a graveyard: the spinach that expired while you ordered takeout, the shrimp you swore you'd cook "tomorrow." For Kiroween 2026's Costume Contest, I built **Midnight Pantry** — a candlelit web app that ranks your fridge ingredients by expiry urgency (*Screaming*, *Moaning*, *Whispering*, *Resting*), summons recipes that rescue the most urgent ones first, and counts the "souls saved" when you cook instead of binning food.

The costume is functional: each ingredient's candle-glow intensifies with urgency, so the shelf reads at a glance. But the part I want to talk about is how it was built — spec-first, with Kiro — because the spec caught bugs that vibe coding would have shipped.

## The spec came before the code

Before writing a line of JavaScript, the project had a `.kiro/specs/midnight-pantry/` folder:

- **requirements.md** — seven user stories with acceptance criteria ("WHEN an ingredient has 0–1 days left THEN the system SHALL label it *Screaming*…").
- **design.md** — architecture (pure logic in `logic.js`, rendering in `app.js`) plus **seven correctness properties** for the ranking engine.
- **tasks.md** — the implementation plan, each task traced to requirement numbers.

Steering docs pinned the rules that usually get re-argued mid-build: "design must encode urgency, not just decorate," "all decision logic lives in `logic.js` as pure functions," "tests before commits." Those three sentences settled a dozen micro-decisions without debate.

## Property-based testing earned its keep

The design doc specified properties like:

- *Ranking soundness*: every summoned recipe uses ≥1 pantry ingredient, and a recipe rescuing more urgent ingredients never ranks below one rescuing fewer.
- *Cook conservation*: rescued ∪ remaining = original pantry, with no overlap.
- *Normalization invariance*: matching gives identical results for "Eggs", " egg ", and "EGGS".

The test suite checks each property over 500 randomized inputs. The first real failure was a gem: my plural-normalization rule protected words ending in "ss" (thinking of "glass"), so the noisy-input generator produced "herbss" and matching broke. No hand-written example would have tried that. The property did.

## The hook loop

An agent hook re-runs the suite whenever `logic.js` or `recipes.js` changes. That turns the spec's properties from documentation into a guardrail: tweak the ranking, and within seconds you know whether you broke monotonicity.

## What spec-first changed, honestly

Compared with vibe coding the same app, the spec cost maybe 40 minutes up front and saved at least two debugging sessions: the ranking order was never "whatever felt right," and the accessibility rule (urgency always in text, not just glow) was decided before the first pixel, not retrofitted. The one thing the spec didn't do was make the app pretty — that took iteration against the steering rule that spooky design must carry information.

## The session pass — an honest update

The planned final step was a Kiro session pass: Kiro reads the spec and steering docs and works the remaining tasks — extending the recipe library and adding property tests — with the save-hook re-running the suite on every edit. That session never got to run. From December 1 to submission day, the Kiro CLI returned a temporary AWS account suspension (an unusual-activity lock; two support cases filed December 1 were still unanswered at submission). On December 4 the Builder ID sign-in to Kiro Web finally completed — and Kiro Web turned out to require a paid plan, which I chose not to buy for a three-day-old account in the final hours of a hackathon.

So the session tasks (six more recipes, an idempotency property test, a contrast fix) sit in `tasks.md` marked blocked, with the full attempt log in `SESSION_LOG.md`. What shipped is what the spec process itself produced: the requirements, the seven correctness properties, the steering rules, the hook, and a 37-check suite whose property tests caught a real pluralization bug before shipping. The spec was the contract; the session that was supposed to exercise it is the one part of this build I can't claim. If the account unlocks after the deadline, task 7 is still sitting there, ready to run exactly as written.

Midnight Pantry is live and open source (MIT): [try the demo](https://xh18505886588.github.io/midnight-pantry/?demo=1), [read the code](https://github.com/xh18505886588/midnight-pantry), [watch the 2:30 demo video](https://www.youtube.com/watch?v=wxCCUbVql6M). If your fridge is haunted too, stock the shelf and summon something cursed for dinner. 🎃
