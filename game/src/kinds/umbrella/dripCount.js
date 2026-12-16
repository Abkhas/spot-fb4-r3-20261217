import { defineDiff } from '../../core/registry.js';
import { fillCircle } from '../../geometry/index.js';

defineDiff({
  id: 'umbrella.drips',
  label: 'drips',
  family: 'umbrella',
  paint(ctx, { w, h, changed }) {
    const r = Math.min(w, h) / 2;
    ctx.fillStyle = '#e8798a';
    ctx.beginPath();
    ctx.arc(0, 0, r, Math.PI, 0);
    ctx.fill();
    const drips = changed ? 2 : 3;
    for (let i = 0; i < drips; i += 1) fillCircle(ctx, -r / 2 + (i * r) / Math.max(1, drips - 1), r / 2 + 2, 1, '#9fd8ff');
  },
});
