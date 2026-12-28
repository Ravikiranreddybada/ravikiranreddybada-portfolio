import { useEffect, useRef, useState } from 'react'
import { List, Moon, Pause, Play, Sun, X } from '@phosphor-icons/react'
import { person } from '../data/profile'
import { setMotion, setTheme, useMotion, useTheme } from '../labs/hooks'

const items = [['work', 'At work'], ['own', 'On my own'], ['play', 'Try it'], ['tools', 'Tools'], ['about', 'About']]
const watched = ['top', ...items.map(([id]) => id), 'proof', 'contact']

function useCurrentSection() {
  const [current, setCurrent] = useState(null)
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) setCurrent(e.target.id)
    }), { rootMargin: '-45% 0px -54% 0px' })
    watched.map((id) => document.getElementById(id)).filter(Boolean).forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
  return current
}

// One line slides below the link of the section on the screen.
function Links({ current }) {
  const bar = useRef(null)
  const list = useRef(null)
  useEffect(() => {
    const place = () => {
      const link = list.current.querySelector('[aria-current]')
      bar.current.style.opacity = link ? 1 : 0
      if (link) bar.current.style.transform = `translateX(${link.offsetLeft + 14}px) scaleX(${link.offsetWidth - 28})`
    }
    place()
    const observer = new ResizeObserver(place)
    observer.observe(list.current)
    return () => observer.disconnect()
  }, [current])
  return (
    <div ref={list} className="relative hidden lg:flex">
      {items.map(([id, label]) => (
        <a key={id} href={`#${id}`} aria-current={current === id ? 'true' : undefined} className="px-3.5 py-3 font-medium text-mute transition-colors hover:text-ink aria-[current]:text-ink">{label}</a>
      ))}
      <span ref={bar} className="nav-bar" aria-hidden="true" />
    </div>
  )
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

  const flip = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    setTheme(next, { x: r.left + r.width / 2, y: r.top + r.height / 2 })
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-bg/95 backdrop-blur-md">
      <nav aria-label="Main" className="wrap flex h-16 items-center justify-between gap-4">
        <a href="#top" className="whitespace-nowrap py-2 text-[1.0625rem] font-extrabold tracking-tight sm:text-lg">{person.display}</a>
        <Links current={current} />
        <div className="flex items-center">
          <button type="button" onClick={() => setMotion(!motion)} aria-label={motion ? 'Pause animations' : 'Play animations'} className={`${icon} motion-reduce:hidden`}>{motion ? <Pause size={20} /> : <Play size={20} />}</button>
          <button type="button" onClick={flip} aria-label={`Switch to ${next} theme`} className={icon}>{theme === 'dark' ? <Sun size={21} /> : <Moon size={21} />}</button>
          <a href={`mailto:${person.email}`} className="btn btn-solid ml-2 hidden min-h-11 sm:inline-flex">Email me</a>
          <button ref={menuButton} type="button" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} aria-controls="menu" className={`${icon} lg:hidden`}>{open ? <X size={22} /> : <List size={22} />}</button>
        </div>
      </nav>
      {open && (
        <div id="menu" data-lenis-prevent className="wrap max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line pb-4 lg:hidden">
          {[...items, ['contact', 'Contact']].map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="block border-b border-line py-3 text-xl font-bold">{label}</a>)}
        </div>
      )}
    </header>
  )
}
