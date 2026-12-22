import { ArrowUpRight } from '@phosphor-icons/react'
import { work } from '../data/profile'
import ApproveLab from '../labs/ApproveLab'
import StockLab from '../labs/StockLab'
import { Facts, Out, Points, Section, Stack } from './ui'

const labs = {
  kairos: { Lab: StockLab, lead: 'This small model shows the core trade-off: more safety stock, or more empty days. The data is made up.' },
  sahay: { Lab: ApproveLab, lead: 'You are the person who approves. This small model has the same six steps as the real agent, without an LLM.' },
}

function System({ project }) {
  const { Lab, lead } = labs[project.id]
  return (
    <Section id={project.id} title={project.name} intro={project.kind}>
      <div className="mb-10 grid gap-8 lg:grid-cols-2 lg:gap-x-16">
        <div>
          <p className="text-xl leading-relaxed">{project.blurb}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Out href={project.live} className="btn btn-solid">Open {project.name}<ArrowUpRight size={18} weight="bold" /></Out>
            <Out href={project.github} className="btn">Read the source</Out>
          </div>
        </div>
        <div>
          <Facts items={project.metrics} />
          <p className="mt-3 text-[0.9375rem] text-mute">{project.note}</p>
        </div>
      </div>
      <p className="mb-6 max-w-[64ch] text-lg">{lead}</p>
      <Lab />
      <Points items={project.details} className="mt-10 grid gap-x-10 md:grid-cols-3" />
      <Stack items={project.stack} />
    </Section>
  )
}

export default function Systems() {
  return work.map((p) => <System key={p.id} project={p} />)
}
