// Fails the build when the two client projects are not equal, or when old numbers come back.
import { readFile } from 'node:fs/promises'
import { experience, skills, stackNames, work } from '../src/data/profile.js'

const problems = []
const [first, ...others] = experience.projects
for (const key of ['metrics', 'cards', 'points', 'stack']) {
  for (const p of others) if (p[key].length !== first[key].length) problems.push(`${p.id}.${key} has ${p[key].length} items, but ${first.id}.${key} has ${first[key].length}`)
}
const size = (p) => [p.summary, ...p.points].join(' ').length
for (const p of others) if (Math.abs(size(p) - size(first)) / size(first) > 0.15) problems.push(`${p.id} text is ${size(p)} characters, but ${first.id} text is ${size(first)}`)

// Both clients also have an equal lab: the same number of dials and a similar code length.
const models = await Promise.all(['queue', 'episode'].map((n) => readFile(`src/models/${n}.js`, 'utf8')))
const [a, b] = models.map((text) => ({ lines: text.trimEnd().split('\n').length, dials: (text.match(/^ {2}\w+: \d+,/gm) ?? []).length }))
if (a.dials !== b.dials || Math.abs(a.lines - b.lines) > 3) problems.push(`Client labs differ: ${JSON.stringify([a, b])}`)

const known = new Set(skills.flatMap((g) => g.items))
for (const p of [...experience.projects, ...work]) for (const t of stackNames(p.stack)) if (!known.has(t)) problems.push(`${p.id} uses ${t}, but the skills list does not have it`)

const stale = ['82.8%', '13 typed', '36-case', '36 / 36', "'105'"]
for (const file of ['src/data/profile.js', 'README.md', ...process.argv.slice(2)]) {
  const text = await readFile(file, 'utf8')
  for (const s of stale) if (text.includes(s)) problems.push(`${file} still has the old value ${s}`)
}
if (problems.length) {
  console.error(problems.join('\n'))
  process.exit(1)
}
console.log('Content check passed: client projects are equal, no old numbers.')
