// The hunt screen: header, both framed panels with the rival banner over their
// top edge, then the footer with the BANK / CARRY decision, the tools and the
// named log. Draws from the run and returns the panel origins input needs.

import { SCREEN, LAYOUT, panelOrigins } from './layout.js';
import { drawHeader } from './header.js';
import { drawRival } from './rival.js';
import { drawPanel } from './panel.js';
import { drawTools } from './tools.js';
import { drawBankCarry } from './bankcarry.js';
import { drawLog } from './log.js';
import { THEME, FONT } from './theme.js';
import { fittedText } from '../core/geometry.js';
import { streakMultiplier } from '../core/scoring.js';
import { diffCount } from '../game/run.js';

export function huntView(run) {
  return {
    clock: run.clock,
    plateLabel: String(run.plate + 1).padStart(4, '0'),
    streakMultiplier: streakMultiplier(run.streak),
    bestStreak: run.bestStreak,
    rivalDetail: run.rivalDetail,
    rivalFinds: run.rivalFinds,
    diffCount: diffCount(run),
    found: run.found,
    uvActive: run.uvActive > 0,
    loupe: run.loupe,
    loupeOn: run.loupeOn,
    pot: run.pot,
    streak: run.streak,
  };
}

export function drawHunt(ctx, run) {
  const state = huntView(run);
  ctx.fillStyle = THEME.cardDeep;
  ctx.fillRect(0, 0, SCREEN.width, SCREEN.height);
  drawHeader(ctx, state);
  const origins = panelOrigins();
  drawPanel(ctx, origins[0], run.plate, 'left', state);
  drawPanel(ctx, origins[1], run.plate, 'right', state);
  // The rival pill floats over the panels' top edge, so it paints after them.
  drawRival(ctx, state);
  // Footer.
  const fy = SCREEN.height - LAYOUT.footer;
  ctx.fillStyle = THEME.cardDeep;
  ctx.fillRect(0, fy, SCREEN.width, LAYOUT.footer);
  ctx.fillStyle = THEME.goldDeep;
  ctx.fillRect(0, fy, SCREEN.width, 1);
  drawBankCarry(ctx, state);
  drawTools(ctx, 24, fy + 10, state);
  drawLog(ctx, 24, fy + 52, 300, 62, run.log);
  fittedText(ctx, `ROUND ${run.round + 1}/3`, SCREEN.width - 24, fy + 20, 200, 11, FONT.mono, THEME.dim, 'right');
  fittedText(ctx, `TOTAL ${run.total + run.pot}`, SCREEN.width - 24, fy + 38, 200, 13, FONT.mono, THEME.gold, 'right');
  fittedText(ctx, 'found markers are numbered in find order', SCREEN.width - 24, fy + 60, 220, 9, FONT.body, THEME.dim, 'right');
  return origins;
}
