import { defineDiff } from '../../core/registry.js';
import { ellipse } from '../../geometry/index.js';

defineDiff({
  id: 'weather.puddleRipple',
  label: 'puddle ripples',
  family: 'weather',
  paint(ctx, { w, h, changed }) {
    ellipse(ctx, 0, 0, w / 2, h / 3, '#3a5a74');
    ellipse(ctx, 0, 0, w / 4, h / 6, 'rgba(159, 216, 255, 0.3)');
    if (!changed) ellipse(ctx, 0, 0, w / 8, h / 12, 'rgba(159, 216, 255, 0.4)');
  },
});
