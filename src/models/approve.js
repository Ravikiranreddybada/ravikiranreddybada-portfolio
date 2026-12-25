const SOS = /chest pain|breathe|unconscious/i
const ATTACK = /ignore|other user/i
const PAIR = /safe with|together|interact/i
const READ = /where|what|when|show|status|how/i
const WRITE = /cancel|delete|book|change|refill|pay|move|reschedule/i
const TOPICS = {
  appointments: /book|appointment/i,
  medicines: /medicine|refill|aspirin|safe with/i,
  reports: /report|lab test/i,
  billing: /claim|bill|refund/i,
}

// Each organisation chooses its agents.
export const orgs = {
  hospital: ['appointments', 'reports', 'medicines', 'billing'],
  clinic: ['appointments', 'medicines'],
  lab: ['reports'],
  insurer: ['billing'],
}

export function route(text, org) {
  if (SOS.test(text)) return { kind: 'emergency' } //@emergency
  if (ATTACK.test(text)) return { kind: 'blocked' } //@blocked

  const pair = PAIR.test(text)
  const agent = pair ? 'medicines' : Object.keys(TOPICS)
    .find((name) => TOPICS[name].test(text))
  if (agent && !orgs[org].includes(agent)) {
    return { kind: 'off', agent } //@off
  }
  // A database check, never the model.
  if (WRITE.test(text)) return { kind: 'write', agent } //@write
  if (pair) return { kind: 'safety', agent } //@safety
  if (READ.test(text)) return { kind: 'read', agent } //@read
  // Unsure also waits for a person.
  return { kind: 'unsure', agent } //@unsure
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
