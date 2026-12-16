// The hint's mark: a large dashed circle in lavender around one unfound slip,
// drawn on both panels so the region, not the exact slip, is what you get.

export function hintCircle(ctx, x, y, radius, phase = 0) {
  ctx.save();
  ctx.setLineDash([9, 7]);
  ctx.lineDashOffset = -phase;
  ctx.strokeStyle = '#b9a2ff';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}
