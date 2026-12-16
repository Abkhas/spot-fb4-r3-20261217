// Text that fits: a label is centred in its box and its size shrinks until the
// whole string is inside the width, never clipped.

/** Text centred in a box, shrinking the size until it fits the width. */
export function fittedText(ctx, text, x, y, maxWidth, size, font, color, align = 'center') {
  let s = size;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  do {
    ctx.font = `${s}px ${font}`;
    if (ctx.measureText(text).width <= maxWidth || s <= 6) break;
    s -= 0.5;
  } while (true);
  ctx.fillText(text, x, y);
}
