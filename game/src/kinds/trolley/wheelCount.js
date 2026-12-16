import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'trolley.wheels',
  label: 'trolley wheels',
  family: 'trolley',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2 + 2, w, h * 0.4, 2, '#8a5a3c');
    fillRoundRect(ctx, -w / 2 + 2, -h / 2, 2, h * 0.6, 1, '#5c3a26');
    fillRoundRect(ctx, w / 2 - 4, -h / 2, 2, h * 0.6, 1, '#5c3a26');
    ctx.fillStyle = '#2b2233';
    const wheels = changed ? 2 : 3;
    for (let i = 0; i < wheels; i += 1) {
      ctx.beginPath();
      ctx.arc(-w / 3 + (i * w) / Math.max(1, wheels - 1) * 0.66, h / 2 - 3, 3, 0, Math.PI * 2);
      ctx.fill();
    }
  },
});
