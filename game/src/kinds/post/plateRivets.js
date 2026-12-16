import { defineDiff } from '../../core/registry.js';
import { fillRoundRect, fillCircle } from '../../geometry/index.js';

defineDiff({
  id: 'post.rivets',
  label: 'nameplate rivets',
  family: 'post',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 3, w, h * 0.66, 1, '#9aa3b5');
    const rivets = changed ? 2 : 3;
    for (let i = 0; i < rivets; i += 1) {
      fillCircle(ctx, -w / 3 + (i * w) / Math.max(1, rivets - 1) * 0.66, 0, 1.1, '#171126');
    }
  },
});
