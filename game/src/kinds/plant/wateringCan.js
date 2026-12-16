import { defineDiff } from '../../core/registry.js';
import { fillRoundRect, line } from '../../geometry/index.js';

defineDiff({
  id: 'plant.wateringCan',
  label: 'watering cans',
  family: 'plant',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 3, -h / 3, w * 0.6, h * 0.6, 2, '#4fb3a6');
    const dir = changed ? -1 : 1;
    line(ctx, dir * w * 0.3, 0, dir * w * 0.5, -h / 3, '#4fb3a6', 2);
  },
});
