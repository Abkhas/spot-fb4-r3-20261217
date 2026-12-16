import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'plant.flowerCount',
  label: 'flowers',
  family: 'plant',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, h / 2 - 5, w, 5, 1, '#8a5a3c');
    const flowers = changed ? 2 : 3;
    for (let i = 0; i < flowers; i += 1) {
      ctx.fillStyle = '#e8798a';
      ctx.beginPath();
      ctx.arc(-w / 3 + (i * w) / Math.max(1, flowers - 1) * 0.66, h / 2 - 9, 3.4, 0, Math.PI * 2);
      ctx.fill();
    }
  },
});
