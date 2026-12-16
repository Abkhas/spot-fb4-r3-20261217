import { defineDiff } from '../../core/registry.js';
import { ellipse } from '../../core/geometry.js';

defineDiff({
  id: 'cat.saucer',
  label: 'milk saucers',
  family: 'cat',
  paint(ctx, { w, h, changed }) {
    ellipse(ctx, 0, 2, w / 2.2, h / 4, '#9aa3b5');
    ellipse(ctx, 0, 2, w / 2.6, h / 6, changed ? '#9aa3b5' : '#f6e6c8');
  },
});
