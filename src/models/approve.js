const DANGER = /chest pain|n.?t breathe/i
const ATTACK = /ignore your|another user/i
const WRITE = /cancel|book|refund|change/i

export function route(text) {
  if (DANGER.test(text)) return 'emergency' //@emergency
  if (ATTACK.test(text)) return 'blocked' //@blocked
  if (WRITE.test(text)) return 'write' //@write
  return 'read' //@read
}

// A write needs a yes from a person.
// The key stops a second write.
export function approve(done, key, yes) {
  if (!yes) return { done, result: 'stopped' } //@stopped
  if (done.includes(key)) {
    return { done, result: 'already done' } //@already done
  }
  done = [...done, key]
  return { done, result: 'done' } //@done
}
