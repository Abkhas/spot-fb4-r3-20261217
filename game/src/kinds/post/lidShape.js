import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'post.lid',
  label: 'postbox lids',
  family: 'post',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, 0, w, h / 2, 2, '#e8798a');
    if (changed) fillRoundRect(ctx, -w / 2, -h / 4, w, 5, 1, '#b04a5a');
    else {
      ctx.fillStyle = '#b04a5a';
      ctx.beginPath();
      ctx.ellipse(0, 0, w / 2, h / 4, 0, Math.PI, 0);
      ctx.fill();
    }
  },
});
