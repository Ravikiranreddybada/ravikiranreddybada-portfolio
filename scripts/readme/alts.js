// Text versions of the art, and the art version. Both README scripts use this file.
import { experience, person, skills, work } from '../../src/data/profile.js'

// Change this when the art changes, so GitHub's image cache cannot serve old art.
export const VERSION = 'v11'

const [bial, airtel] = experience.projects
const say = (p) => `${p.client ?? p.name}. ${p.summary ?? p.blurb}`
const by = Object.fromEntries(work.map((p) => [p.id, p]))

export const alts = {
  hero: `${person.name}. An AI draft full of buzzwords is crossed out in red pen. The line that stays: I build AI systems that show the evidence behind every answer. ${person.title}. Open to AI/ML, GenAI and forward-deployed roles for 2027.`,
  bial: `${say(bial)} Drawing: people move through a queue. Queue, exits and open counters give the wait time.`,
  airtel: `${say(airtel)} Drawing: one odd camera frame is ignored. A run of bad frames gives one alert.`,
  reachinbox: `${say(by.reachinbox)} Drawing: a burst of emails goes in and evenly spaced emails come out.`,
  sahay: `${say(by.sahay)} Drawing: four organisations share one engine, and the write waits for a tick from a person.`,
  kairos: `${say(by.kairos)} Drawing: a forecast interval opens. Ten of twelve values land inside and two misses are circled.`,
  agents: 'Guard, plan, confirm, act, verify, answer. A person signs before a write. An answer with no source is written again.',
  tools: skills.map((s) => `${s.group}: ${s.items.join(', ')}.`).join(' '),
  footer: `End of text. Your turn to type: ${person.email}`,
}
