import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../core/geometry.js';

defineDiff({
  id: 'plant.potRim',
  label: 'pot rims',
  family: 'plant',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2 + 3, -h / 2 + 4, w - 6, h - 4, 2, '#8a5a3c');
    fillRoundRect(ctx, -w / 2, -h / 2 + 1, w, 4, 1, changed ? '#e8798a' : '#b9784a');
  },
});
