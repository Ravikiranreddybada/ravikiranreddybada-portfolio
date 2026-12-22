import { ArrowUpRight } from '@phosphor-icons/react'
import { person } from '../data/profile'
import { LinkButton, Panel, Reveal, Section } from './ui'
import { useTheme } from './motion-utils'

const RAW = 'https://raw.githubusercontent.com/Ravikiranreddybada/ravikiranreddybada-portfolio/output'

export default function Contributions() {
  const suffix = useTheme() === 'dark' ? '-dark' : ''
  return (
    <Section id="activity" title="GitHub activity">
      <Reveal>
        <Panel tone="g" tone2="v" className="p-4 md:p-8">
          <div className="overflow-x-auto" tabIndex={0} role="group" aria-label="Contribution graph. Scroll sideways on small screens.">
            <img src={`${RAW}/snake${suffix}.svg`} alt="Animated snake eating a year of GitHub contributions" width="754" height="140" loading="lazy" className="h-auto w-full min-w-[660px]" />
          </div>
          <img src={`${RAW}/skyline${suffix}.svg`} alt="3D skyline of a year of GitHub contributions" loading="lazy" width="860" height="600" className="mx-auto mt-6 h-auto w-full max-w-[880px]" />
          <div className="mt-4"><LinkButton href={person.links.github} icon={ArrowUpRight}>Open my GitHub</LinkButton></div>
        </Panel>
      </Reveal>
    </Section>
  )
}
