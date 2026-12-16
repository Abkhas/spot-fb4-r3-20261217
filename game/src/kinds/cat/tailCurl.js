import { defineDiff } from '../../core/registry.js';
import { ellipse } from '../../geometry/index.js';

defineDiff({
  id: 'cat.tail',
  label: 'cat tails',
  family: 'cat',
  paint(ctx, { w, h, changed }) {
    ellipse(ctx, -2, h / 3, w / 2.6, h / 4, '#d9a46a');
    ctx.strokeStyle = '#d9a46a';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    if (changed) {
      ctx.moveTo(w / 3, h / 4);
      ctx.lineTo(w / 2, -h / 3);
    } else {
      ctx.moveTo(w / 3, h / 4);
      ctx.quadraticCurveTo(w / 2, 0, w / 3, -h / 3);
    }
    ctx.stroke();
  },
});
