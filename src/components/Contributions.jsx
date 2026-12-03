import { ArrowUpRight } from '@phosphor-icons/react'
import { person } from '../data/profile'
import { Reveal, Section } from './ui'

export default function Contributions() {
  return (
    <Section title="GitHub contributions">
      <Reveal>
        <a
          href={person.links.github}
          target="_blank"
          rel="noreferrer"
          className="group block overflow-hidden rounded-[20px] border border-line bg-surface p-4 shadow-[var(--shadow)] md:p-6"
          aria-label="View Ravi Kiran's GitHub contribution activity"
        >
          <div className="overflow-x-auto">
            <img
            src="https://ghchart.rshah.org/40c463/Ravikiranreddybada"
            alt="Ravi Kiran Reddy's GitHub contributions over the past year"
            width="663"
            height="104"
            loading="lazy"
            className="min-w-[663px] w-full"
            />
          </div>
          <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors group-hover:text-ink">
            View the interactive contribution graph
            <ArrowUpRight size={15} weight="bold" />
          </span>
        </a>
      </Reveal>
    </Section>
  )
}
