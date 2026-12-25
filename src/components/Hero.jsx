import { ArrowDown, GithubLogo, LinkedinLogo } from '@phosphor-icons/react'
import { education, experience, person } from '../data/profile'
import { headline } from '../data/projects'
import { Out } from './ui'

const facts = [
  ['Now', `${experience.role}, ${experience.company}`],
  ['Study', `B.Tech CSE (AI & ML), ${education.school}, ${education.dates.replace(' - ', ' to ')}`],
  ['Open to', 'AI/ML, GenAI and forward-deployed roles, 2027'],
]
const [first, second, third, fourth] = person.display.toUpperCase().split(' ')

// The heading is real text. When the pixel field runs, the pixels take its place, letter for letter.
export default function Hero() {
  return (
    <section id="top" className="wrap flex min-h-svh flex-col pb-10 pt-20 md:pt-24">
      <h1 className="name" data-form="name" aria-label={person.display}>
        <span className="name-row"><span data-line>{first}</span> <span data-line>{second}</span></span>
        <span className="name-row"><span data-line>{third}</span> <span data-line>{fourth}</span></span>
      </h1>
      <div className="my-auto grid gap-8 py-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
        <p className="display max-w-[17ch] text-[clamp(2.125rem,4.7vw,4.5rem)]">{headline}</p>
        <div>
          <p className="max-w-[46ch] text-lg text-mute md:text-xl">{person.sub}</p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a href="#work" className="btn btn-solid">See the work<ArrowDown size={18} weight="bold" /></a>
            <Out href={person.links.github} className="btn"><GithubLogo size={20} weight="bold" />GitHub</Out>
            <Out href={person.links.linkedin} className="btn"><LinkedinLogo size={20} weight="bold" />LinkedIn</Out>
          </div>
        </div>
      </div>
      <dl className="grid gap-x-10 gap-y-4 border-t border-line pt-5 md:grid-cols-3">
        {facts.map(([k, v]) => <div key={k} className="flex gap-3 md:block"><dt className="w-16 shrink-0 text-mute md:w-auto">{k}</dt><dd className="font-semibold leading-snug">{v}</dd></div>)}
      </dl>
    </section>
  )
}
