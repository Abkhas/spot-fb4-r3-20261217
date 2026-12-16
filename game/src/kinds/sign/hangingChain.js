import { defineDiff } from '../../core/registry.js';
import { line } from '../../core/geometry.js';

defineDiff({
  id: 'sign.hangingChain',
  label: 'hanging chains',
  family: 'sign',
  paint(ctx, { w, h, changed }) {
    line(ctx, -w / 3, -h / 2, -w / 3, changed ? -h / 4 : -h / 2 + 4, '#9aa3b5', 1);
    line(ctx, w / 3, -h / 2, w / 3, changed ? -h / 4 : -h / 2 + 4, '#9aa3b5', 1);
    ctx.fillStyle = '#1c1728';
    ctx.fillRect(-w / 2, changed ? -h / 4 : -h / 2 + 4, w, h / 2);
  },
});
