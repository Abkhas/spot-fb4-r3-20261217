// The named log: one short line per event, newest last, capped so the footer
// never overflows. A rival's find is struck through, because it is not yours.

const MAX = 40;

export function addLog(run, text, extra = {}) {
  run.log.push({ text, ...extra });
  if (run.log.length > MAX) run.log.shift();
}
