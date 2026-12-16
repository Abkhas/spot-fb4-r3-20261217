import { defineDiff } from '../../core/registry.js';
import { fillRoundRect, fillCircle } from '../../geometry/index.js';

defineDiff({
  id: 'lamps.bulb',
  label: 'bulb cages',
  family: 'lamps',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -1, -h / 2 + 8, 2, h, 1, '#2b2233');
    fillCircle(ctx, 0, -h / 2 + 8, 6, '#ffe9a8');
    ctx.strokeStyle = '#9aa3b5';
    ctx.lineWidth = 1.4;
    const bars = changed ? 2 : 4;
    for (let i = 0; i < bars; i += 1) {
      const y = -h / 2 + 4 + i * (8 / Math.max(1, bars - 1));
      ctx.beginPath();
      ctx.moveTo(-6, y);
      ctx.lineTo(6, y);
      ctx.stroke();
    }
  },
});
