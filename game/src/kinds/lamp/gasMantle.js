import { defineDiff } from '../../core/registry.js';
import { lampPost, lampGlass, glow } from './lampShapes.js';

defineDiff({
  id: 'lamps.gas',
  label: 'gas mantles',
  family: 'lamps',
  paint(ctx, { w, h, changed }) {
    glow(ctx, 0, -h / 2 + 5, w * 0.55, '#ffcf8a');
    lampPost(ctx, w, h, '#33202f', '#b9784a', -h / 2 + 2);
    lampGlass(ctx, 0, -h / 2 + 8, changed ? 5 : 7, '#b9784a', changed ? '#f6e6c8' : '#ffe0b8');
  },
});
