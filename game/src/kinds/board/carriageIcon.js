import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'board.carriageIcon',
  label: 'carriage icons',
  family: 'board',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 2, '#1c1728');
    fillRoundRect(ctx, -w / 2 + 3, -h / 2 + 4, w - 6, h * 0.45, 2, '#f2c14e');
    ctx.fillStyle = '#f2c14e';
    const wheels = changed ? 2 : 3;
    for (let i = 0; i < wheels; i += 1) {
      ctx.beginPath();
      ctx.arc(-w / 4 + (i * w) / Math.max(1, wheels - 1) * 0.5, h / 2 - 4, 2, 0, Math.PI * 2);
      ctx.fill();
    }
  },
});
