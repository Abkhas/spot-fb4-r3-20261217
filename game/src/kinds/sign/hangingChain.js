import { defineDiff } from '../../core/registry.js';
import { line } from '../../geometry/index.js';

defineDiff({
  id: 'sign.hangingChain',
  label: 'hanging chains',
  family: 'sign',
  paint(ctx, { w, h, changed }) {
    line(ctx, -w / 3, -h / 2, -w / 3, 0, '#9aa3b5', 1);
    line(ctx, w / 3, -h / 2, w / 3, 0, '#9aa3b5', 1);
    if (changed) line(ctx, -w / 3, -h / 4, w / 3, -h / 4, '#9aa3b5', 1);
    ctx.fillStyle = '#1c1728';
    ctx.fillRect(-w / 2, 0, w, h / 2);
  },
});
