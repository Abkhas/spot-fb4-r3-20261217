import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'plant.trellis',
  label: 'trellis bars',
  family: 'plant',
  paint(ctx, { w, h, changed }) {
    const bars = changed ? 2 : 3;
    for (let i = 0; i < bars; i += 1) {
      fillRoundRect(ctx, -w / 2 + 2 + (i * (w - 4)) / Math.max(1, bars - 1), -h / 2, 2, h, 1, '#8a5a3c');
    }
    fillRoundRect(ctx, -w / 2, -h / 2 + 2, w, 2, 1, '#8a5a3c');
    fillRoundRect(ctx, -w / 2, h / 2 - 4, w, 2, 1, '#8a5a3c');
  },
});
