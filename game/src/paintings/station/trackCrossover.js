import { definePainting } from '../../core/registry.js';
import { line } from '../../geometry/index.js';

definePainting({
  id: 'station.trackCrossover',
  family: 'station',
  paint(ctx, { w, h, mood }) {
    line(ctx, -w / 2, -h / 4, w / 2, -h / 4, mood.steel, 1.6);
    line(ctx, -w / 2, h / 4, w / 2, h / 4, mood.steel, 1.6);
    line(ctx, -w / 2, -h / 4, w / 2, h / 4, mood.steel, 1.2);
    line(ctx, -w / 2, h / 4, w / 2, -h / 4, mood.steel, 1.2);
    line(ctx, -w / 2, 0, w / 2, 0, mood.sleeper, 2);
  },
});
