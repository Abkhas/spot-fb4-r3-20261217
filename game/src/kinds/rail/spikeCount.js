import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'rail.spike',
  label: 'rail spikes',
  family: 'rail',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -2, w, 4, 1, '#5c3a26');
    const spikes = changed ? 2 : 3;
    for (let i = 0; i < spikes; i += 1) fillRoundRect(ctx, -w / 3 + (i * w) / Math.max(1, spikes - 1), -3, 2, 6, 1, '#9aa3b5');
  },
});
