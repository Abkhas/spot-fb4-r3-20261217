import { defineDiff } from '../../core/registry.js';
import { line } from '../../geometry/index.js';

defineDiff({
  id: 'umbrella.loop',
  label: 'luggage loops',
  family: 'umbrella',
  paint(ctx, { w, h, changed }) {
    line(ctx, 0, -h / 2, 0, h / 4, '#8a5a3c', 2);
    ctx.strokeStyle = '#f2c14e';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    if (changed) {
      ctx.moveTo(0, h / 4);
      ctx.lineTo(w / 3, h / 4);
    } else {
      ctx.arc(0, h / 3, 3, -Math.PI / 2, Math.PI * 1.5);
    }
    ctx.stroke();
  },
});
