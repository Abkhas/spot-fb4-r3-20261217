import { defineDiff } from '../../core/registry.js';
import { line } from '../../geometry/index.js';

defineDiff({
  id: 'plant.hanging',
  label: 'hanging baskets',
  family: 'plant',
  paint(ctx, { w, h, changed }) {
    line(ctx, 0, -h / 2, 0, changed ? h / 2 - 14 : h / 2 - 8, '#9aa3b5', 1);
    ctx.fillStyle = '#8a5a3c';
    ctx.beginPath();
    ctx.arc(0, changed ? h / 2 - 10 : h / 2 - 4, 6, 0, Math.PI);
    ctx.fill();
    ctx.fillStyle = '#79c07a';
    for (let i = -1; i <= 1; i += 1) {
      ctx.beginPath();
      ctx.arc(i * 4, (changed ? h / 2 - 13 : h / 2 - 7), 2.4, 0, Math.PI * 2);
      ctx.fill();
    }
  },
});
