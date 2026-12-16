import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'suitcase.handleShape',
  label: 'case handles',
  family: 'suitcase',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, 0, w, h / 2, 2, '#8a5a3c');
    if (changed) {
      ctx.strokeStyle = '#5c3a26';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 4, Math.PI, 0);
      ctx.stroke();
    } else fillRoundRect(ctx, -w / 4, -2, w / 2, 3, 1, '#5c3a26');
  },
});
