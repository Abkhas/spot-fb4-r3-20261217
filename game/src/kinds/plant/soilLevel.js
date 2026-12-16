import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'plant.soil',
  label: 'soil levels',
  family: 'plant',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2 + 2, w, h - 2, 2, '#8a5a3c');
    fillRoundRect(ctx, -w / 2 + 2, changed ? -h / 2 + 6 : -h / 2 + 3, w - 4, 4, 1, '#4a2f44');
  },
});
