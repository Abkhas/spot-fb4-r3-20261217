import { definePainting } from '../../core/registry.js';
import { line } from '../../geometry/index.js';

definePainting({
  id: 'architecture.trolleyRails',
  family: 'architecture',
  paint(ctx, { w, h, mood }) {
    line(ctx, -w / 2, -h / 4, w / 2, -h / 4, mood.steel, 1.4);
    line(ctx, -w / 2, h / 4, w / 2, h / 4, mood.steel, 1.4);
    for (let x = -w / 2 + 4; x < w / 2; x += 12) line(ctx, x, -h / 4, x, h / 4, mood.sleeper, 1);
  },
});
