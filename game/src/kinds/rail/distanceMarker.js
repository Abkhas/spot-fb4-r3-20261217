import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'rail.distanceMarker',
  label: 'distance markers',
  family: 'rail',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 2, '#f6e6c8');
    ctx.fillStyle = '#171126';
    ctx.font = `bold ${Math.round(h * 0.5)}px monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(changed ? '7' : '2', 0, 0);
  },
});
