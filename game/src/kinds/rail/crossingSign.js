import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'rail.crossingSign',
  label: 'crossing signs',
  family: 'rail',
  paint(ctx, { w, h, changed }) {
    ctx.fillStyle = '#171126';
    ctx.beginPath();
    ctx.moveTo(-w / 2, h / 2);
    ctx.lineTo(w / 2, -h / 2);
    ctx.lineTo(w / 2, h / 2);
    ctx.closePath();
    ctx.fill();
    fillRoundRect(ctx, -w / 2 + 2, h / 2 - 3, w - 4, 2, 1, '#f6e6c8');
    if (changed) fillRoundRect(ctx, -w / 2 + 2, h / 2 - 6, w - 4, 2, 1, '#f2c14e');
  },
});
