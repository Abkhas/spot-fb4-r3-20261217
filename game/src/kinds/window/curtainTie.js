import { defineDiff } from '../../core/registry.js';
import { fillRoundRect, polygon } from '../../geometry/index.js';

defineDiff({
  id: 'window.curtain',
  label: 'curtain ties',
  family: 'window',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 1, '#2b2233');
    polygon(ctx, changed ? [[w / 2, -h / 2], [0, -h / 2], [w / 2, h / 2]] : [[-w / 2, -h / 2], [0, -h / 2], [-w / 2, h / 2]], '#e8798a');
    fillRoundRect(ctx, changed ? w / 4 : -w / 4 - 1, 0, 2, 4, 1, '#f2c14e');
  },
});
