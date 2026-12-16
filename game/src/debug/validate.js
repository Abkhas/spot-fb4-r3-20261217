// The audit. Runs headless (node game/src/debug/validate.js) over every plate the
// game promises, and prints AUDIT OK with the exact counts only when all of them
// hold: 2592 plates, 14 provable differences each, 36288 total, at least 140
// named kinds, every plate unique.

import '../boot.js';
import { allDiffs, allPaintings } from '../core/registry.js';
import { SCALE, totals } from '../core/scale.js';
import { plateFingerprint, buildSlips } from '../engine/index.js';
import { scenePlan } from '../scene/compose.js';

export function auditPlates(count = SCALE.plates) {
  const seen = new Map();
  const duplicates = [];
  const kindIds = new Set();
  let differences = 0;
  for (let plate = 0; plate < count; plate += 1) {
    const fp = plateFingerprint(plate);
    if (seen.has(fp)) duplicates.push([seen.get(fp), plate]);
    else seen.set(fp, plate);
    const slips = buildSlips(plate);
    differences += slips.length;
    for (const slip of slips) kindIds.add(slip.kind.id);
    scenePlan(plate);
  }
  return {
    plates: count,
    differences,
    kinds: allDiffs().length,
    kindsSeen: kindIds.size,
    paintings: allPaintings().length,
    unique: seen.size,
    duplicates,
  };
}

export function auditOk(result) {
  const want = totals(result.kinds);
  return (
    result.plates === want.plates &&
    result.differences === want.differences &&
    result.kinds >= SCALE.minKinds &&
    result.unique === result.plates &&
    result.duplicates.length === 0
  );
}

export function auditLines(result) {
  return [
    `plates        ${result.plates}`,
    `differences   ${result.differences} (${result.differences / result.plates} per plate)`,
    `kinds         ${result.kinds} named, ${result.kindsSeen} drawn across the plates`,
    `paintings     ${result.paintings}`,
    `unique plates ${result.unique}`,
    `duplicates    ${result.duplicates.length}`,
  ];
}

// Run directly: node game/src/debug/validate.js [plates]
const direct = process.argv[1] && process.argv[1].endsWith('validate.js');
if (direct) {
  const count = Number(process.argv[2] ?? SCALE.plates);
  const started = Date.now();
  const result = auditPlates(count);
  const lines = auditLines(result);
  if (auditOk(result)) {
    console.log(lines.join('\n'));
    console.log(`AUDIT OK  ${result.plates} plates, ${result.differences} proven differences, ${result.kinds} named kinds`);
    console.log(`elapsed       ${((Date.now() - started) / 1000).toFixed(1)}s`);
  } else {
    console.log(lines.join('\n'));
    if (result.duplicates.length) console.log('first duplicate', result.duplicates[0]);
    console.log('AUDIT FAILED');
    process.exitCode = 1;
  }
}
