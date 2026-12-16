import { defineDiff } from '../../core/registry.js';
import { ellipse } from '../../geometry/index.js';

defineDiff({
  id: 'weather.fogBank',
  label: 'fog banks',
  family: 'weather',
  paint(ctx, { w, h, changed }) {
    ellipse(ctx, 0, changed ? -h / 6 : h / 6, w / 2, h / 4, 'rgba(220, 225, 235, 0.28)');
    ellipse(ctx, w / 4, changed ? h / 8 : -h / 8, w / 3, h / 6, 'rgba(220, 225, 235, 0.2)');
  },
});
