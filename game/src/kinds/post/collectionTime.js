import { defineDiff } from '../../core/registry.js';
import { fillRoundRect, fittedText } from '../../geometry/index.js';

defineDiff({
  id: 'post.collection',
  label: 'collection times',
  family: 'post',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 2, '#f1e6d0');
    fittedText(ctx, changed ? '17:20' : '18:20', 0, 0, w - 3, h * 0.5, 'monospace', '#4a2f44');
  },
});
