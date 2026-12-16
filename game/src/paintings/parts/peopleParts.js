// People: a coat, a head with a hat, legs. People paintings build from these so
// every traveller on the platform has the same soft, painted body.

import { fillCircle, fillRoundRect, ellipse } from '../../geometry/index.js';

export function coatBody(ctx, w, h, colour) {
  fillRoundRect(ctx, -w / 5, -h / 6, (w * 2) / 5, h / 2, 3, colour);
  ellipse(ctx, 0, -h / 6, w / 5, h / 10, colour);
}

export function headWithHat(ctx, w, h, skin, hat) {
  fillCircle(ctx, 0, -h / 4, w / 9, skin);
  fillRoundRect(ctx, -w / 6, -h / 3 - 2, w / 3, 3, 1, hat);
  fillRoundRect(ctx, -w / 8, -h / 3 - 6, w / 4, 4, 1, hat);
}

export function legs(ctx, w, h, colour) {
  fillRoundRect(ctx, -w / 8, h / 3, 3, h / 5, 1, colour);
  fillRoundRect(ctx, w / 8 - 3, h / 3, 3, h / 5, 1, colour);
}
