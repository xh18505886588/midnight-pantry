# Requirements — Midnight Pantry

## Introduction

Midnight Pantry is a haunted-house-styled web app that fights food waste. The user lists what is in their fridge (ingredient, quantity, days until expiry). The app ranks ingredients by expiry urgency, "summons" recipes that use the most urgent ingredients first, builds a shopping list for whatever is missing, and tracks how much food was rescued from the bin. The experience is wrapped in a candlelit Halloween pantry: flickering candlelight, drifting fog, pumpkin-orange accents, and recipes presented as "cursed scrolls" that are still genuinely useful to cook from.

Target category: **Costume Contest** (haunting, polished, unforgettable UI that enhances function).

## Glossary

- **Pantry**: The user's list of fridge ingredients, each with a name, quantity, and days-until-expiry.
- **Urgency tier**: A spooky label derived from days-until-expiry: *Screaming* (0–1 days), *Moaning* (2–3 days), *Whispering* (4–6 days), *Resting* (7+ days).
- **Summoned recipe**: A recipe from the built-in library matched against the pantry, ranked by urgent ingredients used and pantry coverage.
- **Souls saved**: A running counter of ingredients rescued by cooking a summoned recipe, expressed as items and estimated weight.

## Requirements

### Requirement 1: Pantry entry

**User Story:** As a home cook, I want to quickly record what is in my fridge and when it expires, so the app can tell me what to cook first.

#### Acceptance Criteria

1. WHEN the user submits an ingredient name, quantity, and days-until-expiry THEN the system SHALL add the ingredient to the pantry and display it on the haunted shelf.
2. WHEN the user clicks a quick-add chip THEN the system SHALL prefill the ingredient name and a sensible default expiry for that ingredient.
3. WHEN an ingredient name is empty or days-until-expiry is not a non-negative number THEN the system SHALL reject the entry and show an inline hint without adding it.
4. WHEN the user removes an ingredient THEN the system SHALL delete it from the pantry and recompute all derived views.

### Requirement 2: Expiry urgency

**User Story:** As a home cook, I want to see at a glance which ingredients are about to expire, so I can rescue them before they spoil.

#### Acceptance Criteria

1. WHEN the pantry is displayed THEN the system SHALL sort ingredients by days-until-expiry ascending.
2. WHEN an ingredient has 0–1 days left THEN the system SHALL label it *Screaming* with the most intense candle-glow treatment.
3. WHEN an ingredient has 2–3 days left THEN the system SHALL label it *Moaning*; 4–6 days SHALL be *Whispering*; 7 or more days SHALL be *Resting*.
4. WHEN the pantry contains at least one *Screaming* ingredient THEN the system SHALL show a "rescue mission" banner naming the most urgent ingredient.

### Requirement 3: Recipe summoning

**User Story:** As a home cook, I want recipe ideas that use my most urgent ingredients first, so tonight's dinner doubles as a rescue mission.

#### Acceptance Criteria

1. WHEN the user summons recipes THEN the system SHALL rank built-in recipes by (a) number of *Screaming*/*Moaning* pantry ingredients used, then (b) pantry coverage percentage, then (c) shorter cooking time.
2. WHEN a recipe is displayed THEN the system SHALL show its spooky name, real dish name, cooking time, difficulty, matched ingredients, and missing ingredients.
3. WHEN no recipe uses any pantry ingredient THEN the system SHALL show an empty-state message inviting the user to add more ingredients instead of showing irrelevant recipes.
4. WHEN the user filters by maximum cooking time THEN the system SHALL only show recipes within that time.

### Requirement 4: Shopping list

**User Story:** As a home cook, I want one list of everything I'm missing for the recipes I like, so I can shop once.

#### Acceptance Criteria

1. WHEN the user pins a recipe THEN the system SHALL add that recipe's missing ingredients to the shopping list, merging duplicates.
2. WHEN the user checks off a shopping item THEN the system SHALL mark it bought and visually dim it.
3. WHEN the user copies the shopping list THEN the system SHALL place a plain-text list on the clipboard.

### Requirement 5: Cooking and souls saved

**User Story:** As a home cook, I want credit for rescuing food, so the habit sticks.

#### Acceptance Criteria

1. WHEN the user marks a recipe as cooked THEN the system SHALL remove the pantry ingredients that recipe used (matched by name) and unpin the recipe.
2. WHEN a recipe is cooked THEN the system SHALL increment the souls-saved counter by the number of rescued ingredients and add their estimated weight.
3. WHEN a recipe is cooked THEN the system SHALL celebrate with a bat-swarm animation unless the user prefers reduced motion.

### Requirement 6: Persistence and demo mode

**User Story:** As a returning user (or a hackathon judge), I want the pantry to remember itself, and to see the app alive instantly.

#### Acceptance Criteria

1. WHEN the pantry changes THEN the system SHALL persist pantry, pins, shopping checks, and souls-saved to localStorage.
2. WHEN the app loads with `?demo=1` THEN the system SHALL seed a sample pantry spanning all four urgency tiers and summon recipes immediately.
3. WHEN the app loads without saved data and without demo mode THEN the system SHALL show an inviting empty state with one-click sample data.

### Requirement 7: Haunting, polished interface

**User Story:** As a Costume Contest entrant, I want an interface judges remember, where the spooky design makes the function clearer, not noisier.

#### Acceptance Criteria

1. WHEN the app renders THEN the system SHALL present a candlelit haunted pantry: deep plum-charcoal background, flickering candle glows, drifting fog, floating embers, pumpkin-orange accents.
2. WHEN urgency increases THEN the system SHALL intensify that ingredient's glow and motion, so urgency is readable from across the room.
3. WHEN the user prefers reduced motion THEN the system SHALL disable flicker, fog drift, embers, and celebration animations while keeping all information.
4. WHEN the viewport is narrow THEN the system SHALL stack panels vertically with no horizontal scrolling and tap targets of at least 44px.
