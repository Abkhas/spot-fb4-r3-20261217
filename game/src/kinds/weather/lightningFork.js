import { defineDiff } from '../../core/registry.js';
import { polygon } from '../../geometry/index.js';

defineDiff({
  id: 'weather.lightningFork',
  label: 'lightning forks',
  family: 'weather',
  paint(ctx, { w, h, changed }) {
    polygon(ctx, [[0, -h / 2], [4, -h / 4], [0, 0], [3, h / 2], [-2, h / 8], [-1, -h / 6], [-4, -h / 3]], '#f2e28a');
    if (!changed) polygon(ctx, [[2, -h / 6], [w / 4, 0], [0, h / 8]], '#f2e28a');
  },
});
