// The rival banner: a 400x60 pill under the header that states who else is on
// the clock and what they have found, so the hunt has a competitor with a name.

import { fillRoundRect, fittedText, fillCircle } from '../core/geometry.js';
import { LAYOUT, rivalOrigin } from './layout.js';
import { THEME, FONT } from './theme.js';

export function drawRival(ctx, state) {
  const { width: w, height: h } = LAYOUT.rival;
  const { x, y } = rivalOrigin();
  ctx.save();
  fillRoundRect(ctx, x, y, w, h, h / 2, THEME.ink);
  ctx.strokeStyle = THEME.goldDeep;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, h / 2);
  ctx.stroke();
  fillCircle(ctx, x + 30, y + h / 2, 16, THEME.rose);
  fittedText(ctx, 'R', x + 30, y + h / 2, 20, 16, FONT.title, THEME.ink);
  fittedText(ctx, 'RIVAL  MRS. HALDANE', x + 54, y + 18, 250, 12, FONT.body, THEME.gold, 'left');
  fittedText(ctx, `${state.rivalDetail}`, x + 54, y + 40, 300, 14, FONT.mono, THEME.cream, 'left');
  fittedText(ctx, `${state.rivalFinds}/${state.diffCount}`, x + w - 18, y + h / 2, 60, 18, FONT.mono, THEME.rose, 'right');
  ctx.restore();
}
