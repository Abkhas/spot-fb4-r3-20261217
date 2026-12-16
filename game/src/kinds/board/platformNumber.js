import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'board.platformNum',
  label: 'platform numbers',
  family: 'board',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 2, '#1c1728');
    ctx.fillStyle = '#f2c14e';
    ctx.font = `bold ${Math.round(h * 0.7)}px monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(changed ? '3' : '8', 0, 0);
  },
});
