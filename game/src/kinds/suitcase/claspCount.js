import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'suitcase.claspCount',
  label: 'suitcase clasps',
  family: 'suitcase',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 2, '#b9784a');
    const clasps = changed ? 1 : 2;
    for (let i = 0; i < clasps; i += 1) fillRoundRect(ctx, -w / 4 + (i * w) / 2, -2, 4, 4, 1, '#f2c14e');
  },
});
