---
inclusion: always
---

# Structure Steering — Midnight Pantry

```
.
├── index.html                  # layout + panels (pantry, summon, shopping, souls)
├── styles.css                  # haunted theme, flicker/fog/embers, glow tiers
├── logic.js                    # pure logic core (browser + Node)
├── recipes.js                  # recipe library data (24 recipes)
├── app.js                      # store, rendering, events, persistence, demo mode
├── tests/
│   └── logic.test.js           # Node unit + property-style tests
├── .kiro/
│   ├── specs/midnight-pantry/  # requirements.md, design.md, tasks.md
│   ├── steering/               # product.md, tech.md, structure.md
│   └── hooks/                  # agent hooks (test-on-save)
├── README.md
└── LICENSE                     # MIT
```

## Conventions

- `.kiro/` is part of the submission (Kiroween requires it at repo root). Never add it to `.gitignore`.
- File names are lowercase kebab-case. One responsibility per file; if `app.js` grows past ~600 lines, split rendering helpers into `render.js` rather than letting it sprawl.
- CSS custom properties are the single source for palette and glow intensity (`--glow` per card). No hard-coded colors outside `:root` and tier classes.
- Demo seed data lives in `app.js` (`DEMO_PANTRY`) and must span all four urgency tiers so judges see the full glow range immediately.
