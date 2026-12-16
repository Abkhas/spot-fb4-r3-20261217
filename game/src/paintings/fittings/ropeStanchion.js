import { definePainting } from '../../core/registry.js';
import { fillRoundRect, fillCircle } from '../../geometry/index.js';

definePainting({
  id: 'fittings.ropeStanchion',
  family: 'fittings',
  paint(ctx, { w, h, mood }) {
    fillRoundRect(ctx, -1.5, -h / 3, 3, h * 0.8, 1, mood.gold);
    fillRoundRect(ctx, -w / 6, h / 2 - 4, w / 3, 4, 1, mood.goldDeep);
    fillCircle(ctx, 0, -h / 3, 2.4, mood.gold);
    ctx.strokeStyle = mood.rose;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(0, -h / 3);
    ctx.quadraticCurveTo(w / 2, -h / 6, 0, 0);
    ctx.stroke();
  },
});
