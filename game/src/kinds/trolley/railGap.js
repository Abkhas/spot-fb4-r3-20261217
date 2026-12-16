import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'trolley.rail',
  label: 'trolley rails',
  family: 'trolley',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -1, w, 3, 1, '#9aa3b5');
    fillRoundRect(ctx, -w / 2, h / 2 - 3, w, 3, 1, '#9aa3b5');
    if (changed) fillRoundRect(ctx, w / 4, -1, 3, h, 0, '#171126');
  },
});
