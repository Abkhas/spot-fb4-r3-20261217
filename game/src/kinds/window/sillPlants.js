import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'window.sillPlants',
  label: 'sill plants',
  family: 'window',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, h / 2 - 3, w, 3, 1, '#8a5a3c');
    fillRoundRect(ctx, -w / 4, h / 2 - 10, 5, 7, 1, '#b9784a');
    fillRoundRect(ctx, -w / 4 + 1, h / 2 - 14, 3, 5, 1, '#79c07a');
    if (!changed) {
      fillRoundRect(ctx, w / 4, h / 2 - 10, 5, 7, 1, '#b9784a');
      fillRoundRect(ctx, w / 4 + 1, h / 2 - 13, 3, 4, 1, '#79c07a');
    }
  },
});
