export const params = {
  needed: 3, // in a row
  score: 60, // percent
}

// One step is one camera frame.
// One violation gives one alert.
export function step(before, frame, p) {
  const bad = frame >= p.score
  const run = bad ? before.run + 1 : 0
  let status = 'clear' //@clear
  if (bad) status = 'counting' //@counting
  if (run >= p.needed) status = 'alert' //@alert
  if (bad && before.open) status = 'sent' //@sent
  const open = isOpen(status)
  return { run, open, status }
}

function isOpen(status) {
  return ['alert', 'sent'].includes(status)
}
