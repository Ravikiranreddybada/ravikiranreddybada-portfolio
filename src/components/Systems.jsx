import { ArrowUpRight } from '@phosphor-icons/react'
import { work } from '../data/profile'
import ApproveLab from '../labs/ApproveLab'
import PaceLab from '../labs/PaceLab'
import StockLab from '../labs/StockLab'
import { useTheme } from '../labs/hooks'
import { Facts, Out, Points, Section, Stack } from './ui'

// size and phone are the pixel sizes of the two image files.
const labs = {
  reachinbox: { Lab: PaceLab, opens: 'github', lead: 'This small model shows the send gate: a gap between two sends, and a limit for any 60 minutes. The numbers are made up.',
    file: (theme) => `reachinbox-flow-${theme}`, size: [1330, 825], phone: [850, 825],
    shot: 'Architecture diagram: BullMQ gives delayed jobs to the email worker. The worker checks quotas in Redis, updates PostgreSQL and sends by SMTP.', caption: 'The delivery part of the architecture. The full diagram is in the source repository.' },
  kairos: { Lab: StockLab, file: () => 'kairos-answer', size: [1600, 770], lead: 'This small model shows the core trade-off: more safety stock, or more empty days. The data is made up.',
    shot: 'The Kairos copilot answers which products to order. It marks 5 of 5 figures as traced to tools.', phone: [960, 770], caption: 'The real Kairos app: each figure in the answer traces to a tool.' },
  sahay: { Lab: ApproveLab, file: () => 'sahay-answer', size: [1600, 770], lead: 'You are the person who approves. This is a simplified six-step version of the real agent, without an LLM.',
    shot: 'The Sahay chat answers an order question. It names the live tool it called and has a verified stamp, 9 of 9 checks.', phone: [1060, 390], caption: 'The real Sahay app with demo data: the answer names its source and shows its checks.' },
}

function System({ project }) {
  const { Lab, lead, opens = 'live', file, size, shot, phone, caption } = labs[project.id]
  const image = `/shots/${file(useTheme())}`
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
      <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:items-center">
        <figure>
          <a href={project[opens]} target="_blank" rel="noreferrer" className="panel block transition-colors hover:border-run">
            <picture>
              <source media="(width < 40rem)" srcSet={`${image}-phone.webp`} width={phone[0]} height={phone[1]} />
              <img src={`${image}.webp`} alt={shot} loading="lazy" width={size[0]} height={size[1]} className="block h-auto w-full" />
            </picture>
          </a>
          <figcaption className="mt-3 text-[0.9375rem] text-mute">{caption}</figcaption>
        </figure>
        <Points items={project.details} className="lg:pl-6 [&>li:first-child]:border-t-0" />
      </div>
      <div className="mt-8"><Stack items={project.stack} /></div>
    </Section>
  )
}

export default function Systems() {
  return work.map((p) => <System key={p.id} project={p} />)
}
