import { about, achievements, education, person } from '../data/profile'
import { Section } from './ui'

const rows = [
  { title: education.degree, text: `${education.school}, ${education.place}, ${education.dates.replace(' - ', ' to ')}` },
  ...achievements,
]

export default function About() {
  return (
    <Section id="about" title="About me">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)] lg:gap-16">
        <img src={person.photo} alt="Ravi Kiran, with crossed arms, in a black T-shirt and a red cap" loading="lazy" width="640" height="640" className="aspect-square w-full max-w-lg rounded-[0.875rem] border border-line object-cover" />
        <div>
          <p className="text-[clamp(1.5rem,2.6vw,2.25rem)] font-bold leading-tight tracking-[-0.02em]">{about[0]}</p>
          {about.slice(1).map((t) => <p key={t} className="mt-5 max-w-[62ch] text-lg">{t}</p>)}
          <dl className="mt-10">
            {rows.map((r) => <div key={r.title} className="border-t border-line py-4"><dt className="text-lg font-bold">{r.title}</dt><dd className="text-mute">{r.text}</dd></div>)}
          </dl>
        </div>
      </div>
    </Section>
  )
}
