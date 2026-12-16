import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../core/geometry.js';

defineDiff({
  id: 'pillar.plaque',
  label: 'pillar plaques',
  family: 'pillar',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 3, -h / 2, w * 0.66, h, 1, '#7d4f42');
    fillRoundRect(ctx, -w / 4, -4, w / 2, 8, 1, changed ? '#4fb3a6' : '#f2c14e');
  },
});
