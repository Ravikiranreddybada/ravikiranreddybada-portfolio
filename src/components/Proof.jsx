import { proof } from '../data/profile'
import { Section } from './ui'

// One mark is one real item, so the number can be counted.
export default function Proof() {
  return (
    <Section id="proof" title="Checked before release" intro="One mark is one tool, one case, one run or one test. You can count them.">
      <ul>
        {proof.map((m) => (
          <li key={m.id} className="grid items-center gap-x-10 gap-y-5 border-t border-line py-8 md:grid-cols-[9rem_17rem_1fr]">
            <span className="text-[clamp(3.25rem,6vw,4.75rem)] font-extrabold leading-none tracking-[-0.05em]">{m.value}</span>
            <p className="text-lg leading-snug">{m.label}. <span className="text-mute">From {m.from}.</span></p>
            <div className="marks flex flex-wrap gap-1" aria-hidden="true">
              {Array.from({ length: Number(m.value) }, (_, i) => <i key={i} className="size-3 rounded-[3px] bg-run" style={{ '--i': i }} />)}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
