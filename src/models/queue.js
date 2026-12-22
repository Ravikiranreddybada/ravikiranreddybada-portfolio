export const params = {
  desks: 6, // open now
  arrivals: 6, // each minute
}

const ROOM = 48 // people that fit

// One step is one minute.
// An open desk serves one person.
export function step(queue, p) {
  const line = queue + p.arrivals - p.desks
  const people = clamp(line, 0, ROOM)
  const wait = people / p.desks
  let status = 'calm' //@calm
  if (wait > 5) status = 'watch' //@watch
  if (wait > 10) status = 'alert' //@alert
  return { people, wait, status }
}

function clamp(n, low, high) {
  return Math.min(high, Math.max(low, n))
}
