import { defineDiff } from '../../core/registry.js';
import { fillCircle } from '../../geometry/index.js';

defineDiff({
  id: 'weather.steamPlume',
  label: 'steam plumes',
  family: 'weather',
  paint(ctx, { w, h, changed }) {
    for (let i = 0; i < 3; i += 1) {
      const drift = changed ? -2 : 2;
      fillCircle(ctx, drift * i, -h / 3 + i * 4, 3 + i * 1.4, `rgba(240, 240, 245, ${0.3 - i * 0.06})`);
    }
    fillCircle(ctx, 0, h / 3, 2.4, 'rgba(240, 240, 245, 0.2)');
  },
});
