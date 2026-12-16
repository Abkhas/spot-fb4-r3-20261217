import { defineDiff } from '../../core/registry.js';
import { fillRoundRect, line } from '../../geometry/index.js';

defineDiff({
  id: 'telegraph.tapeCurl',
  label: 'tape curls',
  family: 'telegraph',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 1, '#f1e6d0');
    ctx.strokeStyle = '#b8a98a';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(0, h / 2);
    if (changed) ctx.quadraticCurveTo(w / 2, 0, 0, -h / 2);
    else ctx.quadraticCurveTo(-w / 2, 0, 0, -h / 2);
    ctx.stroke();
  },
});
