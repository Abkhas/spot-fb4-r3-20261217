import { defineDiff } from '../../core/registry.js';
import { star, fillCircle } from '../../geometry/index.js';

defineDiff({
  id: 'plant.petal',
  label: 'petal shapes',
  family: 'plant',
  paint(ctx, { w, h, changed }) {
    const r = Math.min(w, h) / 2 - 1;
    star(ctx, 0, 0, r, changed ? 6 : 5, '#e8798a', 0.55);
    fillCircle(ctx, 0, 0, r * 0.28, '#f2c14e');
  },
});
