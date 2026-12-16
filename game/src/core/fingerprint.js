// Stable fingerprints: a canonical text of a plate's recipe, and a 64-bit hash of
// it. The validator compares every plate's fingerprint to prove each is unique,
// and every difference's to prove no two slips in a plate are the same.

import { hash32 } from './rng.js';

/** JSON with sorted keys, so the same recipe always writes the same text. */
export function canonical(value) {
  if (value === null || typeof value !== 'object') return JSON.stringify(value);
  if (Array.isArray(value)) return `[${value.map(canonical).join(',')}]`;
  const keys = Object.keys(value).sort();
  return `{${keys.map((key) => `${JSON.stringify(key)}:${canonical(value[key])}`).join(',')}}`;
}

/** Two 32-bit hashes over the text, written as 16 hex digits. */
export function fingerprint(value) {
  const text = canonical(value);
  const a = hash32(text);
  const b = hash32(`salt:${text}`);
  return a.toString(16).padStart(8, '0') + b.toString(16).padStart(8, '0');
}
