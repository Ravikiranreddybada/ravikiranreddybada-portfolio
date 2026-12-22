const SOS = /chest pain|breathe|unconscious/i
const ATTACK = /ignore|other user/i
const READ = /where|what|when|show|status/i
const WRITE = /cancel|delete|book|change|pay/i

// 'unsure' also waits for a person.
export function route(text) {
  if (SOS.test(text)) return 'emergency' //@emergency
  if (ATTACK.test(text)) return 'blocked' //@blocked
  if (WRITE.test(text)) return 'write' //@write
  if (READ.test(text)) return 'read' //@read
  return 'unsure' //@unsure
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
