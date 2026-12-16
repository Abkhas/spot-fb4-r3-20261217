import { definePainting } from '../../core/registry.js';
import { fillRoundRect, fillCircle } from '../../geometry/index.js';

definePainting({
  id: 'light.emberGlow',
  family: 'light',
  paint(ctx, { w, h, mood }) {
    fillRoundRect(ctx, -w / 4, h / 4, w / 2, h / 4, 2, mood.rail);
    fillCircle(ctx, 0, h / 4, w / 3, 'rgba(255, 170, 90, 0.2)');
    fillCircle(ctx, -3, h / 4 - 2, 3, '#ff9a5a');
    fillCircle(ctx, 3, h / 4 - 1, 2.4, '#ffc46a');
    fillCircle(ctx, 0, h / 4 - 4, 2, '#ffe0a0');
  },
});
