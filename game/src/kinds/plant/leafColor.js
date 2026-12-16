import { defineDiff } from '../../core/registry.js';
import { ellipse } from '../../geometry/index.js';

defineDiff({
  id: 'plant.leafColor',
  label: 'leaf colours',
  family: 'plant',
  paint(ctx, { w, h, changed }) {
    ellipse(ctx, 0, h / 2 - 4, w / 2.2, 3, '#8a5a3c');
    ellipse(ctx, 0, -1, w / 2.4, h / 3, changed ? '#e8a44a' : '#4f9a5a');
    ellipse(ctx, 0, -1, w / 4, h / 6, 'rgba(255,255,255,0.18)');
  },
});
