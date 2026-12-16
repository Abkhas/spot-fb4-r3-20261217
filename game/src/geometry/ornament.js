// Ornament: the star and the four-petal corner fleur. They give the frame its
// corners and the night sky its signals without any image file.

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
