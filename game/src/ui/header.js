// The header strip: the game's name at the left, the named clock in the middle,
// the plate and streak at the right. 58px tall on the fixed 1024x640 screen.

import { fittedText, fillRoundRect } from '../geometry/index.js';
import { SCREEN, LAYOUT } from './layout.js';
import { THEME, FONT } from './theme.js';

export function drawHeader(ctx, state) {
  const h = LAYOUT.header;
  ctx.save();
  ctx.fillStyle = THEME.cardDeep;
  ctx.fillRect(0, 0, SCREEN.width, h);
  ctx.fillStyle = THEME.gold;
  ctx.fillRect(0, h - 2, SCREEN.width, 2);
  fittedText(ctx, 'THE NIGHT TRAIN', 18, h / 2 - 5, 240, 19, FONT.title, THEME.cream, 'left');
  fittedText(ctx, 'SECOND TIMETABLE', 18, h / 2 + 11, 240, 10, FONT.body, THEME.dim, 'left');
  // The named clock: a pill with its name over its time.
  const cx = SCREEN.width / 2;
  fillRoundRect(ctx, cx - 92, 8, 184, h - 18, 8, THEME.ink);
  ctx.strokeStyle = state.clock.running() ? THEME.gold : THEME.rose;
  ctx.lineWidth = 2;
  ctx.strokeRect(cx - 92, 8, 184, h - 18);
  fittedText(ctx, state.clock.name, cx, 22, 170, 10, FONT.body, THEME.dim);
  fittedText(ctx, state.clock.text(), cx, 40, 170, 22, FONT.mono, state.clock.running() ? THEME.cream : THEME.rose);
  // Right side: plate and streak.
  fittedText(ctx, `PLATE ${state.plateLabel}`, SCREEN.width - 18, 21, 220, 13, FONT.mono, THEME.cream, 'right');
  fittedText(ctx, `STREAK x${state.streakMultiplier}  BEST ${state.bestStreak}`, SCREEN.width - 18, 40, 220, 11, FONT.body, THEME.dim, 'right');
  ctx.restore();
}
