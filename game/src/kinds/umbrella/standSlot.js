import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'umbrella.slot',
  label: 'stand slots',
  family: 'umbrella',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 3, w, h * 0.8, 2, '#8a5a3c');
    fillRoundRect(ctx, -w / 3, -h / 3 - 2, 3, 4, 1, '#171126');
    if (!changed) fillRoundRect(ctx, w / 3 - 3, -h / 3 - 2, 3, 4, 1, '#171126');
  },
});
