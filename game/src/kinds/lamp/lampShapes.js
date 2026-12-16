// Lamps and lights that change: one file per kind, each drawing its own form.
// Every kind paints the same shape twice: `changed: false` is the left panel's
// form, `changed: true` the right panel's. A difference is fair when both forms
// are the same object, only different.

import { line } from '../../geometry/index.js';

/** A lamp's post and cap, shared by the lamp kinds. */
export function lampPost(ctx, w, h, color, capColor, capY = -h / 2) {
  line(ctx, 0, h / 2, 0, capY + 4, color, 2);
  ctx.fillStyle = capColor;
  ctx.beginPath();
  ctx.arc(0, capY, 4, 0, Math.PI * 2);
  ctx.fill();
}

/** A round lamp glass with a lit centre. */
export function lampGlass(ctx, x, y, r, color, lit) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = lit;
  ctx.beginPath();
  ctx.arc(x, y, Math.max(1, r * 0.45), 0, Math.PI * 2);
  ctx.fill();
}

/** A little glow behind a lamp: three soft rings. */
export function glow(ctx, x, y, r, color) {
  for (let i = 3; i >= 1; i -= 1) {
    ctx.globalAlpha = 0.12 * i;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r * (i / 3), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}
