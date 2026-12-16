// Small drawing helpers shared by every painting and panel: no state, just shapes
// on a 2D context. Keeping them here means each painting file draws its own motif
// and nothing else.

export function roundRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

export function fillRoundRect(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  roundRect(ctx, x, y, w, h, r);
  ctx.fill();
}

export function strokeRoundRect(ctx, x, y, w, h, r, color, width = 1) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  roundRect(ctx, x, y, w, h, r);
  ctx.stroke();
}

export function circle(ctx, x, y, r) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
}

export function fillCircle(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  circle(ctx, x, y, r);
  ctx.fill();
}

export function ring(ctx, x, y, r, color, width = 2) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  circle(ctx, x, y, r);
  ctx.stroke();
}

export function line(ctx, x1, y1, x2, y2, color, width = 1) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function polygon(ctx, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i += 1) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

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

/** A star of `points` spikes: signal flashes, ticket punches, corner ornaments. */
export function star(ctx, x, y, r, points, color, inner = 0.45) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < points * 2; i += 1) {
    const angle = (Math.PI / points) * i - Math.PI / 2;
    const radius = i % 2 === 0 ? r : r * inner;
    const px = x + Math.cos(angle) * radius;
    const py = y + Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

/** A four-petal ornament, the frame corners' motif. */
export function cornerFleur(ctx, x, y, size, color, deep) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  for (let i = 0; i < 4; i += 1) {
    ctx.rotate(Math.PI / 2);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(size * 0.5, -size * 0.1, size * 0.8, -size * 0.5, size, 0);
    ctx.bezierCurveTo(size * 0.6, size * 0.35, size * 0.2, size * 0.25, 0, 0);
    ctx.fill();
  }
  ctx.fillStyle = deep;
  ctx.beginPath();
  ctx.arc(0, 0, size * 0.18, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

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

export const TAU = Math.PI * 2;
