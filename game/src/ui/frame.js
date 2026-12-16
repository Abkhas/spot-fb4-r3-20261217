// The double gold frame around each panel, with a four-petal ornament at every
// corner: an outer 5px rule, a 3px gap of card, an inner 2px rule.

import { cornerFleur } from '../geometry/index.js';
import { LAYOUT } from './layout.js';
import { THEME } from './theme.js';

export function drawFrame(ctx, x, y, w, h) {
  const { frame } = LAYOUT;
  ctx.save();
  ctx.fillStyle = THEME.card;
  ctx.fillRect(x - 10, y - 10, w + 20, h + 20);
  // Outer rule.
  ctx.strokeStyle = THEME.gold;
  ctx.lineWidth = frame.width;
  ctx.strokeRect(x - frame.width / 2, y - frame.width / 2, w + frame.width, h + frame.width);
  // Inner rule after the gap.
  const inset = frame.width + frame.gap;
  ctx.strokeStyle = THEME.goldDeep;
  ctx.lineWidth = 2;
  ctx.strokeRect(x + inset, y + inset, w - inset * 2, h - inset * 2);
  // Corner ornaments sit on the outer rule.
  const o = frame.ornament;
  for (const [cx, cy] of [[x - 2, y - 2], [x + w + 2, y - 2], [x - 2, y + h + 2], [x + w + 2, y + h + 2]]) {
    cornerFleur(ctx, cx, cy, o, THEME.gold, THEME.goldDeep);
  }
  ctx.restore();
}
