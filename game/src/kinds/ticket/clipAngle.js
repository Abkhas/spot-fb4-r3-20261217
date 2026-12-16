import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'ticket.clip',
  label: 'window clips',
  family: 'ticket',
  paint(ctx, { w, h, changed }) {
    ctx.fillStyle = '#9aa3b5';
    ctx.beginPath();
    if (changed) {
      ctx.moveTo(-w / 2, -h / 2);
      ctx.lineTo(w / 2, -h / 2);
      ctx.lineTo(-w / 2, h / 2);
    } else {
      ctx.moveTo(-w / 2, h / 2);
      ctx.lineTo(w / 2, h / 2);
      ctx.lineTo(w / 2, -h / 2);
    }
    ctx.closePath();
    ctx.fill();
    fillRoundRect(ctx, -2, -2, 4, 4, 1, '#171126');
  },
});
