export const params = {
  clear: 2, // safe checks in a row
}

// One step is one safety check.
// One problem, one manager alert.
export function step(before, beltOff, p) {
  const good = beltOff ? 0 : before.good + 1
  const cleared = good >= p.clear
  const open = beltOff || (before.open && !cleared)
  let status = 'clear' //@clear
  if (open) status = 'quiet' //@quiet
  if (beltOff && !before.open) status = 'alert' //@alert
  return { good, open, status }
}
