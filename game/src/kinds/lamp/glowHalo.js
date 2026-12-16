import { defineDiff } from '../../core/registry.js';
import { fillCircle } from '../../geometry/index.js';

defineDiff({
  id: 'lamps.glow',
  label: 'glow halos',
  family: 'lamps',
  paint(ctx, { changed }) {
    const ringColor = changed ? 'rgba(255, 210, 122, 0.45)' : 'rgba(255, 210, 122, 0.85)';
    for (let i = 3; i >= 1; i -= 1) {
      ctx.fillStyle = ringColor;
      ctx.globalAlpha = 0.2 * i;
      fillCircle(ctx, 0, 0, i * (changed ? 3 : 4), '#ffd27a');
    }
    ctx.globalAlpha = 1;
    fillCircle(ctx, 0, 0, 4, '#ffe9a8');
  },
});
