import { defineDiff } from '../../core/registry.js';
import { fillCircle, line } from '../../geometry/index.js';

defineDiff({
  id: 'telegraph.bellClapper',
  label: 'bell clappers',
  family: 'telegraph',
  paint(ctx, { w, h, changed }) {
    const r = Math.min(w, h) / 2;
    ctx.fillStyle = '#b5852f';
    ctx.beginPath();
    ctx.arc(0, 0, r, Math.PI, 0);
    ctx.fill();
    line(ctx, 0, 0, changed ? 2 : -2, r / 2, '#5c3a26', 1);
    fillCircle(ctx, changed ? 2 : -2, r / 2, 1.6, '#5c3a26');
  },
});
