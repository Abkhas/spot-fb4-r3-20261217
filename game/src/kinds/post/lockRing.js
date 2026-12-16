import { defineDiff } from '../../core/registry.js';
import { fillCircle, fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'post.lock',
  label: 'postbox locks',
  family: 'post',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -3, 0, 6, 5, 1, '#f2c14e');
    ctx.strokeStyle = '#f2c14e';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    if (changed) ctx.arc(3, 0, 2.4, Math.PI, Math.PI * 1.6);
    else ctx.arc(0, 0, 2.4, Math.PI, 0);
    ctx.stroke();
    fillCircle(ctx, 0, 2, 0.7, '#171126');
  },
});
