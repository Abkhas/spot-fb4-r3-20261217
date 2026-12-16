import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'bench.newspaper',
  label: 'newspapers',
  family: 'bench',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, h / 2 - 4, w, 3, 1, '#8a5a3c');
    fillRoundRect(ctx, -w / 3, h / 2 - 9, changed ? w / 3 : w * 0.66, 5, 1, '#f1e6d0');
  },
});
