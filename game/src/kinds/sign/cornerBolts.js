import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'sign.cornerBolts',
  label: 'sign bolts',
  family: 'sign',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 2, '#1c1728');
    fillRoundRect(ctx, -w / 3, -3, w * 0.66, 3, 1, '#f2c14e');
    ctx.fillStyle = '#9aa3b5';
    for (const [x, y] of [[-w / 2 + 2, -h / 2 + 2], [w / 2 - 2, -h / 2 + 2]]) {
      ctx.beginPath();
      ctx.arc(x, y, 1, 0, Math.PI * 2);
      ctx.fill();
    }
    if (!changed) {
      ctx.beginPath();
      ctx.arc(-w / 2 + 2, h / 2 - 2, 1, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(w / 2 - 2, h / 2 - 2, 1, 0, Math.PI * 2);
      ctx.fill();
    }
  },
});
