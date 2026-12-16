import { defineDiff } from '../../core/registry.js';
import { line } from '../../geometry/index.js';

defineDiff({
  id: 'umbrella.panels',
  label: 'canopy panels',
  family: 'umbrella',
  paint(ctx, { w, h, changed }) {
    const r = Math.min(w, h) / 2;
    ctx.fillStyle = '#e8798a';
    ctx.beginPath();
    ctx.arc(0, h / 3, r, Math.PI, 0);
    ctx.fill();
    const ribs = changed ? 2 : 3;
    for (let i = 0; i < ribs; i += 1) {
      const a = Math.PI + ((i + 1) * Math.PI) / (ribs + 1);
      line(ctx, 0, h / 3, Math.cos(a) * r, h / 3 + Math.sin(a) * r, '#8a2a44', 0.8);
    }
  },
});
