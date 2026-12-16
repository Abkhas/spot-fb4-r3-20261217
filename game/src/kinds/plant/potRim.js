import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'plant.potRim',
  label: 'pot rims',
  family: 'plant',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2 + 3, -h / 2 + 4, w - 6, h - 4, 2, '#8a5a3c');
    fillRoundRect(ctx, -w / 2, -h / 2 + 1, w, changed ? 6 : 3, 1, '#b9784a');
  },
});
