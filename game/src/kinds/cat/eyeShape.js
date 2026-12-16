import { defineDiff } from '../../core/registry.js';
import { fillCircle, line } from '../../geometry/index.js';

defineDiff({
  id: 'cat.eyes',
  label: 'cat eyes',
  family: 'cat',
  paint(ctx, { w, h, changed }) {
    fillCircle(ctx, 0, 0, Math.min(w, h) / 3, '#d9a46a');
    if (changed) {
      line(ctx, -5, 0, -1, 0, '#171126', 1);
      line(ctx, 1, 0, 5, 0, '#171126', 1);
    } else {
      fillCircle(ctx, -3, 0, 1.8, '#79c07a');
      fillCircle(ctx, 3, 0, 1.8, '#79c07a');
      fillCircle(ctx, -3, 0, 0.7, '#171126');
      fillCircle(ctx, 3, 0, 0.7, '#171126');
    }
  },
});
