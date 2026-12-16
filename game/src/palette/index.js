// The palette's front door: the mood table and the one function every painter
// uses to pick a plate's mood from its index.
import { MOODS } from './moods.js';

export { INK } from './ink.js';
export { mood } from './mood.js';
export { MOODS };

export function moodAt(index) {
  return MOODS[index % MOODS.length];
}
