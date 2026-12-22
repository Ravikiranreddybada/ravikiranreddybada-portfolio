import { useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import { List, Moon, Pause, Play, Sun, X } from '@phosphor-icons/react'
import { person } from '../data/profile'
import { setMotionOn, setTheme, useMotionOn, useTheme } from './motion-utils'

const items = [['Production', '#production'], ['Systems', '#systems'], ['Agents', '#agents'], ['Toolbelt', '#toolbelt'], ['About', '#about']]

export default function Nav() {
  const theme = useTheme()
  const motionOn = useMotionOn()
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })
  const next = theme === 'dark' ? 'light' : 'dark'

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div className="h-[3px] origin-left bg-gradient-to-r from-g via-b to-v" style={{ scaleX: progress }} />
      <nav aria-label="Main" className="mx-auto mt-3 flex h-14 w-[calc(100%-2rem)] max-w-[1176px] items-center justify-between rounded-2xl border border-line bg-bg/80 pl-5 pr-2 backdrop-blur-xl">
        <a href="#top" className="display flex items-center gap-2.5 text-[15px]">
          <span className="pu size-2.5 rounded-full bg-g" aria-hidden="true" />Ravi Kiran
        </a>
        <div className="hidden items-center lg:flex">
          {items.map(([label, href]) => <a key={href} href={href} className="rounded-lg px-3.5 py-2 text-sm text-mute transition-colors hover:text-ink">{label}</a>)}
        </div>
        <div className="flex items-center gap-1.5">
          <button onClick={() => setMotionOn(!motionOn)} aria-label={motionOn ? 'Pause animations' : 'Play animations'} className="grid size-10 place-items-center rounded-xl text-mute transition-colors hover:text-ink motion-reduce:hidden">
            {motionOn ? <Pause size={18} /> : <Play size={18} />}
          </button>
          <button onClick={() => setTheme(next)} aria-label={`Switch to ${next} theme`} className="grid size-10 place-items-center rounded-xl text-mute transition-colors hover:text-ink">
            {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          <a href={`mailto:${person.email}`} className="btn-shine hidden rounded-xl bg-g px-4 py-2 text-sm font-semibold text-on sm:inline-flex">Email me</a>
          <button onClick={() => setOpen((o) => !o)} aria-label="Menu" aria-expanded={open} className="grid size-10 place-items-center lg:hidden">
            {open ? <X size={20} /> : <List size={20} />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="mx-4 mt-2 rounded-2xl border border-line bg-bg p-2 lg:hidden">
            {[...items, ['Contact', '#contact']].map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3">{label}</a>)}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
