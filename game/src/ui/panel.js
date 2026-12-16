// One framed panel: the gold frame, the station scene clipped inside it, the
// slips' changed forms on the right panel, the numbered ring badges over every
// difference found, and the loupe's 2.2x circle when it is held.

import { paintScene } from '../scene/compose.js';
import { paintSlip } from '../core/engine.js';
import { slipsFor } from '../game/slips.js';
import { PANEL } from '../core/plate.js';
import { fillRoundRect, ring, fittedText, fillCircle } from '../core/geometry.js';
import { drawFrame } from './frame.js';
import { LAYOUT } from './layout.js';
import { THEME, FONT } from './theme.js';

export function drawPanel(ctx, origin, plate, side, state) {
  const { width: w, height: h } = LAYOUT.panel;
  const { x, y } = origin;
  ctx.save();
  drawFrame(ctx, x, y, w, h);
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.translate(x, y);
  paintScene(ctx, plate);
  const slips = slipsFor(plate);
  if (side === 'right') {
    for (const slip of slips) paintSlip(ctx, slip, true);
  }
  // The lamp's cool wash over the night.
  if (state.uvActive) {
    ctx.fillStyle = 'rgba(120, 90, 255, 0.22)';
    ctx.fillRect(0, 0, PANEL.width, PANEL.height);
  }
  ctx.restore();
  // Found badges sit above the clip, numbered in find order.
  for (const found of state.found) {
    const slip = slips[found.slot];
    const c = { x: x + slip.box.x + slip.box.w / 2, y: y + slip.box.y + slip.box.h / 2 };
    ring(ctx, c.x, c.y, LAYOUT.badge.radius, THEME.gold, 2);
    ring(ctx, c.x, c.y, LAYOUT.badge.radius - 2.5, THEME.goldDeep, 1);
    fillCircle(ctx, c.x, c.y, LAYOUT.badge.number + 1, THEME.ink);
    fittedText(ctx, String(found.number), c.x, c.y, 14, 10, FONT.mono, THEME.gold);
  }
  // The loupe: a magnified copy of the panel under the pointer, 2.2x.
  if (state.loupe && state.loupe.panel === sideIndex(side)) drawLoupe(ctx, origin, state.loupe);
}

function sideIndex(side) {
  return side === 'left' ? 0 : 1;
}

function drawLoupe(ctx, origin, loupe) {
  const r = 58;
  const zoom = 2.2;
  ctx.save();
  ctx.beginPath();
  ctx.arc(loupe.sx, loupe.sy, r, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = THEME.card;
  ctx.fillRect(loupe.sx - r, loupe.sy - r, r * 2, r * 2);
  ctx.translate(loupe.sx, loupe.sy);
  ctx.scale(zoom, zoom);
  ctx.translate(-(loupe.px), -(loupe.py));
  ctx.translate(origin.x, origin.y);
  paintScene(ctx, loupe.plate);
  ctx.restore();
  ring(ctx, loupe.sx, loupe.sy, r, THEME.gold, 3);
  ring(ctx, loupe.sx, loupe.sy, r - 3, THEME.goldDeep, 1);
  fillRoundRect(ctx, loupe.sx + r * 0.6, loupe.sy + r * 0.6, 8, 26, 4, THEME.goldDeep);
}
