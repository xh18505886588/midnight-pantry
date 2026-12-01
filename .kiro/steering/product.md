---
inclusion: always
---

# Product Steering — Midnight Pantry

Midnight Pantry fights household food waste with a haunted-house twist. The core loop:

1. The user records fridge ingredients with days-until-expiry.
2. The app ranks ingredients by expiry urgency (Screaming → Resting).
3. It summons recipes that rescue the most urgent ingredients first.
4. Missing ingredients become a shopping list; cooking a recipe "saves souls" (ingredients rescued from the bin).

## Voice and tone

- Spooky but warm. Halloween flavor in names and microcopy ("Summon a recipe", "Souls saved"), never at the expense of clarity. A first-time user must understand every control without a tutorial.
- Recipe names pair a spooky title with the real dish name, e.g. "Graveyard Fried Rice — Egg & Spring Onion Fried Rice". The joke works because the dish is real and cookable.

## Product rules

- Urgency is the product's brain: anything that hides or muddies "what expires first" is a regression.
- The spooky design must *encode* information (glow intensity = urgency), not just decorate. Costume Contest judges reward design that enhances function.
- Zero-friction for judges: no login, no backend, instant demo mode (`?demo=1`).
- Every claim in the UI must be true: coverage percentages, rescued counts, and weights are computed from real state, never faked.
