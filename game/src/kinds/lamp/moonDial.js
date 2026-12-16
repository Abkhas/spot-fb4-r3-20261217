import { defineDiff } from '../../core/registry.js';
import { fillCircle, star } from '../../geometry/index.js';

defineDiff({
  id: 'lamps.moon',
  label: 'moon dials',
  family: 'lamps',
  paint(ctx, { changed }) {
    fillCircle(ctx, 0, 0, 7, '#e8d9ff');
    fillCircle(ctx, changed ? -3 : 3, -1, 6, '#3c3158');
    star(ctx, changed ? 5 : -5, 4, 2.2, 4, '#f0ecfa', 0.35);
  },
});
