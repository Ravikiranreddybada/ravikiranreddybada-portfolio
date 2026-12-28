import { ArrowDown, ArrowUpRight } from '@phosphor-icons/react'
import { experience } from '../data/profile'
import { more, office, personal, sections, small } from '../data/projects'
import { Out, Stack } from './ui'

// form: the picture that the pixels make. lab: the small model in the playground.
const pictures = {
  airport: { form: 'airport', lab: 'queue', label: 'Pixels form an airport queue. People move along three lanes to five counters. Three counters are open.' },
  cosmos: { form: 'robot', label: 'Pixels form a robot arm. It works, then it stops and its joints turn red.' },
  supmail: { form: 'mail', lab: 'send', label: 'Pixels form an envelope. Twenty-five lines race to it, and one line gets through.' },
  sahay: { form: 'care', lab: 'approve', label: 'Pixels form a beating heart. It is linked to a cross, a house, a flask and a shield: a hospital, a clinic, a lab and an insurer.' },
}
const shots = {
  sahay: { file: 'sahay-answer', size: [1600, 770], phone: [1060, 390], alt: 'The Sahay chat answers an order question. It names the live tool it called and shows a verified stamp, 9 of 9 checks.', caption: 'The real app with demo data. The answer names its source and shows its checks.' },
}

function Numbers({ items }) {
  return (
    <dl className="mt-10">
      {items.map(([value, label]) => (
        <div key={value} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-baseline gap-5 border-t border-line py-4">
          <dt className="col-start-2 row-start-1 leading-snug text-mute">{label}</dt>
          <dd className="display col-start-1 row-start-1 whitespace-nowrap text-[clamp(1.5rem,2.3vw,2.125rem)] text-accent">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

function Shot({ file, size, phone, alt, caption, href }) {
  return (
    <figure className="mt-10">
      <a href={href} target="_blank" rel="noreferrer" data-tag="open" className="panel block transition-colors hover:border-accent">
        <picture>
          <source media="(width < 40rem)" srcSet={`/shots/${file}-phone.webp`} width={phone[0]} height={phone[1]} />
          <img src={`/shots/${file}.webp`} alt={alt} loading="lazy" width={size[0]} height={size[1]} className="unveil block h-auto w-full" />
        </picture>
      </a>
      <figcaption className="mt-3 text-[0.9375rem] text-mute">{caption}</figcaption>
    </figure>
  )
}

function Project({ project, flip }) {
  const { form, lab, label } = pictures[project.id]
  const shot = shots[project.id]
  return (
    <article id={project.id} className="project" data-flip={flip} aria-labelledby={`${project.id}-name`}>
      <div className="project-art"><div data-form={form} role="img" aria-label={label} /></div>
      <div className="project-text">
        <h3 id={`${project.id}-name`} className="display rise text-[clamp(2.5rem,4.4vw,4.25rem)]">{project.name}</h3>
        <p className="mt-4 text-xl font-semibold text-accent">{project.kind}</p>
        <p className="mt-8 max-w-[26ch] text-[clamp(1.5rem,2.1vw,2rem)] font-semibold leading-[1.2] tracking-[-0.02em]">{project.tagline}</p>
        {project.numbers && <Numbers items={project.numbers} />}
        <h4 className="mt-10 text-lg font-bold">What it does</h4>
        <p className="mt-2 max-w-[60ch] leading-relaxed text-mute">{project.what}</p>
        <h4 className="mt-7 text-lg font-bold">How I built it</h4>
        <p className="mt-2 max-w-[60ch] leading-relaxed text-mute">{project.how}</p>
        <div className="mt-7"><Stack items={project.stack} /></div>
        {(project.live || lab) && (
          <div className="mt-8 flex flex-wrap gap-3">
            {project.live && <Out href={project.live} className="btn btn-accent">Open {project.name}<ArrowUpRight size={18} weight="bold" /></Out>}
            {project.github && <Out href={project.github} className="btn">Read the source</Out>}
            {lab && <a href="#play" onClick={() => dispatchEvent(new CustomEvent('lab', { detail: lab }))} className="btn">Try a small model<ArrowDown size={18} weight="bold" /></a>}
          </div>
        )}
        {project.note && <p className="mt-6 max-w-[60ch] text-[0.9375rem] leading-relaxed text-mute">{project.note}</p>}
        {shot && <Shot {...shot} href={project.live} />}
      </div>
    </article>
  )
}

function Row({ item }) {
  return (
    <li className="row">
      <h4 className="display text-[clamp(1.75rem,2.6vw,2.5rem)]">{item.name}</h4>
      <div>
        <p className="max-w-[58ch] leading-relaxed">{item.text}</p>
        {item.label && <p className="mt-2 text-mute"><b className="text-accent">{item.value}</b> {item.label}</p>}
      </div>
      {item.live && (
        <p className="flex gap-6 md:justify-end">
          <Out href={item.live}>Open<span className="sr-only"> {item.name}</span></Out>
          <Out href={item.github}>Source<span className="sr-only"> of {item.name}</span></Out>
        </p>
      )}
    </li>
  )
}

function Group({ id, kind, side, projects, rows, rowsTitle }) {
  const { title } = sections[kind]
  return (
    <section id={id} data-kind={kind} aria-labelledby={`${id}-title`}>
      <header className="wrap pt-28 md:pt-40">
        <h2 id={`${id}-title`} className="display slide text-[clamp(3.5rem,13vw,12rem)] text-accent">{title}</h2>
        <p className="mt-6 max-w-[48ch] text-xl md:text-2xl">{side}</p>
      </header>
      {projects.map((p, i) => <Project key={p.id} project={p} flip={(i % 2 === 1) !== (kind === 'own')} />)}
      <div className="wrap pb-10 pt-6">
        <h3 className="text-xl font-bold">{rowsTitle}</h3>
        <ul className="mt-6">{rows.map((r) => <Row key={r.name} item={r} />)}</ul>
      </div>
    </section>
  )
}

export default function Projects() {
  return (
    <>
      <Group id="work" kind="work" projects={office} rows={more.filter((m) => m.section === 'work')} rowsTitle="Also at work" side={`${experience.role} at ${experience.company}, ${experience.place}, since July 2026.`} />
      <Group id="own" kind="own" projects={personal} rows={[...more.filter((m) => m.section === 'own'), ...small]} rowsTitle="Smaller tools and products" side="My ideas, my code. Everything here is live, so you can try it." />
    </>
  )
}
