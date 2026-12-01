---
inclusion: always
---

# Tech Steering — Midnight Pantry

## Stack

- Vanilla HTML/CSS/JS, no build step, no runtime dependencies. The app must run from any static host and from `file://`.
- Google Fonts is progressive enhancement only; the UI must look intentional with system fonts if the network is unavailable.

## Architecture rules

- All decision logic (urgency, matching, ranking, shopping merge, cook accounting) lives in `logic.js` as pure functions. `app.js` never re-implements a rule inline; it calls `logic.js`.
- `logic.js` must stay loadable in both the browser (global `PantryLogic`) and Node (`module.exports`) so tests run with zero setup.
- Recipe data lives only in `recipes.js`. Ingredient vocabulary in recipes must match the quick-add chips after normalization (lowercase, singular).
- State changes go through the store in `app.js` and are persisted to `localStorage` under `midnight-pantry-v1` after every mutation.

## Quality bar

- Every logic change ships with tests: unit cases for boundaries plus randomized property checks for the seven correctness properties in the design doc. `node tests/logic.test.js` must pass before any commit.
- Accessibility is not optional: real `<label>`s, visible focus, `prefers-reduced-motion` disables all ambient animation, tap targets ≥ 44px, urgency never conveyed by color/motion alone.
- No `eval`, no innerHTML with unescaped user text (escape ingredient names on render).

## Performance

- First paint must not wait on fonts or images; there are no image assets — all atmosphere is CSS/canvas-free DOM.
- Keep total JS under ~40 KB unminified; this is a demo judges open cold.
