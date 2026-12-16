// The twelve sets of the route: each a named wing of 216 plates, so the atlas
// divides 2,592 plates into sets a player can finish one at a time.

export const SETS = [
  'Halt of Bells', 'Lantern Row', 'Copper Works', 'Widow\'s Walk',
  'Bracken Siding', 'Rose Concourse', 'Harbour Line', 'Frost Platform',
  'Oracle Arcade', 'Redcap Terminus', 'Twilight Junction', 'The Night Terminus',
];

export const PLATES_PER_SET = 216;

export function setOf(plate) {
  return Math.floor(plate / PLATES_PER_SET) % SETS.length;
}

export function setName(plate) {
  return SETS[setOf(plate)];
}
