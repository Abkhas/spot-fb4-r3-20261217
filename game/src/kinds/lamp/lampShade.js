import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'lamps.shade',
  label: 'lamp shades',
  family: 'lamps',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -1, -h / 2 + 10, 2, h, 1, '#2b2233');
    ctx.fillStyle = changed ? '#4fb3a6' : '#e8798a';
    ctx.beginPath();
    ctx.moveTo(-w / 2, -h / 2 + 12);
    ctx.lineTo(w / 2, -h / 2 + 12);
    ctx.lineTo(w * 0.3, -h / 2);
    ctx.lineTo(-w * 0.3, -h / 2);
    ctx.closePath();
    ctx.fill();
  },
});
