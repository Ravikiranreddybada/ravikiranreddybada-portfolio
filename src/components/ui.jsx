import { memo, useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { loop, scenes } from '../scenes/scenes'
import { ease, spot, toneVar, useMotionOn } from './motion-utils'

const colors = { bg: 'var(--bg)', bg2: 'var(--bg2)', panel: 'var(--panel)', line: 'var(--line)', ink: 'var(--ink)', mute: 'var(--mute)', on: 'var(--on)', ...toneVar }
const art = {
  ...Object.fromEntries(Object.entries(scenes).map(([name, draw]) => [name, { box: '0 0 415 216', html: draw(colors, `s-${name}`) }])),
  orbit: { box: '0 0 380 380', html: loop(colors, 's-orbit', false) },
}

// Inline animated scene. The markup is our own constant string from src/scenes.
export const Scene = memo(function Scene({ name, label, className = '' }) {
  const ref = useRef(null)
  const motionOn = useMotionOn()
  useEffect(() => {
    const svg = ref.current
    const observer = new IntersectionObserver(([entry]) => {
      svg.classList.toggle('scene-paused', !entry.isIntersecting)
      if (entry.isIntersecting && motionOn) svg.unpauseAnimations()
      else svg.pauseAnimations()
    }, { rootMargin: '80px' })
    observer.observe(svg)
    return () => observer.disconnect()
  }, [motionOn])
  const a11y = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true }
  return <svg ref={ref} viewBox={art[name].box} className={`block w-full ${className}`} {...a11y} dangerouslySetInnerHTML={{ __html: art[name].html }} />
})

export function Reveal({ children, delay = 0, y = 28, className = '', as = 'div' }) {
  const reduce = useReducedMotion()
  const M = motion[as]
  return (
    <M className={className} initial={reduce ? false : { opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.8, delay, ease }}>
      {children}
    </M>
  )
}

export function Section({ id, title, intro, tone = 'g', children }) {
  return (
    <section id={id} className="mx-auto w-full max-w-[1240px] px-4 py-16 md:px-8 md:py-24" style={{ '--tone': toneVar[tone] }}>
      <Reveal className="mb-9 md:mb-12">
        <div className="flex items-center gap-6">
          <h2 className="display text-[clamp(1.75rem,4.6vw,3.25rem)] leading-[1.05]">{title}</h2>
          <span className="pulse-line hidden flex-1 sm:block" aria-hidden="true" />
        </div>
        {intro && <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-mute">{intro}</p>}
      </Reveal>
      {children}
    </section>
  )
}

export function Panel({ tone = 'g', tone2 = 'b', className = '', children, ...rest }) {
  return (
    <div onPointerMove={spot} className={`panel ${className}`} style={{ '--tone': toneVar[tone], '--tone2': toneVar[tone2] }} {...rest}>
      {children}
    </div>
  )
}

export function Chip({ children }) {
  return <span className="inline-flex items-center rounded-lg border border-[color-mix(in_srgb,var(--tone)_45%,transparent)] bg-panel px-2.5 py-1 font-mono text-xs transition-transform duration-300 hover:-translate-y-0.5">{children}</span>
}

export function Metrics({ items }) {
  return (
    <dl className="grid grid-cols-3 gap-2.5">
      {items.map((m) => (
        <div key={m.label} className="flex flex-col-reverse justify-end rounded-xl border-b-2 border-(--tone) bg-[color-mix(in_srgb,var(--tone)_9%,transparent)] px-2 py-3 sm:px-3 md:px-4">
          <dt className="mt-1 text-[11px] leading-snug text-mute sm:text-xs md:text-[13px]">{m.label}</dt>
          <dd className="display text-xl text-(--tone) md:text-[1.75rem]">{m.value}</dd>
        </div>
      ))}
    </dl>
  )
}

export function Points({ items }) {
  const reduce = useReducedMotion()
  return (
    <ul className="space-y-3.5">
      {items.map((p, i) => (
        <li key={p} className="grid grid-cols-[20px_1fr] gap-3 text-[15px] leading-relaxed">
          <svg viewBox="0 0 16 16" className="mt-1.5 size-4" aria-hidden="true">
            <motion.path d="M2 8.5l4 4L14 3" fill="none" stroke="var(--tone)" strokeWidth="2.4" strokeLinecap="round" initial={reduce ? false : { pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.25 + i * 0.15 }} />
          </svg>
          <span>{p}</span>
        </li>
      ))}
    </ul>
  )
}

export function LinkButton({ href, children, tone = 'g', solid = false, icon: Icon }) {
  const external = href.startsWith('http')
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      style={{ '--tone': toneVar[tone] }}
      className={`btn-shine inline-flex items-center gap-2.5 whitespace-nowrap rounded-xl border-[1.5px] border-(--tone) px-5 py-2.5 text-[15px] font-semibold transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.98] ${solid ? 'bg-(--tone) text-on' : 'bg-panel text-ink'}`}
    >
      {Icon && <Icon size={18} weight="bold" className={solid ? '' : 'text-(--tone)'} />}
      {children}
    </a>
  )
}
