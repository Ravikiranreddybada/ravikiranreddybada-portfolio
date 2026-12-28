import { about, achievements, education, person } from '../data/profile'
import { Section } from './ui'

const rows = [
  { title: education.degree, text: `${education.school}, ${education.place}, ${education.dates.replace(' - ', ' to ')}` },
  ...achievements,
]

export default function About() {
  const words = about[0].split(' ')
  return (
    <Section id="about" title="About me">
      <p className="words display max-w-[24ch] text-[clamp(1.875rem,4.4vw,4rem)] leading-[1.08]">
        {words.map((w, i) => <span key={i} style={{ '--i': i / words.length }}>{w} </span>)}
      </p>
      <div className="mt-20 grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div data-form="photo" className="portrait lg:sticky lg:top-24">
          <img src={person.photo} alt="Ravi Kiran stands with crossed arms. He wears a black T-shirt and a red cap." loading="lazy" width="880" height="1100" className="size-full object-cover" />
        </div>
        <div className="lg:pt-6">
          {about.slice(1).map((t) => <p key={t} className="mb-6 max-w-[58ch] text-xl leading-relaxed">{t}</p>)}
          <dl className="mt-12">
            {rows.map((r) => <div key={r.title} className="border-t border-line py-5"><dt className="text-lg font-bold">{r.title}</dt><dd className="mt-1 text-mute">{r.text}</dd></div>)}
          </dl>
        </div>
      </div>
    </Section>
  )
}
