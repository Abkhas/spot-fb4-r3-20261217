import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'bench.slats',
  label: 'bench slats',
  family: 'bench',
  paint(ctx, { w, h, changed }) {
    const slats = changed ? 2 : 3;
    for (let i = 0; i < slats; i += 1) fillRoundRect(ctx, -w / 2, -h / 2 + i * 5, w, 3, 1, '#8a5a3c');
    fillRoundRect(ctx, -w / 2 + 2, h / 2 - 3, 2, 4, 1, '#2b2233');
    fillRoundRect(ctx, w / 2 - 4, h / 2 - 3, 2, 4, 1, '#2b2233');
  },
});
