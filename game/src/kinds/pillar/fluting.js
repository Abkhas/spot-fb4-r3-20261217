import { defineDiff } from '../../core/registry.js';
import { fillRoundRect, hatch } from '../../geometry/index.js';

defineDiff({
  id: 'pillar.fluting',
  label: 'pillar flutes',
  family: 'pillar',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 3, -h / 2, w * 0.66, h, 1, '#7d4f42');
    hatch(ctx, -w / 3, -h / 2, w * 0.66, h, 'rgba(23, 17, 38, 0.35)', changed ? 3 : 5, 0.8);
  },
});
