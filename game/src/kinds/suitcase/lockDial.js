import { defineDiff } from '../../core/registry.js';
import { fillRoundRect, fillCircle } from '../../geometry/index.js';

defineDiff({
  id: 'suitcase.lockDial',
  label: 'lock dials',
  family: 'suitcase',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 2, '#8a5a3c');
    fillCircle(ctx, 0, 0, Math.min(w, h) / 3, '#f2c14e');
    ctx.strokeStyle = '#171126';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(changed ? 3 : 0, changed ? -3 : -4);
    ctx.stroke();
  },
});
