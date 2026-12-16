// The codex: every named difference kind, grouped by family, with the family's
// count. It is the catalogue of what can slip in a plate.

import { fittedText, fillRoundRect } from '../geometry/index.js';
import { SCREEN } from './layout.js';
import { THEME, FONT } from './theme.js';
import { drawKindThumb } from './thumb.js';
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
  const cardW = 226;
  const cardH = 88;
  cols.forEach(([family, kinds], i) => {
    const col = Math.floor(i / perCol);
    const row = i % perCol;
    const x = 20 + col * (cardW + 8);
    const y = 88 + row * (cardH + 5);
    fillRoundRect(ctx, x, y, cardW, cardH, 8, THEME.ink);
    fittedText(ctx, family.toUpperCase(), x + 8, y + 12, 160, 10, FONT.title, THEME.gold, 'left');
    fittedText(ctx, `${kinds.length}`, x + cardW - 8, y + 12, 40, 9, FONT.mono, THEME.dim, 'right');
    kinds.slice(0, 4).forEach((kind, j) => {
      drawKindThumb(ctx, kind, x + 8 + j * 53, y + 20, 50, 26);
    });
    const names = kinds.slice(0, 4).map((k) => k.label).join(' · ');
    fittedText(ctx, names, x + 8, y + 58, cardW - 16, 9, FONT.body, THEME.cream, 'left');
    const rest = kinds.slice(4).map((k) => k.label).join(' · ');
    if (rest) fittedText(ctx, rest, x + 8, y + 70, cardW - 16, 9, FONT.body, THEME.dim, 'left');
    fittedText(ctx, 'left form, then changed', x + 8, y + cardH - 8, cardW - 16, 8, FONT.mono, THEME.dim, 'left');
  });

}
