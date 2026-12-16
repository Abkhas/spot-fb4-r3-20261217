// The one place the game's pieces are wired together: load every difference kind
// and painting, then hand the kind ids to the plate builder so plates can cycle
// through them. Every entry point imports this first.

import './kinds/index.js';
import './paintings/index.js';
import { allDiffs } from './core/registry.js';
import { setDiffKinds } from './core/plate.js';

setDiffKinds(allDiffs().map((kind) => kind.id));

export const KINDS = allDiffs();
