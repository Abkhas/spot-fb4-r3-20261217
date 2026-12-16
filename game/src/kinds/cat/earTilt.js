import { defineDiff } from '../../core/registry.js';
import { fillCircle, polygon } from '../../geometry/index.js';

defineDiff({
  id: 'cat.ears',
  label: 'cat ears',
  family: 'cat',
  paint(ctx, { w, h, changed }) {
    fillCircle(ctx, 0, h / 4, Math.min(w, h) / 2.4, '#d9a46a');
    if (changed) {
      polygon(ctx, [[-5, -2], [-1, -6], [1, -1]], '#d9a46a');
      polygon(ctx, [[5, -2], [1, -6], [-1, -1]], '#d9a46a');
    } else {
      polygon(ctx, [[-6, -2], [-4, -8], [-1, -2]], '#d9a46a');
      polygon(ctx, [[6, -2], [4, -8], [1, -2]], '#d9a46a');
    }
  },
});
