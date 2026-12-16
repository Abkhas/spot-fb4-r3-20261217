# The Night Train: Second Timetable

[![game: spot the difference](https://img.shields.io/badge/game-spot%20the%20difference-f2c14e)](https://make.fun)
[![plates: 2,592](https://img.shields.io/badge/plates-2%2C592-4fb3a6)](game/src/core/scale.js)
[![differences: 36,288 proven](https://img.shields.io/badge/differences-36%2C288%20proven-e8798a)](game/src/debug/validate.js)

A night-station spot-the-difference game. Two panels show the same crowded platform; fourteen slips hide between them. A named clock counts down, a rival hunter named Mrs. Haldane finds slips too, and every find fills a pot you must **BANK** (keep it) or **CARRY** (risk it for a 1.5x bonus on the next find, or lose it).

- 2,592 plates, each painted from its own index, 36,288 proven differences, 171 named difference kinds, 57 paintings.
- Tools: a UV lamp (reveals the slips for 4 s, costs 10 s) and a 2.2x loupe.
- Three rounds per run, each on its own plate with its own clock.

## Play

Open `game/index.html` in desktop Chrome, or serve it:

```
node serve.ts
# http://localhost:8080
```

Click the right panel on a difference to mark it. Keys: `Q` UV lamp, `L` loupe, `B` bank, `C` carry, `A` atlas, `K` codex.

## The scale is proven, not claimed

Every plate is deterministic from its index: the same seed draws the same scene, the same slips and the same kinds. The audit walks all 2,592 plates and fails on any duplicate:

```
node game/src/debug/validate.js
```

It prints `AUDIT OK` with the exact counts (2,592 plates, 36,288 differences, 171 named kinds, 0 duplicates).

## Structure

- `game/src/core/` the engine: seeded randomness, palette, plate and slip placement, scoring, fingerprinting.
- `game/src/kinds/` 171 difference kinds in 18 families, each a small file.
- `game/src/paintings/` 57 station paintings, each a small file.
- `game/src/scene/` the composer that lays a plate's paintings out by tier.
- `game/src/ui/` the screen: layout, frame, header, rival, panels, tools, BANK/CARRY, log, codex, atlas, cover.
- `game/src/debug/` the validator, the headless smoke test and the screenshot driver.

## License

MIT. See `LICENSE`.
