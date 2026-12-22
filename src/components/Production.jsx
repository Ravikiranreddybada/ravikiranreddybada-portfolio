import { experience } from '../data/profile'
import { Chip, Metrics, Panel, Points, Reveal, Scene, Section } from './ui'

// Both client projects use the same panel. Neither one gets more space or detail.
export default function Production() {
  return (
    <Section id="production" title="Production work" intro={`${experience.role} at ${experience.company}, ${experience.place}. ${experience.dates}.`}>
      <div className="grid gap-5 lg:grid-cols-2">
        {experience.projects.map((p, i) => (
          <Reveal key={p.id} as="article" delay={i * 0.1}>
            <Panel tone={p.tone} tone2="v" className="flex h-full flex-col p-4 md:p-6">
              <Scene name={p.scene} label={p.summary} />
              <div className="pulse-line my-6" aria-hidden="true" />
              <div className="@container"><h3 className="display text-[1.3rem] leading-tight sm:text-[min(1.75rem,5.5cqi)]">{p.client}</h3></div>
              <p className="mt-2 font-mono text-[15px] text-(--tone)">{p.name}</p>
              <p className="mb-6 mt-3 leading-relaxed text-mute lg:min-h-[3.25rem]">{p.summary}</p>
              <Metrics items={p.metrics} />
              <div className="my-7"><Points items={p.points} /></div>
              <div className="mt-auto flex flex-wrap gap-2">{p.stack.map((s) => <Chip key={s}>{s}</Chip>)}</div>
            </Panel>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
