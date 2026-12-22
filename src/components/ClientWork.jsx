import { experience } from '../data/profile'
import EpisodeLab from '../labs/EpisodeLab'
import QueueLab from '../labs/QueueLab'
import { Facts, Points, Section, Stack } from './ui'

const labs = { bial: QueueLab, airtel: EpisodeLab }

// Subgrid keeps every row of the two clients level. Neither client comes first in size or height.
function Client({ project }) {
  const Lab = labs[project.id]
  return (
    <article id={project.id} className="grid content-start gap-y-6 lg:row-span-7 lg:grid-rows-subgrid" aria-labelledby={`${project.id}-name`}>
      <header>
        <h3 id={`${project.id}-name`} className="flex items-end text-[clamp(2rem,3.5vw,3rem)] lg:min-h-[2lh]">{project.client}</h3>
        <p className="mt-3 text-xl font-semibold text-run">{project.name}</p>
      </header>
      <p className="text-lg">{project.summary}</p>
      <Facts items={project.metrics} />
      <Lab />
      <Points items={project.points} />
      <Stack items={project.stack} />
    </article>
  )
}

export default function ClientWork() {
  return (
    <Section
      id="work" title="Client work"
      intro={`${experience.role} at ${experience.company}, ${experience.place}. ${experience.dates.replace(' - ', ' to ').toLowerCase().replace('jul', 'Jul')}.`}
    >
      <p className="mb-12 max-w-[64ch] text-lg">
        Each project has a small working model that I wrote for this page. It uses made-up data and it is not client code. The code you see is the code that runs. Change a <mark className="rounded bg-you px-1.5 font-semibold text-you-ink">amber</mark> number and watch.
      </p>
      <div className="grid gap-x-10 gap-y-20 lg:grid-cols-2 lg:gap-y-6">
        {experience.projects.map((p) => <Client key={p.id} project={p} />)}
      </div>
    </Section>
  )
}
