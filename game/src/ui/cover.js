// The cover: the title, the mechanic in one line, and the real scale counts.
// It is also the first screenshot, so it must read at a glance.

import { fittedText, fillRoundRect, star } from '../geometry/index.js';
import { SCREEN } from './layout.js';
import { THEME, FONT } from './theme.js';
import { SCALE } from '../core/scale.js';
import { allDiffs, allPaintings } from '../core/registry.js';

export function drawCover(ctx) {
  ctx.fillStyle = THEME.cardDeep;
  ctx.fillRect(0, 0, SCREEN.width, SCREEN.height);
  // A night wash with a few gold signals.
  for (let i = 0; i < 40; i += 1) {
    const x = (i * 137) % SCREEN.width;
    const y = (i * 79) % SCREEN.height;
    star(ctx, x, y, 1.5 + (i % 3), 4, i % 4 === 0 ? THEME.gold : THEME.goldDeep);
  }
  fittedText(ctx, 'THE NIGHT TRAIN', SCREEN.width / 2, 190, 760, 64, FONT.title, THEME.cream);
  fittedText(ctx, 'SECOND TIMETABLE', SCREEN.width / 2, 240, 500, 22, FONT.body, THEME.gold);
  fittedText(ctx, 'Spot the slips between two station panels. BANK the pot, or CARRY it for 1.5x and risk the lot.', SCREEN.width / 2, 300, 820, 16, FONT.body, THEME.dim);
  const counts = [
    `${SCALE.plates.toLocaleString('en-US')} plates`,
    `${SCALE.differences.toLocaleString('en-US')} proven differences`,
    `${allDiffs().length} named kinds`,
    `${allPaintings().length} paintings`,
  ];
  fillRoundRect(ctx, SCREEN.width / 2 - 300, 340, 600, 40, 10, THEME.ink);
  fittedText(ctx, counts.join('  ·  '), SCREEN.width / 2, 360, 580, 14, FONT.mono, THEME.cream);
  fittedText(ctx, 'Press Space or click to start', SCREEN.width / 2, 430, 500, 15, FONT.body, THEME.gold);
  fittedText(ctx, 'Q UV lamp   L loupe   B bank   C carry   A atlas   K codex', SCREEN.width / 2, 470, 700, 12, FONT.mono, THEME.dim);
}
