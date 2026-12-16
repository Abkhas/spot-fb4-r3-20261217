import { defineDiff } from '../../core/registry.js';
import { fillCircle, line } from '../../geometry/index.js';

defineDiff({
  id: 'telegraph.paperReel',
  label: 'paper reels',
  family: 'telegraph',
  paint(ctx, { w, h, changed }) {
    const r = Math.min(w, h) / 2;
    fillCircle(ctx, 0, 0, r, '#5c3a26');
    fillCircle(ctx, 0, 0, changed ? r * 0.45 : r * 0.8, '#f1e6d0');
    line(ctx, -r * 0.8, 0, r * 0.8, 0, '#8a5a3c', 1);
  },
});
