import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'suitcase.stitchLine',
  label: 'case stitching',
  family: 'suitcase',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 2, '#8a5a3c');
    for (let x = -w / 2 + 2; x < w / 2 - 2; x += 3) fillRoundRect(ctx, x, changed ? h / 2 - 4 : -h / 2 + 2, 1.6, 1, 0.5, '#f6e6c8');
  },
});
