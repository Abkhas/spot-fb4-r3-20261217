import { definePainting } from '../../core/registry.js';
import { fillRoundRect, line, fillCircle } from '../../geometry/index.js';

definePainting({
  id: 'station.queueRope',
  family: 'station',
  paint(ctx, { w, h, mood }) {
    fillRoundRect(ctx, -w / 2, -h / 2, 2, h, 1, mood.gold);
    fillRoundRect(ctx, w / 2 - 2, -h / 2, 2, h, 1, mood.gold);
    fillCircle(ctx, -w / 2 + 1, -h / 2, 1.6, mood.gold);
    fillCircle(ctx, w / 2 - 1, -h / 2, 1.6, mood.gold);
    ctx.strokeStyle = mood.rose;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-w / 2 + 1, -h / 4);
    ctx.quadraticCurveTo(0, -h / 4 + 6, w / 2 - 1, -h / 4);
    ctx.stroke();
  },
});
