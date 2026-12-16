import { defineDiff } from '../../core/registry.js';
import { star, fillCircle } from '../../geometry/index.js';

defineDiff({
  id: 'clock.gear',
  label: 'gear teeth',
  family: 'clock',
  paint(ctx, { w, h, changed }) {
    const r = Math.min(w, h) / 2 - 1;
    star(ctx, 0, 0, r, changed ? 10 : 8, '#f2c14e', 0.78);
    fillCircle(ctx, 0, 0, r * 0.3, '#171126');
  },
});
