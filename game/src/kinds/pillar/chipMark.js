import { defineDiff } from '../../core/registry.js';
import { fillRoundRect, fillCircle } from '../../geometry/index.js';

defineDiff({
  id: 'pillar.chip',
  label: 'pillar chips',
  family: 'pillar',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 3, -h / 2, w * 0.66, h, 1, '#7d4f42');
    fillCircle(ctx, changed ? w / 6 : -w / 6, h / 6, 2.2, '#4a2f44');
    fillCircle(ctx, 0, -h / 4, 1.4, '#5c3a3a');
  },
});
