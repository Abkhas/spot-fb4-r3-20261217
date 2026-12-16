import { defineDiff } from '../../core/registry.js';
import { ellipse, fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'cat.stripes',
  label: 'cat stripes',
  family: 'cat',
  paint(ctx, { w, h, changed }) {
    ellipse(ctx, 0, h / 4, w / 2.4, h / 3, '#d9a46a');
    const bands = changed ? 2 : 3;
    for (let i = 0; i < bands; i += 1) {
      fillRoundRect(ctx, -w / 4, -h / 3 + i * 4, w / 2, 2, 1, '#8a5a3c');
    }
  },
});
