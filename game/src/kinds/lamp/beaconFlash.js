import { defineDiff } from '../../core/registry.js';
import { fillCircle, star } from '../../geometry/index.js';

defineDiff({
  id: 'lamps.beacon',
  label: 'beacon flashes',
  family: 'lamps',
  paint(ctx, { changed }) {
    fillCircle(ctx, 0, 0, 7, '#b5852f');
    fillCircle(ctx, 0, 0, 5, '#ffe9a8');
    star(ctx, 0, 0, changed ? 13 : 9, changed ? 8 : 6, 'rgba(255, 233, 168, 0.85)', 0.4);
  },
});
