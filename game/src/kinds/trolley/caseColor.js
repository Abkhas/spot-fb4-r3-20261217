import { defineDiff } from '../../core/registry.js';
import { fillRoundRect, strokeRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'trolley.caseColor',
  label: 'case colours',
  family: 'trolley',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 2, changed ? '#4fb3a6' : '#e8798a');
    strokeRoundRect(ctx, -w / 2, -h / 2, w, h, 2, '#171126', 1);
    fillRoundRect(ctx, -w / 4, -h / 2 - 2, w / 2, 3, 1, '#171126');
  },
});
