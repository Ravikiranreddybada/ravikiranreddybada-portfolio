import { about, achievements, education } from '../data/profile'
import { Panel, Reveal, Section } from './ui'

const rows = [
  ['study', `${education.degree}, ${education.school}`, `${education.dates}, ${education.place}`],
  ['award', achievements[0].title, achievements[0].text],
  ['cert', achievements[1].title, achievements[1].text],
]

export default function About() {
  return (
    <Section id="about" title="About me" tone="b">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          {about.map((p, i) => (
            <Reveal key={p} delay={i * 0.08}>
              <p className={i === 0 ? 'text-2xl font-medium leading-snug tracking-tight' : 'mt-5 text-lg leading-relaxed text-mute'}>{p}</p>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.1}>
          <Panel tone="g" tone2="b" className="overflow-hidden">
            <div className="flex items-center gap-2 border-b border-line px-5 py-3.5" aria-hidden="true">
              <span className="size-2.5 rounded-full bg-[var(--r)]" /><span className="size-2.5 rounded-full bg-a" /><span className="size-2.5 rounded-full bg-g" />
              <span className="mx-auto pr-12 font-mono text-xs text-mute">ravi@blr: ~</span>
            </div>
            <div className="p-5 md:p-7">
              <p className="font-mono text-sm text-g" aria-hidden="true">$ whoami --verbose</p>
              <dl className="mt-5 space-y-5">
                {rows.map(([k, v, more]) => (
                  <div key={k} className="grid gap-1 sm:grid-cols-[72px_1fr]">
                    <dt className="font-mono text-sm text-b">{k}</dt>
                    <dd><span className="font-semibold">{v}</span><span className="mt-0.5 block text-sm leading-relaxed text-mute">{more}</span></dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 flex items-center gap-2 font-mono text-sm text-g" aria-hidden="true">$ <span className="pu inline-block h-4 w-2 bg-g" /></p>
            </div>
          </Panel>
        </Reveal>
      </div>
    </Section>
  )
}
