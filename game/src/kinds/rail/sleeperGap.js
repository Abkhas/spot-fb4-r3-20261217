import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'rail.sleeperGap',
  label: 'sleeper gaps',
  family: 'rail',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 1, '#3a2f3d');
    fillRoundRect(ctx, -w / 2 + 1, -2, w - 2, 4, 1, '#4a3a44');
    const sleepers = changed ? 2 : 3;
    for (let i = 0; i < sleepers; i += 1) fillRoundRect(ctx, -w / 2 + 2 + i * (w / sleepers), -3, 2, 6, 1, '#2b2233');
  },
});
