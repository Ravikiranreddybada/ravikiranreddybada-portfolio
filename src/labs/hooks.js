import { useEffect, useRef, useState, useSyncExternalStore } from 'react'

const root = () => document.documentElement
const BAR = { light: '#ebeaf2', dark: '#15131f' }

// Theme and motion live on <html>. Every component reads that one place.
function watchRoot(onChange) {
  const observer = new MutationObserver(onChange)
  observer.observe(root(), { attributeFilter: ['data-theme', 'data-motion'] })
  return () => observer.disconnect()
}
export const useTheme = () => useSyncExternalStore(watchRoot, () => (root().dataset.theme === 'dark' ? 'dark' : 'light'))
export function setTheme(theme) {
  root().dataset.theme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', BAR[theme])
  try { localStorage.setItem('theme', theme) } catch { /* storage blocked: the choice still works for this visit */ }
}

const reduceQuery = () => matchMedia('(prefers-reduced-motion: reduce)')
function watchReduce(onChange) {
  const query = reduceQuery()
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}
const useReduced = () => useSyncExternalStore(watchReduce, () => reduceQuery().matches)
const useButton = () => useSyncExternalStore(watchRoot, () => root().dataset.motion !== 'off')
export const setMotion = (on) => { root().dataset.motion = on ? 'on' : 'off' }

// True when the page may move: the pause button is not on, and the system allows motion.
export function useMotion() {
  const reduced = useReduced()
  const button = useButton()
  return button && !reduced
}

export function useVisible() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  return [ref, visible]
}

// Calls tick at a fixed interval, only while active.
export function useClock(active, ms, tick) {
  const latest = useRef(tick)
  useEffect(() => { latest.current = tick })
  useEffect(() => {
    if (!active) return undefined
    const id = setInterval(() => latest.current(), ms)
    return () => clearInterval(id)
  }, [active, ms])
}
