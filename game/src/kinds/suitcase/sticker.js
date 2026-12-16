import { defineDiff } from '../../core/registry.js';
import { fillRoundRect } from '../../geometry/index.js';

defineDiff({
  id: 'suitcase.sticker',
  label: 'case stickers',
  family: 'suitcase',
  paint(ctx, { w, h, changed }) {
    fillRoundRect(ctx, -w / 2, -h / 2, w, h, 2, '#8a5a3c');
    fillRoundRect(ctx, changed ? w / 6 : -w / 6, -2, 6, 5, 1, '#4fb3a6');
  },
});
