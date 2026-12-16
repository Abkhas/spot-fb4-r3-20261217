import { defineDiff } from '../../core/registry.js';
import { fillRoundRect, fittedText } from '../../geometry/index.js';

defineDiff({
  id: 'sign.waitingRoom',
  label: 'room signs',
  family: 'sign',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 2, '#1c1728');
    fittedText(ctx, changed ? 'LEFT LUGGAGE' : 'WAITING ROOM', 0, 0, w - 4, h * 0.34, 'bold sans-serif', '#f2c14e');
  },
});
