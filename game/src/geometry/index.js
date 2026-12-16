// The geometry front door: every drawing helper in one import, grouped by what
// it makes: shapes, textures, ornaments and fitted text.
export {
  roundRect, fillRoundRect, strokeRoundRect, circle, fillCircle, ring, line, polygon, ellipse, TAU,
} from './shapes.js';
export { hatch, dotGrid } from './texture.js';
export { star, cornerFleur } from './ornament.js';
export { fittedText } from './text.js';
