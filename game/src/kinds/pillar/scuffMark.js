import { defineDiff } from '../../core/registry.js';
import { ellipse } from '../../geometry/index.js';

defineDiff({
  id: 'pillar.scuff',
  label: 'pillar scuffs',
  family: 'pillar',
  paint(ctx, { w, h, changed }) {
    ctx.fillStyle = '#7d4f42';
    ctx.fillRect(-w / 3, -h / 2, (w * 2) / 3, h);
    ellipse(ctx, changed ? w / 6 : -w / 6, h / 3, 4, 2, 'rgba(23, 17, 38, 0.4)');
  },
});
