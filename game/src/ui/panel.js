// One framed panel: the gold frame, the station scene clipped inside it, the
// slips' changed forms on the right panel, and the marks over both: numbered
// rings on found slips, a red x on a wrong tap, a dashed ring on a rival-stolen
// slip, the hint's dashed circle, and the loupe's 2.2x circle when held.

import { paintScene } from '../scene/compose.js';
import { paintSlip } from '../engine/index.js';
import { slipsFor } from '../game/slips.js';
import { PANEL } from '../core/plate.js';
import { fillRoundRect, ring, fittedText, fillCircle } from '../geometry/index.js';
import { drawFrame } from './frame.js';
import { LAYOUT } from './layout.js';
import { THEME, FONT } from './theme.js';
import { numberedRing, wrongCross, stolenRing, hintCircle } from './markers/index.js';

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
  if (state.uvActive) {
    ctx.fillStyle = 'rgba(120, 90, 255, 0.22)';
    ctx.fillRect(0, 0, PANEL.width, PANEL.height);
  }
  ctx.restore();
  const centre = (slot) => {
    const slip = slips[slot];
    return {
      x: x + slip.box.x + slip.box.w / 2,
      y: y + slip.box.y + slip.box.h / 2,
      r: Math.max(13, Math.max(slip.box.w, slip.box.h) * 0.62),
    };
  };
  for (const found of state.found) {
    const c = centre(found.slot);
    numberedRing(ctx, c.x, c.y, c.r, found.number, THEME.gold);
  }
  for (const slot of state.stolen ?? []) {
    const c = centre(slot);
    stolenRing(ctx, c.x, c.y, c.r);
  }
  if (state.wrongTap != null) {
    const c = { x: x + state.wrongTap.x, y: y + state.wrongTap.y };
    wrongCross(ctx, c.x, c.y, 11);
  }
  if (state.hint != null) {
    const c = centre(state.hint);
    hintCircle(ctx, c.x, c.y, c.r + 22, state.hintPhase ?? 0);
  }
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
