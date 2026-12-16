import { defineDiff } from '../../core/registry.js';
import { line } from '../../geometry/index.js';

defineDiff({
  id: 'umbrella.hook',
  label: 'handle hooks',
  family: 'umbrella',
  paint(ctx, { w, h, changed }) {
    line(ctx, 0, -h / 2, 0, h / 4, '#8a5a3c', 2);
    ctx.strokeStyle = '#8a5a3c';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(changed ? -3 : 3, h / 4, 3, changed ? Math.PI / 2 : -Math.PI / 2, changed ? Math.PI * 1.5 : Math.PI / 2, changed);
    ctx.stroke();
  },
});
