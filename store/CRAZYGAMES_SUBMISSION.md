# AIRSTRAFE: CrazyGames feltöltés

Minden, ami a feltöltéshez kell, ebben a mappában és a `dist/` mappában van.

| Fájl | Mire kell |
|---|---|
| `dist/` | A játék fájljai (CrazyGames SDK v3-mal). Az `index.html` a gyökérben van. |
| `store/airstrafe-crazygames.zip` | Ugyanaz, mint a `dist/` tartalma, egy zipben. Ezt töltsd fel. |
| `store/cover_16x9_1920x1080.jpg` | Landscape borító (16:9) |
| `store/cover_2x3_800x1200.jpg` | Portrait borító (2:3) |
| `store/cover_1x1_800x800.jpg` | Négyzetes borító (1:1) |
| `store/preview_16x9_1920x1080.mp4` | 20 mp-es landscape preview videó |
| `store/preview_2x3_1080x1620.mp4` | 20 mp-es portrait (2:3) preview videó |

### Ellenőrizve a CrazyGames hivatalos követelményei szerint

Forrás: docs.crazygames.com, a requirements/game-covers és a requirements/technical oldal.

| Követelmény | AIRSTRAFE |
|---|---|
| Borítók: 16:9 1920×1080, 2:3 800×1200, 1:1 800×800 | ✅ pontosan ezek a méretek |
| Borítón csak a játék címe lehet, keret nélkül | ✅ csak az "AIRSTRAFE" logó van rajta, keret nincs |
| Videó: 15–20 mp | ✅ 19,8 mp |
| Videó: max. 50 MB | ✅ 35,7 MB és 27,9 MB |
| Videó: landscape 1080p 16:9 és portrait 1080p 2:3 (mindkettő kötelező) | ✅ 1920×1080 és 1080×1620 |
| Videó: hang nélkül | ✅ nincs audio sáv |
| Videó: a statikus borító az első képkocka | ✅ a borítóval indul |
| Videó: nincs "Play Now" vagy promó szöveg, fekete sáv, egérkurzor | ✅ |
| Első letöltés ≤ 50 MB (mobil főoldalhoz ≤ 20 MB) | ✅ 17 MB összesen |
| Max. 1500 fájl, csak relatív útvonalak | ✅ 116 fájl, minden útvonal `./assets/...` |

A zip újragenerálása build után:

```
npx vite build
cd dist && zip -qr -9 ../store/airstrafe-crazygames.zip . && cd ..
```

---

## Űrlap mezők (másold be őket)

### Game name

```
AIRSTRAFE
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
AIRSTRAFE is a fast first-person bunny hop parkour game. Chain perfect hops, air strafe through tight turns and build speed across 32 handcrafted courses: open-sky worlds with cherry blossom islands, tropical lagoons, frozen peaks, desert canyons, jungle ruins, toy towns and volcanoes, plus classic enclosed bhop maps like a castle keep, an old mine, a dojo, an ice cavern and a test facility.

Start with the short training course, then take on surf ramps, launch pads, boosters, ladders, rails and falling blocks while you chase three stars and gold times on every map. Every map is open from the start, and Play takes you to the next course in order. Want pure speed? Ride the four giant surf maps: huge curving ramps and ramp-to-ramp transfers at over 2000 units per second. Want more? Try the Daily Run or see how far you get in Endless mode.

Earn chips as you play, open crates and collect 10 knife types, including a karambit, a butterfly knife, a flip knife and a kukri, with dozens of knife skins and glove designs. Every knife has its own tricks and inspect animation. The shop rotates every 4 hours with new deals.

Features:
- 32 bunny hop courses with surf sections, plus 4 giant surf maps
- Classic enclosed bhop maps and open-sky worlds
- Classic bhop movement: bunny hopping, air strafing, curving surf ramps and ramp-to-ramp transfers
- Daily Run and Endless modes
- 10 knife types, dozens of knife skins and gloves, 4 crates
- A shop with deals that rotate every 4 hours
- Every map playable from the start, no unlocking
- Full touch controls on phones and tablets
```

### Controls *

```
Keyboard and mouse:
- WASD or arrow keys: move
- Mouse: look around
- Space (hold) or mouse wheel: jump and bunny hop
- A / D + mouse in the air: air strafe to gain speed
- Left click: slash
- Right click: stab
- Q or middle click: knife trick
- F: inspect knife
- R: restart run
- C: back to last checkpoint
- Esc, P or Tab: pause

Mobile and tablet:
- Drag on the left side: move
- Drag on the right side: look around
- JUMP (hold): jump and bunny hop
- Buttons on screen: slash, stab, knife trick, inspect, checkpoint, restart, pause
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
