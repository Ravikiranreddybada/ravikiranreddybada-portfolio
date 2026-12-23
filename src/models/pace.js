export const params = {
  gap: 2, // minutes between sends
  limit: 10, // sends in one hour
}

const HOUR = 60

// Finds the send time for one email.
// taken: earlier send times, in order.
export function reserve(taken, now, p) {
  const last = taken.at(-1) ?? -HOUR
  const slot = Math.max(now, last + p.gap)
  const used = taken.filter((t) => t > slot - HOUR)
  if (used.length < p.limit) {
    return { slot, waited: false }
  }
  // Full: wait for an old send to leave the hour.
  const oldest = used[used.length - p.limit]
  return { slot: oldest + HOUR, waited: true }
}

// All emails are ready at minute 0.
export function schedule(count, p) {
  const sends = []
  for (let i = 0; i < count; i++) {
    const taken = sends.map((s) => s.slot)
    sends.push(reserve(taken, 0, p))
  }
  return sends
}
