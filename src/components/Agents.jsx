import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { agentSteps } from '../data/profile'
import { Panel, Section } from './ui'
import { toneVar, useMotionOn } from './motion-utils'

const STEP_MS = 5000

export default function Agents() {
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true)
  const [held, setHeld] = useState(false)
  const motionOn = useMotionOn()
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const visible = useInView(ref, { amount: 0.3 })
  const running = auto && !held && motionOn && visible && !reduce

  useEffect(() => {
    if (!running) return undefined
    const id = setInterval(() => setActive((i) => (i + 1) % agentSteps.length), STEP_MS)
    return () => clearInterval(id)
  }, [running])

  const step = agentSteps[active]
  const choose = (i) => { setAuto(false); setActive(i) }

  return (
    <Section id="agents" title="How my agents work" tone="b" intro="One request goes through six steps. Select a step to see what it does.">
      <div ref={ref} onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
        <Panel tone="b" tone2="v" className="p-4 md:p-8">
          <div className="relative grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            <div className="absolute inset-x-0 top-1/2 hidden lg:block" aria-hidden="true"><div className="pulse-line" /></div>
            {agentSteps.map((s, i) => (
              <button
                key={s.name}
                onClick={() => choose(i)}
                aria-pressed={i === active}
                style={{ '--tone': toneVar[s.tone] }}
                className={`relative rounded-xl border-[1.5px] border-(--tone) p-4 text-left transition-[translate,background-color] duration-500 hover:-translate-y-1 ${i === active ? '-translate-y-1 bg-[color-mix(in_srgb,var(--tone)_24%,var(--panel))]' : 'bg-panel'}`}
              >
                <span className="flex items-center gap-2 font-mono text-sm"><span className="pu size-2 rounded-full bg-(--tone)" />{s.name}</span>
                <span className="mt-1.5 block text-[13px] leading-snug text-mute">{s.short}</span>
              </button>
            ))}
          </div>
          <div className="mt-7 min-h-[9rem] sm:min-h-[6.5rem]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={step.name} initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -12 }} transition={{ duration: 0.25 }}>
                <h3 className="display text-xl md:text-2xl">{step.title}</h3>
                <p className="mt-2 max-w-[70ch] leading-relaxed text-mute">{step.text}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </Panel>
      </div>
    </Section>
  )
}
