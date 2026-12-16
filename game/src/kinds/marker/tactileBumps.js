import { defineDiff } from '../../core/registry.js';
import { dotGrid } from '../../geometry/index.js';

defineDiff({
  id: 'marker.tactile',
  label: 'tactile bumps',
  family: 'marker',
  paint(ctx, { w, h, changed }) {
    ctx.fillStyle = '#f2c14e';
    ctx.fillRect(-w / 2, -h / 2, w, h);
    dotGrid(ctx, -w / 2 + 2, changed ? -2 : -h / 2 + 2, w - 4, h - 4, '#8a6a26', 3, changed ? 0.9 : 0.7);
  },
});
