import { defineDiff } from '../../core/registry.js';
import { lampPost, lampGlass, glow } from './lampShapes.js';

defineDiff({
  id: 'lamps.signal',
  label: 'signal lamps',
  family: 'lamps',
  paint(ctx, { w, h, changed }) {
    const color = '#f2c14e';
    glow(ctx, 0, -h / 2 + 6, w * 0.6, '#ffd27a');
    lampPost(ctx, w, h, '#3b2a4d', '#b5852f');
    lampGlass(ctx, 0, -h / 2 + 6, 6, '#b5852f', changed ? '#4a3a44' : '#fff2c4');
  },
});
