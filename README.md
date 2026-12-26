# Aurora Vale — Open World (single HTML file)

Entry for the make.fun bounty **"Make the best open world game"** ($175 prize pool).
Everything — engine, art, world — lives in one self-contained `index.html` (47 KB, zero external references). Open it in any modern browser and play; no build step, no assets, no network.

## How to play

You are a wanderer arriving in **Aurora Vale**. The 12 Aurora Crystals have scattered across the vale; gather them all and light the **Sky Shrine** on the north-east hilltop before the third dawn.

- **Move:** WASD / arrow keys (touch: left virtual joystick)
- **Sprint:** Shift (touch: RUN button) — roads give an extra speed boost
- **Talk / interact:** E (touch: ACT button)
- **Goal chain:** speak with Elder Mira → collect 12 crystals → light the shrine
- **Scoring:** crystals +100, first conversation with each NPC +25 ("kindness"), quest rewards, and a time bonus for finishing early

## The world

- **3600 × 2600 px open map** with smooth camera follow and a live minimap (crystals, NPCs, quest marker, roads, lakes)
- **Four settlements** — Willowbrook (inn, bakery, smithy), Northwatch forest outpost, Sunfield golden fields with a mill, Eastmere fishing hamlet — plus ancient ruins and the Sky Shrine
- **Biomes:** northern pine forest, central meadow, golden wheat fields (animated sway), eastern woods and hills, each with its own ground palette
- **Three lakes** with animated shorelines and sparkles; water, buildings, trees and rocks all collide
- **~1,500 pieces of scenery:** trees, pines, rocks, bushes, flowers, grass, and lamps that light the road at night
- **6 named NPCs** who wander their home areas, with multi-line dialogue and hints about crystal locations

## Systems

- **Day/night cycle** (150 s per day, 3-day limit): dawn/dusk warm washes, starfield, crescent moon, lit windows, lamp glow, player lantern
- **Weather:** clear / rain (260-drop particle rain) / mist rolling in from the lakes, changing every ~35–70 s with on-screen announcements
- **Quests & HUD:** quest tracker with progress, score, crystal counter, in-game clock, toasts, floating score popups, particle bursts
- **Start & end screens** with story intro, final stats (score / crystals / quests / journey time) and replay; win triggers an aurora-ribbon celebration at the shrine
- Depth-sorted rendering, walk-cycle animation, scarf physics on the player, vignette — all drawn procedurally on Canvas

## Tech notes

- Vanilla JS + Canvas 2D, deterministic seeded RNG so the world layout is identical every visit
- HiDPI-aware resizing; touch UI auto-appears on touch devices
- JS syntax verified with `node --check`; no external requests of any kind
