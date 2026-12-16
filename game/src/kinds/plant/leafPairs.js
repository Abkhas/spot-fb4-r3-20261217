import { defineDiff } from '../../core/registry.js';
import { line } from '../../geometry/index.js';

defineDiff({
  id: 'plant.leafPairs',
  label: 'leaf pairs',
  family: 'plant',
  paint(ctx, { w, h, changed }) {
    line(ctx, 0, h / 2, 0, -h / 2 + 2, '#4f7a3a', 1.4);
    const pairs = changed ? 2 : 3;
    for (let i = 0; i < pairs; i += 1) {
      const y = h / 2 - 4 - i * 4;
      ctx.fillStyle = '#79c07a';
      ctx.beginPath();
      ctx.ellipse(-3, y, 3.2, 1.6, -0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(3, y - 1, 3.2, 1.6, 0.4, 0, Math.PI * 2);
      ctx.fill();
    }
  },
});
