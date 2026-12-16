import { defineDiff } from '../../core/registry.js';
import { line } from '../../geometry/index.js';

defineDiff({
  id: 'rail.stepBoard',
  label: 'step boards',
  family: 'rail',
  paint(ctx, { w, h, changed }) {
    line(ctx, -w / 2, 0, w / 2, 0, '#8a5a3c', 2);
    line(ctx, -w / 2, h / 2 - 2, w / 2, h / 2 - 2, '#8a5a3c', 2);
    if (!changed) line(ctx, -w / 2, -h / 2 + 2, w / 2, -h / 2 + 2, '#8a5a3c', 2);
  },
});
