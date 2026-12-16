import { defineDiff } from '../../core/registry.js';
import { fittedText } from '../../geometry/index.js';

defineDiff({
  id: 'marker.lineNumber',
  label: 'platform numbers',
  family: 'marker',
  paint(ctx, { w, h, changed }) {
    fittedText(ctx, changed ? '2' : '3', 0, 0, w, h * 0.9, 'bold sans-serif', '#f6e6c8');
  },
});
