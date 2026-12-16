// The two registries every kind file fills as it loads: the paintings that make a
// station scene and the difference kinds that can be slipped into one. Order is
// import order, which the indexes fix, so every plate is built the same way twice.

const paintings = [];
const paintingById = new Map();
const diffs = [];
const diffById = new Map();

export function definePainting(kind) {
  if (paintingById.has(kind.id)) throw new Error(`painting ${kind.id} defined twice`);
  paintings.push(kind);
  paintingById.set(kind.id, kind);
  return kind;
}

export function defineDiff(kind) {
  if (diffById.has(kind.id)) throw new Error(`difference ${kind.id} defined twice`);
  diffs.push(kind);
  diffById.set(kind.id, kind);
  return kind;
}

export function allPaintings() {
  return paintings;
}

export function allDiffs() {
  return diffs;
}

export function painting(id) {
  const kind = paintingById.get(id);
  if (!kind) throw new Error(`unknown painting ${id}`);
  return kind;
}

export function diffKind(id) {
  const kind = diffById.get(id);
  if (!kind) throw new Error(`unknown difference ${id}`);
  return kind;
}
