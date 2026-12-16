// A kind's thumbnail: both forms side by side on a small card, the left form in
// a plain well and the changed form in a gold-rimmed one, so the codex shows what
// each kind actually changes.

import { fillRoundRect, strokeRoundRect } from '../geometry/index.js';
import { THEME } from './theme.js';

export function drawKindThumb(ctx, kind, x, y, w, h) {
  const cell = Math.min((w - 3) / 2, h);
  const forms = [
    { changed: false, x, rim: THEME.ink },
    { changed: true, x: x + cell + 3, rim: THEME.gold },
  ];
  for (const form of forms) {
    fillRoundRect(ctx, form.x, y, cell, h, 3, '#2a2036');
    ctx.save();
    ctx.beginPath();
    ctx.rect(form.x + 1, y + 1, cell - 2, h - 2);
    ctx.clip();
    ctx.translate(form.x + cell / 2, y + h / 2);
    kind.paint(ctx, { w: cell - 6, h: h - 6, changed: form.changed, flip: false, tone: 0, seed: 7 });
    ctx.restore();
    strokeRoundRect(ctx, form.x + 0.5, y + 0.5, cell - 1, h - 1, 3, form.rim, 1);
  }
}
