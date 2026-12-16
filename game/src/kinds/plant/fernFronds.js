import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'plant.fern',
  label: 'fern fronds',
  family: 'plant',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2 + 3, h / 2 - 5, w - 6, 5, 1, '#8a5a3c');
    const fronds = changed ? 2 : 3;
    for (let i = 0; i < fronds; i += 1) {
      const x = -w / 3 + i * (w / 3);
      ctx.fillStyle = '#79c07a';
      ctx.beginPath();
      ctx.ellipse(x, h / 2 - 10, 3, 7, (i - 1) * 0.35, 0, Math.PI * 2);
      ctx.fill();
    }
  },
});
