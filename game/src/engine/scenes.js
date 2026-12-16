// The scene painter: a plate's station plan turned into pixels. The wash comes
// first (night sky, wall band), then every painting in layer order, then a lamp
// haze so the whole night glows instead of sitting flat.

import { makeRng, int } from '../core/rng.js';
import { moodAt } from '../palette/index.js';
import { allPaintings } from '../core/registry.js';
import { PANEL } from '../core/plate.js';
import { scenePlan } from '../scene/compose.js';

export function paintScene(ctx, plate) {
  const plan = scenePlan(plate);
  const mood = moodAt(plate % 12);
  const rng = makeRng('scene-ink', plate);
  const paintings = new Map(allPaintings().map((p) => [p.id, p]));
  ctx.save();
  ctx.fillStyle = mood.ceiling;
  ctx.fillRect(0, 0, PANEL.width, PANEL.height);
  ctx.fillStyle = mood.wallDeep;
  ctx.fillRect(0, PANEL.height * 0.18, PANEL.width, PANEL.height * 0.5);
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
  const grad = ctx.createRadialGradient(PANEL.width / 2, PANEL.height * 0.3, 10, PANEL.width / 2, PANEL.height * 0.3, PANEL.width * 0.8);
  grad.addColorStop(0, 'rgba(255, 235, 190, 0.10)');
  grad.addColorStop(1, 'rgba(255, 235, 190, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, PANEL.width, PANEL.height);
  ctx.restore();
}
