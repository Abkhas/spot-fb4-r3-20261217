import { defineDiff } from '../../core/registry.js';
import { line, fillCircle } from '../../geometry/index.js';

defineDiff({
  id: 'umbrella.ribs',
  label: 'umbrella ribs',
  family: 'umbrella',
  paint(ctx, { w, h, changed }) {
    const ribs = changed ? 6 : 8;
    for (let i = 0; i < ribs; i += 1) {
      const a = (i / ribs) * Math.PI * 2;
      line(ctx, 0, 0, Math.cos(a) * 7, Math.sin(a) * 7, '#9aa3b5', 1);
    }
    fillCircle(ctx, 0, 0, 2, '#f2c14e');
  },
});
