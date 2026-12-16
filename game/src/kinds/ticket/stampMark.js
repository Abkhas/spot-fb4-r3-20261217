import { defineDiff } from '../../core/registry.js';
import { strokeRoundRect, fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'ticket.stamp',
  label: 'stamp marks',
  family: 'ticket',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 1, '#f1e6d0');
    if (changed) {
      ctx.strokeStyle = '#e8798a';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(0, 0, 4, 0, Math.PI * 2);
      ctx.stroke();
    } else strokeRoundRect(ctx, -4, -4, 8, 8, 1, '#e8798a', 1.4);
  },
});
