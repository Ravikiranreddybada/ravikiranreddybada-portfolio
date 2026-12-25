// Text versions of the art, and the art version. Both README scripts use this file.
import { person } from '../../src/data/profile.js'
import { awardCards, headline, more, office, personal, sections, toolCards, toolGroups } from './content.js'

// Change this when the art changes, so GitHub's image cache cannot serve old art.
export const VERSION = 'v20'

// The small headings above the text of each main project.
export const labels = { what: 'What it does', how: 'How I built it', stack: 'Built with' }

const big = (p) => `${p.name}: ${p.kind}. ${p.tagline} ${(p.numbers ?? []).map(([v, l]) => `${v.replace('→', 'to')} ${l}. `).join('')}Drawing: ${p.drawing}`
const row = (p) => `${p.name}. ${p.tag ?? sections[p.section].tag}. ${p.text} ${p.value} ${p.label}.`

export const alts = {
  hero: `${person.name}. An AI draft full of buzzwords is crossed out in red pen. The line that stays: ${headline} ${person.title}. Open to AI/ML, GenAI and forward-deployed roles for 2027. A tangled line called messy data becomes a straight line that ends in one pixel.`,
  ...Object.fromEntries(Object.entries(sections).map(([id, s]) => [id, `${s.title}. ${s.side.join(' ')}`])),
  ...Object.fromEntries([...office, ...personal].map((p) => [p.id, big(p)])),
  ...Object.fromEntries([...more, ...toolCards, ...awardCards].map((p) => [p.id, row(p)])),
  agents: 'Guard, plan, confirm, act, verify, answer. A person signs before a write. An answer with no source is written again.',
  tools: toolGroups.map((s) => `${s.group}: ${s.items.join(', ')}.`).join(' '),
  footer: `End of text. Your turn to type: ${person.email}`,
}
