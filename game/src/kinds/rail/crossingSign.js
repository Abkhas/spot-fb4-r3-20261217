import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../core/geometry.js';

defineDiff({
  id: 'rail.crossingSign',
  label: 'crossing signs',
  family: 'rail',
  paint(ctx, { w, h, changed }) {
    ctx.fillStyle = '#171126';
    ctx.beginPath();
    ctx.moveTo(-w / 2, h / 2);
    ctx.lineTo(w / 2, -h / 2);
    ctx.lineTo(w / 2, h / 2);
    ctx.closePath();
    ctx.fill();
    fillRoundRect(ctx, -w / 2 + 2, h / 2 - 3, w - 4, 2, 1, changed ? '#f2c14e' : '#f6e6c8');
  },
});
