// What each kind of log line says, in words: a numbered find with its value, a
// struck rival find, a miss with its seconds, a round's plate. The log stores
// entries; this module is the one place that turns one into its text.

export function foundLine(number, label, value) {
  return `${String(number).padStart(2, '0')}. ${label}  +${value}`;
}

export function struckLine(rival, label) {
  return `${rival.toLowerCase()} found ${label}`;
}

export function missLine(penalty) {
  return `blind tap  -${penalty}s  streak lost`;
}

export function roundLine(round, plate, total) {
  return `round ${round + 1}: plate ${String(plate + 1).padStart(4, '0')} of ${total}`;
}

export function toolLine(tool, cost) {
  return `${tool}  -${cost}s`;
}
