import { definePainting } from '../../core/registry.js';
import { polygon } from '../../geometry/index.js';

definePainting({
  id: 'light.lampShaft',
  family: 'light',
  paint(ctx, { w, h }) {
    polygon(ctx, [[-w / 8, -h / 2], [w / 8, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]], 'rgba(255, 235, 190, 0.07)');
    polygon(ctx, [[-w / 16, -h / 2], [w / 16, -h / 2], [w / 3, h / 2], [-w / 3, h / 2]], 'rgba(255, 235, 190, 0.05)');
  },
});
