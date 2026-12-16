import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'trolley.handle',
  label: 'handle bars',
  family: 'trolley',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -1, -h / 2, 2, h, 1, '#5c3a26');
    fillRoundRect(ctx, -w / 2, changed ? h / 2 - 4 : -h / 2, w, 4, 2, '#f2c14e');
  },
});
