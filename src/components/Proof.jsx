import { motion, useReducedMotion } from 'motion/react'
import { proof } from '../data/profile'
import { Panel, Reveal, Section } from './ui'
import { ease } from './motion-utils'

const tones = ['g', 'b', 'v', 'a']
const digits = Array.from({ length: 10 }, (_, i) => i)

// Each digit makes one full turn and stops on the true value.
function Digit({ d, delay }) {
  const reduce = useReducedMotion()
  if (reduce) return <span>{d}</span>
  return (
    <span className="inline-block h-[1.1em] overflow-hidden leading-[1.1]">
      <motion.span className="block" initial={{ y: 0 }} whileInView={{ y: `-${(d + 10) * 5}%` }} viewport={{ once: true }} transition={{ duration: 1.8, delay, ease }}>
        {[...digits, ...digits].map((n, i) => <span key={i} className="block h-[1.1em]">{n}</span>)}
      </motion.span>
    </span>
  )
}

function Mini({ id }) {
  if (id === 'evals') return <div className="grid grid-cols-[repeat(14,1fr)] gap-1">{Array.from({ length: 42 }, (_, k) => <span key={k} className="pu aspect-square rounded-[3px] bg-(--tone)" style={{ animationDelay: `${k * -0.11}s`, animationDuration: '4s' }} />)}</div>
  if (id === 'tools') return <div className="grid grid-cols-11 gap-2">{Array.from({ length: 22 }, (_, k) => <span key={k} className="pu aspect-square rounded-full bg-(--tone)" style={{ animationDelay: `${k * -0.21}s`, animationDuration: '3s' }} />)}</div>
  if (id === 'fair') return <svg viewBox="0 0 160 34" className="w-full"><path className="da" d="M0 11q10-15 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0M0 25q10-15 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0" fill="none" stroke="var(--tone)" strokeWidth="2" /></svg>
  return <div className="flex h-10 items-end gap-1">{Array.from({ length: 20 }, (_, k) => <span key={k} className="ba flex-1 rounded-sm bg-(--tone)" style={{ height: `${35 + ((k * 37) % 65)}%`, animationDelay: `${k * -0.2}s` }} />)}</div>
}

export default function Proof() {
  return (
    <Section id="proof" title="Measured before it ships" tone="a" intro="Evaluation numbers from Kairos and Sahay.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {proof.map((m, i) => (
          <Reveal key={m.id} delay={i * 0.08}>
            <Panel tone={tones[i]} tone2="g" className="flex h-full flex-col p-6">
              <div className="flex items-start justify-between">
                <p className="display text-5xl text-(--tone)"><span className="sr-only">{m.value}</span><span aria-hidden="true">{[...m.value].map((d, k) => <Digit key={k} d={Number(d)} delay={0.1 + k * 0.14} />)}</span></p>
                <span className="font-mono text-xs text-mute">{m.from}</span>
              </div>
              <div className="my-6 flex min-h-12 items-center [&>*]:w-full" aria-hidden="true"><Mini id={m.id} /></div>
              <p className="mt-auto text-[15px] leading-relaxed">{m.label}</p>
            </Panel>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
