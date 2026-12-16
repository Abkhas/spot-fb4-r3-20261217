// The station's fixed furniture: platform edge, trackbed, wall tiles, beams,
// stairs, rope. Station paintings build from these so the platform reads the
// same in every plate.

import { fillRoundRect, line, dotGrid, hatch } from '../../geometry/index.js';

export function platformEdge(ctx, w, h, mood) {
  fillRoundRect(ctx, -w / 2, h / 2 - h / 6, w, h / 6, 1, mood.molding);
  line(ctx, -w / 2, h / 2 - h / 6, w / 2, h / 2 - h / 6, mood.goldDeep, 1);
}

export function trackbed(ctx, w, h, mood) {
  hatch(ctx, -w / 2, h / 2 - h / 8, w, h / 8, mood.gravel, 5, 1);
  fillRoundRect(ctx, -w / 2, h / 2 - 2, w, 2, 1, mood.steel);
}

export function wallTiles(ctx, w, h, mood) {
  dotGrid(ctx, -w / 2 + 3, -h / 2 + 3, w - 6, h - 6, mood.tile, 7, 1.2);
}

export function beamAcross(ctx, w, mood) {
  fillRoundRect(ctx, -w / 2, 0, w, 3, 1, mood.beam);
  fillRoundRect(ctx, -w / 2, 3, w, 1, 1, mood.wallDeep);
}

export function stairSteps(ctx, w, h, mood, step = 5) {
  for (let i = 0; i < step; i += 1) {
    fillRoundRect(ctx, -w / 2 + i * (w / step / 2), h / 2 - i * 3, w / step, 2, 1, mood.wood);
  }
}

export function ropeFence(ctx, w, h, mood) {
  line(ctx, -w / 3, 0, -w / 3, -h / 3, mood.goldDeep, 2);
  line(ctx, w / 3, 0, w / 3, -h / 3, mood.goldDeep, 2);
  ctx.strokeStyle = mood.rose;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-w / 3, -h / 3 + 4);
  ctx.quadraticCurveTo(0, -h / 3 + 10, w / 3, -h / 3 + 4);
  ctx.stroke();
}
