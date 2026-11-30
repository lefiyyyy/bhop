# Bunny Hop: CrazyGames feltöltés

Minden, ami a feltöltéshez kell, ebben a mappában és a `dist/` mappában van.

| Fájl | Mire kell |
|---|---|
| `dist/` | A játék fájljai (CrazyGames SDK v3-mal). Az `index.html` a gyökérben van. |
| `store/bunnyhop-crazygames.zip` | Ugyanaz, mint a `dist/` tartalma, egy zipben. Ezt töltsd fel. |
| `store/cover_16x9_1920x1080.jpg` | Landscape borító (16:9) |
| `store/cover_2x3_800x1200.jpg` | Portrait borító (2:3) |
| `store/cover_1x1_800x800.jpg` | Négyzetes borító (1:1) |
| `store/preview_16x9_1920x1080.mp4` | 20 mp-es landscape preview videó |
| `store/preview_2x3_1080x1620.mp4` | 20 mp-es portrait (2:3) preview videó |

### Ellenőrizve a CrazyGames hivatalos követelményei szerint

Forrás: docs.crazygames.com, a requirements/game-covers és a requirements/technical oldal.

| Követelmény | Bunny Hop |
|---|---|
| Borítók: 16:9 1920×1080, 2:3 800×1200, 1:1 800×800 | ✅ pontosan ezek a méretek |
| Borítón csak a játék címe lehet, keret nélkül | ✅ csak az "Bunny Hop" logó van rajta, keret nincs |
| Videó: 15–20 mp | ✅ 19,8 mp |
| Videó: max. 50 MB | ✅ 39 MB és 32 MB |
| Videó: landscape 1080p 16:9 és portrait 1080p 2:3 (mindkettő kötelező) | ✅ 1920×1080 és 1080×1620 |
| Videó: hang nélkül | ✅ nincs audio sáv |
| Videó: a statikus borító az első képkocka | ✅ a borítóval indul |
| Videó: nincs "Play Now" vagy promó szöveg, fekete sáv, egérkurzor | ✅ |
| Első letöltés ≤ 50 MB (mobil főoldalhoz ≤ 20 MB) | ✅ 17 MB összesen |
| Max. 1500 fájl, csak relatív útvonalak | ✅ 116 fájl, minden útvonal `./assets/...` |

A zip újragenerálása build után:

```
npx vite build
cd dist && zip -qr -9 ../store/bunnyhop-crazygames.zip . && cd ..
```

---

## Űrlap mezők (másold be őket)

### Game name

```
Bunny Hop
```

### Category *

```
Action
```

Ha nincs ilyen a listában, akkor `Casual`.

### Tags * (max. 5)

```
Parkour
Jumping
Skill
First Person
Knife
```

Ha valamelyik nincs a listában, ezek közül válassz helyette: `3D`, `Obby`, `Running`, `Free`.

### Description * (no HTML)

```
Bunny Hop is a fast first-person bhop and surf game. Chain perfect jumps, air strafe through winding courses and build insane speed across 32 handcrafted maps: floating cherry blossom islands, tropical lagoons, frozen peaks, desert canyons, jungle ruins, volcanoes and classic enclosed bhop maps like a castle keep, an old mine and a dojo.

Every room hides a surprise: flight rings that throw you across the sky, sketchy pillars, launch pads, speed boosters, falling blocks, ladders and giant surf ramps. Ride a ramp down, fly from ramp to ramp, then press jump in the gold gate to blast into the air. Four giant surf maps push you past 2000 units per second.

Earn chips, open crates and collect 10 knife types, including a karambit, a butterfly knife and a flip knife, with dozens of skins and gloves. The shop rotates every 4 hours.

Features:
- 32 bhop maps plus 4 giant surf maps, all open from the start
- Classic bhop movement: bunny hopping, air strafing and surfing
- Flight rings, launch gates, curving surf ramps and ramp-to-ramp transfers
- Daily Run and Endless modes
- 10 knife types, dozens of skins and gloves, 4 crates
- Full touch controls on phones and tablets
```

### Controls *

```
Keyboard and mouse:
- WASD or arrow keys: move
- Mouse: look around
- Space (hold) or mouse wheel: jump and bunny hop
- In the air: W follows your view, A / D carve left or right, S brakes
- A / D + mouse in the air: air strafe to gain speed
- Space in the gold gate at the end of a surf: launch into the sky
- Left click: slash, right click: stab, Q: knife trick, F: inspect
- R: restart run, C: last checkpoint, Esc / P: pause

Mobile and tablet:
- Drag on the left side: move and steer in the air
- Drag on the right side: look around
- JUMP (hold): jump and bunny hop; tap it in the gold gate to launch
- On-screen buttons: slash, stab, knife trick, inspect, checkpoint, restart, pause
```

---

## A többi kérdés a feltöltésnél

- **Orientation:** Landscape (telefonon "rotate your device" üzenetet mutat portrait módban).
- **Mobile / touch support:** Yes (teljes touch irányítás).
- **SDK:** CrazyGames HTML5 SDK v3 (benne van az `index.html`-ben).
- **Progress saving:** "Yes, using the Data Module" (a mentés a CrazyGames Data modulon át megy, localStorage tartalékkal).
- **Ads:** Basic Launch alatt nincsenek reklámok. A játék a pályák között kér midgame reklámot; Basic Launch alatt az SDK ezt kikapcsolja. A rewarded gombok el vannak rejtve (`src/config.js` → `rewardedAds: false`).
- **Multiplayer:** No.
- **Engine / technology:** HTML5 (Three.js + Vite).
- **Játék mérete:** kb. 17 MB, 116 fájl.

## Felhasznált anyagok

Minden külső anyag CC0 (zene: OpenGameArt; textúrák: ambientCG, Poly Haven). A teljes lista a `CREDITS.md` fájlban van. Nincs benne Bhop Pro, Valorant vagy CS asset vagy pálya.
