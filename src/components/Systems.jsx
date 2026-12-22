import { ArrowUpRight, GithubLogo } from '@phosphor-icons/react'
import { work } from '../data/profile'
import { Chip, LinkButton, Metrics, Panel, Points, Reveal, Scene, Section } from './ui'

export default function Systems() {
  return (
    <Section id="systems" title="Systems I built" tone="v" intro="Two personal projects. Both have a live demo and public source code.">
      <div className="space-y-5">
        {work.map((p, i) => (
          <Reveal key={p.id} as="article">
            <Panel tone={p.tone} tone2="g" className="grid items-center gap-8 p-4 md:p-8 lg:grid-cols-2 lg:gap-12">
              <div className={i % 2 ? 'lg:order-2' : ''}>
                <Scene name={p.scene} label={`${p.name}: ${p.blurb}`} />
                <div className="mt-6"><Metrics items={p.metrics} /></div>
                <p className="mt-3 text-sm text-mute">{p.note}</p>
              </div>
              <div>
                <h3 className="display text-4xl md:text-5xl">{p.name}</h3>
                <p className="mt-2 font-mono text-[15px] text-(--tone)">{p.kind}</p>
                <p className="mb-6 mt-4 text-lg leading-relaxed text-mute">{p.blurb}</p>
                <Points items={p.details} />
                <div className="mt-6 flex flex-wrap gap-2">{p.stack.map((s) => <Chip key={s}>{s}</Chip>)}</div>
                <div className="mt-7 flex flex-wrap gap-3">
                  <LinkButton href={p.live} tone={p.tone} solid icon={ArrowUpRight}>Open {p.name}</LinkButton>
                  <LinkButton href={p.github} tone={p.tone} icon={GithubLogo}>Source</LinkButton>
                </div>
              </div>
            </Panel>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
