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
import { fittedText } from '../geometry/index.js';
import { streakMultiplier } from '../rules/index.js';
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
    hint: run.hint,
    hintActive: run.hintActive,
    hintStock: run.hintStock,
    hintPhase: run.hintPhase ?? 0,
    stolen: run.stolen,
    wrongTap: run.wrongTap,
    rivalName: run.rivalName,
    rivalNext: run.rivalTimer,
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
  drawLog(ctx, 24, fy + 50, 380, 64, run.log);
  fittedText(ctx, `ROUND ${run.round + 1}/3  ·  TOTAL ${run.total + run.pot}`, 600, fy + 16, 180, 11, FONT.mono, THEME.gold, 'right');
  fittedText(ctx, 'markers are numbered in find order', 600, fy + 32, 180, 9, FONT.body, THEME.dim, 'right');
  return origins;
}
