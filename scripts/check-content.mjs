// Fails the build when the two client projects are not equal, or when old numbers come back.
import { readFile } from 'node:fs/promises'
import { experience } from '../src/data/profile.js'

const problems = []
const [first, ...others] = experience.projects
for (const key of ['metrics', 'cards', 'points', 'stack']) {
  for (const p of others) if (p[key].length !== first[key].length) problems.push(`${p.id}.${key} has ${p[key].length} items, but ${first.id}.${key} has ${first[key].length}`)
}
const size = (p) => [p.summary, ...p.points].join(' ').length
for (const p of others) if (Math.abs(size(p) - size(first)) / size(first) > 0.15) problems.push(`${p.id} text is ${size(p)} characters, but ${first.id} text is ${size(first)}`)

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
