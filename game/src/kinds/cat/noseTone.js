import { defineDiff } from '../../core/registry.js';
import { ellipse, fillCircle } from '../../geometry/index.js';

defineDiff({
  id: 'cat.nose',
  label: 'cat noses',
  family: 'cat',
  paint(ctx, { w, h, changed }) {
    fillCircle(ctx, 0, 0, Math.min(w, h) / 2.6, '#d9a46a');
    ellipse(ctx, 0, 2, 2.6, 1.8, changed ? '#e8798a' : '#2a2036');
  },
});
