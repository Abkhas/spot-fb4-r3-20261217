import { definePainting } from '../../core/registry.js';
import { fillRoundRect, fillCircle, ellipse } from '../../geometry/index.js';

definePainting({
  id: 'things.stationCat',
  family: 'things',
  paint(ctx, { w, h, mood }) {
    fillRoundRect(ctx, -w / 2, h / 3, w, 3, 1, mood.wood);
    ellipse(ctx, 0, h / 6, w / 3, h / 5, mood.wood);
    fillCircle(ctx, w / 5, h / 8, w / 9, mood.wood);
    fillCircle(ctx, w / 5 + 3, h / 8 - 2, 1.2, mood.gold);
    fillCircle(ctx, w / 5 - 3, h / 8 - 2, 1.2, mood.gold);
    ctx.strokeStyle = mood.woodDeep;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(-w / 5, h / 5, w / 6, 0, Math.PI * 1.2);
    ctx.stroke();
  },
});
