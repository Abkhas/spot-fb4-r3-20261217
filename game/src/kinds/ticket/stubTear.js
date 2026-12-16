import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'ticket.stub',
  label: 'torn stubs',
  family: 'ticket',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 1, '#f1e6d0');
    ctx.fillStyle = '#4a2f44';
    for (let i = 0; i < 4; i += 1) {
      ctx.beginPath();
      ctx.arc(w / 4, -h / 2 + 3 + i * 4, changed ? 1.6 : 0.8, 0, Math.PI * 2);
      ctx.fill();
    }
  },
});
