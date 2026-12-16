// The scale the game is built to, in one place so the cover, the validator and
// the README count the same numbers. Each plate carries 14 provable differences,
// so the totals are plates x 14 and the kinds are the length of the registries.

export const SCALE = {
  plates: 2592,
  diffsPerPlate: 14,
  differences: 2592 * 14,
  minKinds: 140,
};

export function totals(kindCount) {
  return {
    plates: SCALE.plates,
    diffsPerPlate: SCALE.diffsPerPlate,
    differences: SCALE.plates * SCALE.diffsPerPlate,
    kinds: kindCount,
    kindsOk: kindCount >= SCALE.minKinds,
  };
}
