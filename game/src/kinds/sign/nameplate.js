import { defineDiff } from '../../core/registry.js';
import { fillRoundRect, fittedText } from '../../geometry/index.js';

defineDiff({
  id: 'sign.nameplate',
  label: 'nameplates',
  family: 'sign',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 2, '#1c1728');
    filled(ctx, changed ? 'PLATFORM 2' : 'PLATFORM 1', w, h);
  },
});

function filled(ctx, text, w, h) {
  fittedText(ctx, text, 0, 0, w - 4, h * 0.42, 'bold sans-serif', '#f6e6c8');
}
