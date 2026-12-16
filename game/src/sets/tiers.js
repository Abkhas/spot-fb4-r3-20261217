// The tier ladder: plates deepen from the Halt (easy) to the Night Terminus
// (hardest). Each tier names its set count and how much smaller its slips are,
// so the atlas visibly raises difficulty rather than just adding plates.

export const TIERS = [
  { id: 'halt', name: 'Halt', first: 0, slipScale: 1 },
  { id: 'junction', name: 'Junction', first: 4, slipScale: 0.85 },
  { id: 'terminus', name: 'Terminus', first: 8, slipScale: 0.7 },
];

export function tierOfPlate(plate) {
  const tier = Math.floor(plate / 216) % TIERS.length;
  return TIERS[tier];
}
