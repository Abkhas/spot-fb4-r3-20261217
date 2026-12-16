import { defineDiff } from '../../core/registry.js';
import { line } from '../../geometry/index.js';

defineDiff({
  id: 'lamps.cord',
  label: 'pendant cords',
  family: 'lamps',
  paint(ctx, { w, h, changed }) {
    line(ctx, 0, -h / 2, 0, changed ? h / 2 - 12 : 0, '#2b2233', 2);
    ctx.fillStyle = '#f2c14e';
    ctx.beginPath();
    ctx.arc(0, changed ? h / 2 - 10 : 2, 6, 0, Math.PI * 2);
    ctx.fill();
  },
});
