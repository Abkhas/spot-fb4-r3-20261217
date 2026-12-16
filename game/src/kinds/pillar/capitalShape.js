import { defineDiff } from '../../core/registry.js';
import { fillRoundRect, polygon } from '../../geometry/index.js';

defineDiff({
  id: 'pillar.capital',
  label: 'pillar capitals',
  family: 'pillar',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 4, -h / 2 + 6, w / 2, h - 6, 1, '#7d4f42');
    if (changed) fillRoundRect(ctx, -w / 2, -h / 2, w, 6, 1, '#b9784a');
    else polygon(ctx, [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 3, -h / 2 + 6], [-w / 3, -h / 2 + 6]], '#b9784a');
  },
});
