# AIRSTRAFE — Bhop & Surf

First-person bunny-hop / surf movement game for the web (Three.js + Vite).

## Run
```
npm install
npm run dev      # local dev server
npm run build    # production build in dist/ (relative paths)
npm test         # movement physics tests
node tests/bot.test.mjs    # autopilot plays every bhop map
node tests/surf.test.mjs   # autopilot rides every surf map
```

## What's inside
- Source-style movement at 100 tick: ground friction/accel, air strafing (30u cap), auto-hop,
  step-ups, slopes, surf ramps, ladders, jump pads, boosters, sinking blocks.
- 16 hand-designed enclosed bhop maps in 4 tiers + training map, built from stage rooms
  (walls, pilasters, lamps, doorways, corner rooms, liquid pits, ladders) in 8 styles.
- 4 surf maps, a daily seeded run, and an endless mode that streams new stages forever.
- Knives (7 models) and gloves with 36 procedural skins (animated ones included), crates,
  daily missions, achievements, login streak, PB ghosts, medals (bronze/silver/gold/apex).
- CrazyGames HTML5 SDK v3 wrapper (`src/core/sdk.js`, settings in `src/config.js`).

## Assets
All third-party textures and sounds are CC0 (public domain) — see `public/assets/CREDITS.md`.
Everything else (models, skins, UI, music) is generated in code.
