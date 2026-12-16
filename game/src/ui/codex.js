// The codex: every named difference kind, grouped by family, with the family's
// count. It is the catalogue of what can slip in a plate.

import { fittedText, fillRoundRect } from '../geometry/index.js';
import { SCREEN } from './layout.js';
import { THEME, FONT } from './theme.js';
import { allDiffs } from '../core/registry.js';

export function codexGroups() {
  const groups = new Map();
  for (const kind of allDiffs()) {
    if (!groups.has(kind.family)) groups.set(kind.family, []);
    groups.get(kind.family).push(kind);
  }
  return groups;
}

export function drawCodex(ctx) {
  ctx.fillStyle = THEME.cardDeep;
  ctx.fillRect(0, 0, SCREEN.width, SCREEN.height);
  fittedText(ctx, 'CODEX', 40, 40, 300, 28, FONT.title, THEME.cream, 'left');
  const groups = codexGroups();
  fittedText(ctx, `${allDiffs().length} named kinds in ${groups.size} families`, 40, 66, 500, 12, FONT.body, THEME.dim, 'left');
  const cols = [...groups.entries()];
  const perCol = 6;
  cols.forEach(([family, kinds], i) => {
    const col = Math.floor(i / perCol);
    const row = i % perCol;
    const x = 40 + col * 240;
    const y = 96 + row * 86;
    fillRoundRect(ctx, x, y, 226, 76, 8, THEME.ink);
    fittedText(ctx, family.toUpperCase(), x + 10, y + 14, 200, 11, FONT.title, THEME.gold, 'left');
    fittedText(ctx, `${kinds.length} kinds`, x + 216, y + 14, 60, 9, FONT.mono, THEME.dim, 'right');
    const names = kinds.slice(0, 3).map((k) => k.label);
    names.forEach((name, j) => fittedText(ctx, name, x + 10, y + 32 + j * 14, 206, 10, FONT.body, THEME.cream, 'left'));
    if (kinds.length > 3) fittedText(ctx, `+${kinds.length - 3} more`, x + 216, y + 60, 60, 9, FONT.mono, THEME.dim, 'right');
  });
}
