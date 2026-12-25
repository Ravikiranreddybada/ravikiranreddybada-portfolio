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
  return (
    <footer id="contact" className="relative z-[1] overflow-clip">
      <div className="wrap pt-24 md:pt-40">
        <h2 className="display max-w-[13ch] text-[clamp(3rem,9.5vw,8.5rem)]">Do you have a system that must be right?</h2>
        <p className="mt-8 max-w-[50ch] text-xl md:text-2xl">I am open to AI/ML, GenAI and forward-deployed engineering roles for the 2027 batch.</p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
          <a href={`mailto:${person.email}`} data-tag="email" className="link break-all text-[clamp(1.25rem,3vw,2.25rem)] font-bold">{person.email}</a>
          <button type="button" onClick={copy} className="btn"><span aria-live="polite">{note}</span></button>
        </div>
      </div>
      <div data-form="sheet" className="h-[46vh]" aria-hidden="true" />
      <div className="bg-bg">
        <div className="wrap flex flex-wrap gap-x-8 gap-y-3 py-6">
        <span className="mr-auto font-bold">{person.display}</span>
        <Out href={person.links.github}>GitHub</Out>
        <Out href={person.links.linkedin}>LinkedIn</Out>
        <Out href={SITE}>Source of this page</Out>
        </div>
      </div>
    </footer>
  )
}
