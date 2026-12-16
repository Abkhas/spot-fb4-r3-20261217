// Texture: short hatch strokes and dot grids, for wood grain, gravel, rivets and
// embroidery. Both stay inside their box, so a painting's texture never bleeds.

/** Short hatch strokes across a box, for texture on wood, gravel or cloth. */
export function hatch(ctx, x, y, w, h, color, gap = 4, width = 1) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  for (let i = -h; i < w; i += gap) {
    const x1 = x + Math.max(0, i);
    const y1 = y + Math.max(0, -i);
    const len = Math.min(w - Math.max(0, i), h - Math.max(0, -i));
    if (len <= 0) continue;
    ctx.moveTo(x1, y1);
    ctx.lineTo(x1 + len, y1 + len);
  }
  ctx.stroke();
}

/** A grid of dots inside a box: rivets, gravel, embroidery. */
export function dotGrid(ctx, x, y, w, h, color, gap = 5, r = 0.8) {
  ctx.fillStyle = color;
  for (let gy = y; gy <= y + h; gy += gap) {
    for (let gx = x; gx <= x + w; gx += gap) {
      ctx.beginPath();
      ctx.arc(gx, gy, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}
