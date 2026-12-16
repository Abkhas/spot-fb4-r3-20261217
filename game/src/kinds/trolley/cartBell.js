import { defineDiff } from '../../core/registry.js';
import { fillRoundRect, fillCircle } from '../../geometry/index.js';

defineDiff({
  id: 'trolley.bell',
  label: 'cart bells',
  family: 'trolley',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, h / 2 - 4, w, 3, 1, '#5c3a26');
    ctx.fillStyle = '#f2c14e';
    ctx.beginPath();
    ctx.arc(0, h / 2 - 6, 6, Math.PI, 0);
    ctx.fill();
    if (changed) fillCircle(ctx, 0, h / 2 - 4, 1.6, '#171126');
  },
});
