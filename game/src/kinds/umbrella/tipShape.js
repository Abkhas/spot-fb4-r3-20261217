import { defineDiff } from '../../core/registry.js';
import { fillRoundRect, fillCircle } from '../../geometry/index.js';

defineDiff({
  id: 'umbrella.tip',
  label: 'umbrella tips',
  family: 'umbrella',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -1, 0, 2, h / 2, 1, '#9aa3b5');
    if (changed) fillCircle(ctx, 0, 0, 2, '#f2c14e');
    else {
      ctx.fillStyle = '#f2c14e';
      ctx.beginPath();
      ctx.moveTo(-2, 2);
      ctx.lineTo(2, 2);
      ctx.lineTo(0, -3);
      ctx.closePath();
      ctx.fill();
    }
  },
});
