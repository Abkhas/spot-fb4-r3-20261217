// A whole panel: the scene, then (right panel only) every slip's changed form.
// Because both panels run the same scene first, a difference is exactly the
// pixels a kind draws and nothing else.

export function paintSlip(ctx, slip, changed) {
  const { box, kind } = slip;
  ctx.save();
  ctx.translate(box.x + box.w / 2, box.y + box.h / 2);
  if (slip.flip) ctx.scale(-1, 1);
  kind.paint(ctx, {
    w: box.w,
    h: box.h,
    changed,
    flip: slip.flip,
    tone: slip.tone,
    seed: slip.slot * 31 + box.x + box.y,
  });
  ctx.restore();
}

export function paintPanel(ctx, scene, slips, side) {
  ctx.save();
  scene(ctx);
  if (side === 'right') {
    for (const slip of slips) paintSlip(ctx, slip, true);
  }
  ctx.restore();
}
