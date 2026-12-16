import { definePainting } from '../../core/registry.js';
import { fillRoundRect, polygon } from '../../geometry/index.js';

definePainting({
  id: 'architecture.archway',
  family: 'architecture',
  paint(ctx, { w, h, mood }) {
    ctx.fillStyle = mood.molding;
    ctx.beginPath();
    ctx.moveTo(-w / 3, h / 2);
    ctx.lineTo(-w / 3, -h / 4);
    ctx.arc(0, -h / 4, w / 3, Math.PI, 0);
    ctx.lineTo(w / 3, h / 2);
    ctx.closePath();
    ctx.fill();
    fillRoundRect(ctx, -w / 3 + 4, -h / 4, (w * 2) / 3 - 8, h / 2 + h / 4, 0, mood.ceiling);
    polygon(ctx, [[-4, -h / 2 - 1], [4, -h / 2 - 1], [3, -h / 4], [-3, -h / 4]], mood.goldDeep);
    fillRoundRect(ctx, -w / 3, h / 2 - 3, (w * 2) / 3, 3, 1, mood.woodDeep);
  },
});
