import { defineDiff } from '../../core/registry.js';
import { fillCircle } from '../../geometry/index.js';

defineDiff({
  id: 'cat.paw',
  label: 'paw prints',
  family: 'cat',
  paint(ctx, { w, h, changed }) {
    fillCircle(ctx, 0, 1, 3.4, '#f6e6c8');
    const toes = changed ? 3 : 4;
    for (let i = 0; i < toes; i += 1) {
      const a = -Math.PI / 2 + (i - (toes - 1) / 2) * 0.55;
      fillCircle(ctx, Math.cos(a) * 5, Math.sin(a) * 5, 1.5, '#f6e6c8');
    }
  },
});
