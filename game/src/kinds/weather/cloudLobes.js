import { defineDiff } from '../../core/registry.js';
import { fillCircle, ellipse } from '../../geometry/index.js';

defineDiff({
  id: 'weather.cloudLobes',
  label: 'cloud lobes',
  family: 'weather',
  paint(ctx, { w, h, changed }) {
    const lobes = changed ? 2 : 3;
    for (let i = 0; i < lobes; i += 1) {
      fillCircle(ctx, -w / 3 + (i * w) / Math.max(1, lobes - 1) * 0.66, Math.sin(i) * 2, Math.min(w, h) / 4, 'rgba(200, 210, 230, 0.35)');
    }
    ellipse(ctx, 0, h / 4, w / 2, h / 5, 'rgba(200, 210, 230, 0.25)');
  },
});
