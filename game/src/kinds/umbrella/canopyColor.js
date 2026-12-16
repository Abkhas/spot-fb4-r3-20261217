import { defineDiff } from '../../core/registry.js';
import { line } from '../../geometry/index.js';

defineDiff({
  id: 'umbrella.color',
  label: 'canopy colours',
  family: 'umbrella',
  paint(ctx, { w, h, changed }) {
    const r = Math.min(w, h) / 2;
    ctx.fillStyle = changed ? '#4fb3a6' : '#e8798a';
    ctx.beginPath();
    ctx.arc(0, h / 4, r, Math.PI, 0);
    ctx.fill();
    line(ctx, 0, h / 4, 0, h / 2, '#8a5a3c', 1.4);
  },
});
