import { defineDiff } from '../../core/registry.js';
import { ellipse, fillCircle } from '../../geometry/index.js';

defineDiff({
  id: 'cat.sleep',
  label: 'sleeping cats',
  family: 'cat',
  paint(ctx, { w, h, changed }) {
    ellipse(ctx, 0, h / 4, changed ? w / 2 : w / 3, h / 4, '#d9a46a');
    fillCircle(ctx, changed ? -w / 3 : -w / 4, 0, 4, '#d9a46a');
    ctx.strokeStyle = '#f6e6c8';
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    ctx.arc(changed ? -w / 3 : -w / 4, 0, 2, 0.1, Math.PI - 0.1);
    ctx.stroke();
  },
});
