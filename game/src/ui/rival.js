// The rival banner: a 400x60 pill under the header that states who else is on
// the clock, what they take, and when they take it next. Line 1 names the rival
// and its act; line 2 prints the consequence and the live countdown, so the
// pressure is readable without opening anything.

import { fillRoundRect, fittedText, fillCircle } from '../geometry/index.js';
import { LAYOUT, rivalOrigin } from './layout.js';
import { THEME, FONT } from './theme.js';

function countdown(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `0:${String(s).padStart(2, '0')}`;
}

export function drawRival(ctx, state) {
  const { width: w, height: h } = LAYOUT.rival;
  const { x, y } = rivalOrigin();
  const next = state.rivalNext ?? 0;
  const urgent = next <= 5;
  ctx.save();
  fillRoundRect(ctx, x, y, w, h, h / 2, THEME.ink);
  ctx.strokeStyle = urgent ? THEME.rose : THEME.goldDeep;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, h / 2);
  ctx.stroke();
  fillCircle(ctx, x + 30, y + h / 2, 16, THEME.rose);
  fittedText(ctx, 'R', x + 30, y + h / 2, 20, 16, FONT.title, THEME.ink);
  fittedText(ctx, `${state.rivalName} PUNCHES AWAY UNFOUND TICKETS`, x + 54, y + 17, 300, 11, FONT.body, THEME.gold, 'left');
  fittedText(ctx, `what she takes is gone · next in ${countdown(next)}`, x + 54, y + 38, 270, 12, FONT.mono, urgent ? THEME.rose : THEME.cream, 'left');
  fittedText(ctx, `${state.rivalFinds}/${state.diffCount}`, x + w - 14, y + h / 2, 60, 16, FONT.mono, THEME.rose, 'right');
  ctx.restore();
}
