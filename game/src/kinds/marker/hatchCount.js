import { defineDiff } from '../../core/registry.js';
import { hatch, fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'marker.hatch',
  label: 'hatch marks',
  family: 'marker',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 1, '#2b2233');
    hatch(ctx, -w / 2 + 1, -h / 2 + 1, w - 2, h - 2, '#f2c14e', changed ? 3 : 5, 1);
  },
});
