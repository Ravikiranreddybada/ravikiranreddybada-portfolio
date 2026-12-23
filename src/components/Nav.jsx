import { useEffect, useRef, useState } from 'react'
import { List, Moon, Pause, Play, Sun, X } from '@phosphor-icons/react'
import { person } from '../data/profile'
import { setMotion, setTheme, useMotion, useTheme } from '../labs/hooks'

const items = [['work', 'Client work'], ['reachinbox', 'ReachInbox'], ['sahay', 'Sahay'], ['kairos', 'Kairos'], ['proof', 'Proof'], ['tools', 'Tools'], ['about', 'About']]

function useCurrentSection() {
  const [current, setCurrent] = useState(null)
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) setCurrent(e.target.id)
    }), { rootMargin: '-35% 0px -60% 0px' })
    ;['top', ...items.map(([id]) => id)].forEach((id) => observer.observe(document.getElementById(id)))
    return () => observer.disconnect()
  }, [])
  return current
}

export default function Nav() {
  const theme = useTheme()
  const motion = useMotion()
  const current = useCurrentSection()
  const [open, setOpen] = useState(false)
  const menuButton = useRef(null)
  const next = theme === 'dark' ? 'light' : 'dark'
  const icon = 'grid size-11 place-items-center hover:text-run'

  useEffect(() => {
    if (!open) return undefined
    const close = (e) => { if (e.key !== 'Escape') return; menuButton.current.focus(); setOpen(false) }
    addEventListener('keydown', close)
    return () => removeEventListener('keydown', close)
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/90 backdrop-blur-md">
      <nav aria-label="Main" className="wrap flex h-16 items-center justify-between gap-4">
        <a href="#top" className="py-2 text-lg font-extrabold tracking-tight">Ravi Kiran</a>
        <div className="hidden lg:flex">
          {items.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={current === id ? 'true' : undefined} className="border-b-4 border-transparent px-3 pb-1 xl:px-4 pt-2 hover:text-run aria-[current]:border-run aria-[current]:font-bold">{label}</a>
          ))}
        </div>
        <div className="flex items-center">
          <button type="button" onClick={() => setMotion(!motion)} aria-label={motion ? 'Pause animations' : 'Play animations'} className={`${icon} motion-reduce:hidden`}>{motion ? <Pause size={20} /> : <Play size={20} />}</button>
          <button type="button" onClick={() => setTheme(next)} aria-label={`Switch to ${next} theme`} className={icon}>{theme === 'dark' ? <Sun size={21} /> : <Moon size={21} />}</button>
          <a href={`mailto:${person.email}`} className="btn btn-solid ml-2 hidden min-h-11 sm:inline-flex">Email me</a>
          <button ref={menuButton} type="button" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} aria-controls="menu" className={`${icon} lg:hidden`}>{open ? <X size={22} /> : <List size={22} />}</button>
        </div>
      </nav>
      {open && (
        <div id="menu" className="wrap max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line pb-4 lg:hidden">
          {[...items, ['contact', 'Contact']].map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="block border-b border-line py-3 text-xl font-bold">{label}</a>)}
        </div>
      )}
    </header>
  )
}
