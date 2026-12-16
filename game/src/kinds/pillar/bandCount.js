import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'pillar.bandCount',
  label: 'pillar bands',
  family: 'pillar',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 3, -h / 2, w * 0.66, h, 1, '#7d4f42');
    const bands = changed ? 2 : 3;
    for (let i = 0; i < bands; i += 1) fillRoundRect(ctx, -w / 3, -h / 2 + 4 + i * 6, w * 0.66, 2, 1, '#f2c14e');
  },
});
