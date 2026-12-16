// A rival's find is struck through: the line stays in the log, but a red line
// crosses it, because the difference is gone and it was never yours.

export function strike(entry) {
  return entry.struck ? { ...entry, ink: '#c04a4a' } : entry;
}
