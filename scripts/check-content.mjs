// Fails the build when a project uses an unknown tool, lacks a required text, or when old numbers come back.
import { readFile } from 'node:fs/promises'
import { skills, stackNames } from '../src/data/profile.js'
import { more, office, personal, small } from '../src/data/projects.js'

const problems = []
for (const p of [...office, ...personal]) {
  for (const key of ['name', 'kind', 'tagline', 'what', 'how', 'stack']) if (!p[key]?.length) problems.push(`${p.id} has no ${key}`)
  if (p.numbers && !p.note) problems.push(`${p.id} shows numbers, but it has no note about how they were measured`)
}
for (const p of personal) if (!p.live || !p.github) problems.push(`${p.id} needs a live link and a source link`)

const known = new Set(skills.flatMap((g) => g.items))
for (const p of [...office, ...personal, ...more, ...small]) {
  for (const t of stackNames(p.stack ?? [])) if (!known.has(t)) problems.push(`${p.name} uses ${t}, but the skills list does not have it`)
}

const stale = ['82.8%', '13 typed', '36-case', '36 / 36', "'105'", '~250', '72,072', "'302'", 'labelled photos']
for (const file of ['src/data/profile.js', 'src/data/projects.js', 'README.md', ...process.argv.slice(2)]) {
  const text = await readFile(file, 'utf8')
  for (const s of stale) if (text.includes(s)) problems.push(`${file} still has the old value ${s}`)
}
if (problems.length) {
  console.error(problems.join('\n'))
  process.exit(1)
}
console.log('Content check passed: every project is complete, no old numbers.')
