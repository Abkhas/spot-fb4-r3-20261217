import { defineDiff } from '../../core/registry.js';
import { fillRoundRect, line } from '../../geometry/index.js';

defineDiff({
  id: 'pillar.clamp',
  label: 'pillar clamps',
  family: 'pillar',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 3, -h / 2, w * 0.66, h, 1, '#7d4f42');
    fillRoundRect(ctx, -w / 3 - 1, 0, w * 0.66 + 2, 3, 1, '#9aa3b5');
    line(ctx, changed ? w / 4 : -w / 4, -2, changed ? w / 4 : -w / 4, -8, '#9aa3b5', 1.4);
  },
});
