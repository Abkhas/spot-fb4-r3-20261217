import { defineDiff } from '../../core/registry.js';
import { fillCircle } from '../../geometry/index.js';

defineDiff({
  id: 'clock.bell',
  label: 'alarm bells',
  family: 'clock',
  paint(ctx, { w, h, changed }) {
    const r = Math.min(w, h) / 2 - 3;
    fillCircle(ctx, 0, 2, r, '#f6e6c8');
    fillCircle(ctx, 0, 2, r * 0.6, '#f2c14e');
    fillCircle(ctx, -r * 0.7, -r + 1, 3, '#e8798a');
    if (!changed) fillCircle(ctx, r * 0.7, -r + 1, 3, '#e8798a');
  },
});
