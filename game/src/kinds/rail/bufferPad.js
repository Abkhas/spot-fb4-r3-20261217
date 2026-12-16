import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'rail.bufferPad',
  label: 'buffer pads',
  family: 'rail',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, 3, h, 1, '#5c6470');
    fillRoundRect(ctx, -w / 2 + 3, -h / 3, w / 2, h * 0.66, 2, '#e8798a');
    if (changed) fillRoundRect(ctx, -w / 2 + 3, -h / 3, w / 2, h * 0.22, 2, '#f2c14e');
  },
});
