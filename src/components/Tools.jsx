import { useState } from 'react'
import { skills, stackNames } from '../data/profile'
import { more, office, personal, small } from '../data/projects'
import { Section } from './ui'

const projects = [...office, ...more, ...personal, ...small].filter((p) => p.stack).map((p) => ({ id: p.name, name: p.name, stack: stackNames(p.stack) }))

export default function Tools() {
  const [picked, setPicked] = useState(null)
  const project = projects.find((p) => p.id === picked)
  const stack = project?.stack
  return (
    <Section id="tools" title="Tools" intro="Choose a project to see the main tools it uses.">
      <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Projects">
        {[{ id: null, name: 'All tools' }, ...projects].map((p) => (
          <button key={p.name} type="button" aria-pressed={picked === p.id} onClick={() => setPicked(p.id)} className="btn aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-bg">{p.name}</button>
        ))}
      </div>
      <p className="sr-only" role="status">{project && `${project.name} uses ${stack.join(', ')}.`}</p>
      <dl>
        {skills.map(({ group, items }) => (
          <div key={group} className="grid gap-x-10 gap-y-2 border-t border-line py-5 md:grid-cols-[14rem_1fr]">
            <dt className="text-mute">{group}</dt>
            <dd className="flex flex-wrap gap-x-6 gap-y-1 text-xl font-bold md:text-2xl">
              {items.map((t) => <span key={t} data-used={stack ? stack.includes(t) : undefined} className="transition-colors duration-300 data-[used=false]:font-normal data-[used=false]:text-mute data-[used=true]:text-run data-[used=true]:underline data-[used=true]:decoration-4 data-[used=true]:underline-offset-4">{t}{stack?.includes(t) && <span className="sr-only"> (used)</span>}</span>)}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
