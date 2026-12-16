// The named find log in the footer: one short line per event, newest last. A
// rival's find is struck through, because it is not yours.

import { fittedText, line } from '../geometry/index.js';
import { THEME, FONT } from './theme.js';

export function drawLog(ctx, x, y, w, h, entries) {
  fittedText(ctx, 'LOG', x, y, 40, 10, FONT.body, THEME.dim, 'left');
  const rows = Math.floor((h - 8) / 13);
  const shown = entries.slice(-rows);
  shown.forEach((entry, i) => {
    const ey = y + 12 + i * 13;
    const text = entry.text;
    fittedText(ctx, text, x, ey, w - 10, 11, entry.mono ? FONT.mono : FONT.body, entry.colour ?? THEME.cream, 'left');
    if (entry.struck) {
      const width = Math.min(w - 10, ctx.measureText(text).width + 4);
      line(ctx, x - 2, ey, x + width, ey, THEME.rose, 1.2);
    }
  });
}
