import { defineDiff } from '../../core/registry.js';
import { line } from '../../geometry/index.js';

defineDiff({
  id: 'weather.windStreak',
  label: 'wind streaks',
  family: 'weather',
  paint(ctx, { w, h, changed }) {
    const len = changed ? w / 3 : w / 2;
    line(ctx, -len / 2, -h / 4, len / 2, -h / 4, 'rgba(220, 225, 235, 0.35)', 1);
    line(ctx, -len / 3, h / 4, len / 3, h / 4, 'rgba(220, 225, 235, 0.3)', 1);
  },
});
