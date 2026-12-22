import { useEffect, useRef, useState } from 'react'
import { Check, Copy, EnvelopeSimple, GithubLogo, LinkedinLogo } from '@phosphor-icons/react'
import { person } from '../data/profile'
import { LinkButton, Reveal } from './ui'

const waves = [['var(--v)', 0.2, '17s', 'M0 60Q300 0 600 60T1200 60T1800 60T2400 60V160H0Z'], ['var(--b)', 0.26, '12s', 'M0 80Q300 30 600 80T1200 80T1800 80T2400 80V160H0Z'], ['var(--g)', 0.36, '8s', 'M0 104Q300 66 600 104T1200 104T1800 104T2400 104V160H0Z']]
const COPIED_MS = 1800

export default function Contact() {
  const [status, setStatus] = useState('idle')
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setStatus('idle'), COPIED_MS)
  }
  const text = { idle: person.email, copied: 'Copied', failed: 'Copy blocked. Use Email me.' }[status]

  return (
    <footer id="contact" className="relative mt-10 overflow-hidden border-t border-line">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-52" aria-hidden="true">
        {waves.map(([fill, opacity, time, d], i) => (
          <svg key={fill} viewBox="0 0 2400 160" preserveAspectRatio="none" className="wave absolute bottom-0 h-full w-[200%]" style={{ '--time': time, animationDirection: i === 1 ? 'reverse' : 'normal' }}><path d={d} fill={fill} fillOpacity={opacity} /></svg>
        ))}
      </div>
      <div className="relative mx-auto max-w-[1240px] px-4 pb-10 pt-24 text-center md:px-8">
        <Reveal>
          <h2 className="display mx-auto max-w-[17ch] text-[clamp(2rem,6vw,4.4rem)] leading-[1.02]">Have an AI system that must be right?</h2>
          <p className="mx-auto mt-6 max-w-[46ch] text-lg leading-relaxed text-mute">I am open to AI/ML, GenAI and forward-deployed engineering roles for the 2027 batch.</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <LinkButton href={`mailto:${person.email}`} solid icon={EnvelopeSimple}>Email me</LinkButton>
            <button onClick={copy} className="inline-flex items-center gap-2 rounded-xl border-[1.5px] border-line bg-panel px-5 py-2.5 font-mono text-sm transition-transform hover:-translate-y-0.5 active:scale-[0.98]">
              {status === 'copied' ? <Check size={15} className="text-g" /> : <Copy size={15} />}<span aria-live="polite">{text}</span>
            </button>
          </div>
        </Reveal>
        <div className="mt-40 flex flex-col items-center justify-between gap-4 text-sm sm:flex-row">
          <p>© {new Date().getFullYear()} {person.name}</p>
          <div className="flex gap-5">
            <a href={person.links.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:underline"><GithubLogo size={17} />GitHub</a>
            <a href={person.links.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:underline"><LinkedinLogo size={17} />LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
