import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'suitcase.beltBand',
  label: 'case belts',
  family: 'suitcase',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 2, '#b9784a');
    fillRoundRect(ctx, changed ? -w / 4 : 0, -h / 2, 3, h, 0, '#5c3a26');
  },
});
