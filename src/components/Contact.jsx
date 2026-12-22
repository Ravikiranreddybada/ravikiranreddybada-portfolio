import { useEffect, useRef, useState } from 'react'
import { person } from '../data/profile'
import { Out } from './ui'

const NOTE_MS = 2000
const SITE = 'https://github.com/Ravikiranreddybada/ravikiranreddybada-portfolio'

export default function Contact() {
  const [note, setNote] = useState('Copy address')
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email)
      setNote('Copied')
    } catch {
      setNote('Copy blocked. Select the address.')
    }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setNote('Copy address'), NOTE_MS)
  }
  const plain = 'underline decoration-2 underline-offset-4 hover:decoration-4'
  return (
    <footer id="contact" className="mt-12 bg-block text-white [&_:focus-visible]:outline-white">
      <div className="wrap py-20 md:py-28">
        <h2 className="max-w-[14ch] text-[clamp(2.75rem,8vw,6.5rem)]">Do you have a system that must be right?</h2>
        <p className="mt-8 max-w-[50ch] text-xl">I am open to AI/ML, GenAI and forward-deployed engineering roles for the 2027 batch.</p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a href={`mailto:${person.email}`} className="break-all text-[clamp(1.25rem,3vw,2.25rem)] font-bold underline decoration-4 underline-offset-8 hover:no-underline">{person.email}</a>
          <button type="button" onClick={copy} className="min-h-12 rounded-[0.625rem] border-2 border-white px-5 font-bold hover:bg-white hover:text-block"><span aria-live="polite">{note}</span></button>
        </div>
        <div className="mt-24 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/40 pt-6">
          <span className="mr-auto">{person.name}</span>
          <Out href={person.links.github} className={plain}>GitHub</Out>
          <Out href={person.links.linkedin} className={plain}>LinkedIn</Out>
          <Out href={SITE} className={plain}>Source of this page</Out>
        </div>
      </div>
    </footer>
  )
}
