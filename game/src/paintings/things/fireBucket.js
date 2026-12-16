import { definePainting } from '../../core/registry.js';
import { fillRoundRect, line } from '../../geometry/index.js';

definePainting({
  id: 'things.fireBucket',
  family: 'things',
  paint(ctx, { w, h, mood }) {
    fillRoundRect(ctx, -w / 4, 0, w / 2, h / 2, 2, mood.rose);
    fillRoundRect(ctx, -w / 4, 0, w / 2, 3, 1, mood.goldDeep);
    ctx.strokeStyle = mood.rail;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(0, 0, w / 4, Math.PI, 0);
    ctx.stroke();
    line(ctx, w / 4 + 2, -h / 3, w / 4 + 2, h / 3, mood.wood, 1.4);
    fillRoundRect(ctx, w / 4, h / 3 - 2, 5, 3, 1, mood.steel);
  },
});
