# Implementation Plan — Midnight Pantry

- [x] 1. Set up project structure and spec artifacts
  - Create repo layout: `index.html`, `styles.css`, `app.js`, `logic.js`, `recipes.js`, `tests/`
  - Author `.kiro/specs/midnight-pantry/` (requirements, design, tasks) and `.kiro/steering/` docs
  - _Requirements: 7_

- [x] 2. Implement pure logic core (`logic.js`)
  - [x] 2.1 Urgency tiers and score with clamped input
    - _Requirements: 2.1–2.3_
  - [x] 2.2 Name normalization and recipe matching
    - _Requirements: 3.2_
  - [x] 2.3 Recipe ranking (urgent-used → coverage → time) and time filter
    - _Requirements: 3.1, 3.4_
  - [x] 2.4 Shopping-list merge and cook/rescue accounting
    - _Requirements: 4.1, 5.1–5.2_

- [x] 3. Write the recipe library (`recipes.js`)
  - 24 everyday recipes with spooky names, normalized ingredient vocabulary shared with quick-add chips
  - _Requirements: 3.2_

- [x] 4. Test the logic core
  - [x] 4.1 Unit tests for tier boundaries, matching, ranking order, merge, cook conservation
  - [x] 4.2 Property-style randomized checks for the seven correctness properties in design.md
  - _Requirements: 2, 3, 4, 5_

- [x] 5. Build the haunted interface (`index.html`, `styles.css`)
  - [x] 5.1 Layout: header with candle sconces, rescue banner, pantry / summon / shopping panels, souls counter
  - [x] 5.2 Candle flicker, fog layers, ember particles, urgency glow tiers, scroll-styled recipe cards
  - [x] 5.3 Reduced-motion and narrow-viewport rules
  - _Requirements: 7_

- [x] 6. Wire up application behavior (`app.js`)
  - [x] 6.1 Store, rendering, event delegation; add/remove ingredient with validation
    - _Requirements: 1_
  - [x] 6.2 Summon flow with time filter and empty states
    - _Requirements: 3.3_
  - [x] 6.3 Pin → shopping list → check-off → copy
    - _Requirements: 4_
  - [x] 6.4 Cook flow with souls-saved accounting and bat celebration
    - _Requirements: 5_
  - [x] 6.5 localStorage persistence and `?demo=1` seeding
    - _Requirements: 6_

- [ ] 7. Kiro session pass — BLOCKED at submission time (see SESSION_LOG.md): Kiro CLI account temporarily suspended by AWS from 2026-12-01 (support cases unanswered); Kiro Web sign-in completed 2026-12-04 but the Web surface requires a paid plan, not purchased. Session tasks A/B/C (recipe extension, idempotency property test, contrast fix) documented but not executed; not marked complete.
  - [ ] 7.1 Open the project in Kiro, let Kiro read the spec + steering, and have it execute remaining polish tasks from this plan — blocked (above)
  - [ ] 7.2 Use Kiro to extend the recipe library and generate additional property tests; review diffs — blocked (above)
  - [ ] 7.3 Enable the save-hook test loop and verify it fires on `logic.js` edits — hook committed (`.kiro/hooks/run-tests-on-save.json`); live firing not verified because no Kiro session could start
  - _Requirements: 4, 7_

- [ ] 8. Submission packaging
  - [x] 8.1 Public GitHub repo with MIT license, `.kiro/` committed at root, README with run/test instructions
  - [x] 8.2 GitHub Pages deployment; verify the hosted URL cold-loads and demo mode works
  - [x] 8.3 Record ≤3-minute demo video, upload publicly to YouTube
  - [x] 8.4 Devpost submission: description, Kiro usage write-up, category = Costume Contest, bonus selections — submitted 2026-12-04 20:53 Taipei (https://devpost.com/software/midnight-pantry)
  - [x] 8.5 Publish the Kiroween 2026 blog post (Blog Prize)
