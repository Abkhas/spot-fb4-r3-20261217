import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../core/geometry.js';

defineDiff({
  id: 'rail.bufferPad',
  label: 'buffer pads',
  family: 'rail',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, 3, h, 1, '#5c6470');
    fillRoundRect(ctx, -w / 2 + 3, -h / 3, w / 2, h * 0.66, 2, changed ? '#f2c14e' : '#e8798a');
  },
});
