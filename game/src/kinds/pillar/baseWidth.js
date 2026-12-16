import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'pillar.baseWidth',
  label: 'pillar bases',
  family: 'pillar',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 4, -h / 2, w / 2, h - 6, 1, '#7d4f42');
    fillRoundRect(ctx, changed ? -w / 3 : -w / 2, h / 2 - 6, changed ? (w * 2) / 3 : w, 6, 1, '#5c3a3a');
  },
});
