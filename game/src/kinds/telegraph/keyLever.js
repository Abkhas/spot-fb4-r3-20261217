import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'telegraph.keyLever',
  label: 'telegraph keys',
  family: 'telegraph',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, h / 2 - 3, w, 3, 1, '#5c3a26');
    fillRoundRect(ctx, -w / 3, changed ? h / 2 - 6 : h / 2 - 9, w * 0.66, 2.5, 1, '#9aa3b5');
    fillRoundRect(ctx, w / 3 - 2, h / 2 - 4, 2, 4, 1, '#f2c14e');
  },
});
