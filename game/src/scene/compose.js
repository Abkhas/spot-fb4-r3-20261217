// The scene composer. A plate's station is a stack of layers: the back wall and
// roof, the mid platform, then people, things and fittings crowded along the
// floor. Which paintings appear is drawn from the plate's seed and its tier, so
// early plates show a small halt and late plates a packed terminus, while every
// plate is still dense and bright.

import { makeRng, shuffle, int, range } from '../core/rng.js';
import { moodAt } from '../palette/index.js';
import { allPaintings } from '../core/registry.js';
import { PANEL } from '../core/plate.js';

/** Three tiers by plate index: a halt, a junction, a terminus. */
export function tierOf(plate) {
  if (plate < 864) return 1;
  if (plate < 1728) return 2;
  return 3;
}

/** How many paintings each tier crowds into one panel. */
const TIER_COUNTS = {
  1: { back: 4, mid: 5, floor: 7, small: 8 },
  2: { back: 5, mid: 6, floor: 9, small: 10 },
  3: { back: 6, mid: 7, floor: 11, small: 12 },
};

/** Paintings grouped by family, so a layer picks from the families it needs. */
function byFamily() {
  const groups = new Map();
  for (const painting of allPaintings()) {
    if (!groups.has(painting.family)) groups.set(painting.family, []);
    groups.get(painting.family).push(painting);
  }
  return groups;
}

const LAYERS = {
  back: ['station', 'light'],
  mid: ['fittings', 'architecture'],
  floor: ['people', 'things'],
  small: ['things', 'fittings', 'light', 'people'],
};

/**
 * A plate's scene plan: a mood and the paintings of each layer with their boxes.
 * Pure data, so the validator can fingerprint it without a canvas.
 */
export function scenePlan(plate) {
  const rng = makeRng('scene', plate);
  const tier = tierOf(plate);
  const counts = TIER_COUNTS[tier];
  const groups = byFamily();
  const plan = [];
  const layers = [
    ['back', 0, 0.42],
    ['mid', 0.3, 0.62],
    ['floor', 0.55, 1],
    ['small', 0.35, 0.92],
  ];
  for (const [layer, top, bottom] of layers) {
    const pool = shuffle(rng, LAYERS[layer].flatMap((family) => groups.get(family) ?? []));
    const n = counts[layer];
    for (let i = 0; i < n; i += 1) {
      const painting = pool[i % pool.length];
      const w = range(rng, 34, layer === 'back' ? 120 : 76);
      const h = range(rng, 22, layer === 'back' ? 96 : 60);
      const x = range(rng, 6, PANEL.width - w - 6);
      const y = range(rng, PANEL.height * top, PANEL.height * bottom - h);
      plan.push({ id: painting.id, family: painting.family, layer, x, y, w, h });
    }
  }
  return { plate, tier, mood: moodAt(plate % 12).id, entries: plan };
}

/** Paint a plate's scene into a panel context, in layer order. */
export function paintScene(ctx, plate) {
  const plan = scenePlan(plate);
  const mood = moodAt(plate % 12);
  const rng = makeRng('scene-ink', plate);
  // The panel's own wash: a dark night behind the station.
  ctx.save();
  ctx.fillStyle = mood.ceiling;
  ctx.fillRect(0, 0, PANEL.width, PANEL.height);
  ctx.fillStyle = mood.wallDeep;
  ctx.fillRect(0, PANEL.height * 0.18, PANEL.width, PANEL.height * 0.5);
  ctx.fillStyle = mood.floorDeep;
  ctx.fillRect(0, PANEL.height * 0.62, PANEL.width, PANEL.height * 0.38);
  ctx.fillStyle = mood.floor;
  ctx.fillRect(0, PANEL.height * 0.66, PANEL.width, PANEL.height * 0.34);
  const paintings = new Map(allPaintings().map((p) => [p.id, p]));
  for (const entry of plan.entries) {
    const painting = paintings.get(entry.id);
    ctx.save();
    ctx.translate(entry.x + entry.w / 2, entry.y + entry.h / 2);
    painting.paint(ctx, {
      w: entry.w,
      h: entry.h,
      mood,
      seed: int(rng, 0, 999),
      tier: plan.tier,
    });
    ctx.restore();
  }
  // A lamp haze over everything, so the night glows.
  const grad = ctx.createRadialGradient(PANEL.width / 2, PANEL.height * 0.3, 10, PANEL.width / 2, PANEL.height * 0.3, PANEL.width * 0.8);
  grad.addColorStop(0, 'rgba(255, 235, 190, 0.10)');
  grad.addColorStop(1, 'rgba(255, 235, 190, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, PANEL.width, PANEL.height);
  ctx.restore();
}
