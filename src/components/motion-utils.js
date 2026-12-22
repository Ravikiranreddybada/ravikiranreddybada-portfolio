import { useSyncExternalStore } from 'react'

export const ease = [0.16, 1, 0.3, 1]
export const toneVar = { g: 'var(--g)', b: 'var(--b)', v: 'var(--v)', a: 'var(--a)', r: 'var(--r)' }

// Writes the pointer position to CSS variables. No React re-render.
export function spot(e) {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}

// Theme and motion live on <html>. Every component reads that one place.
function subscribe(onChange) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributeFilter: ['data-theme', 'data-motion'] })
  return () => observer.disconnect()
}
const store = (key, value) => {
  try { localStorage.setItem(key, value) } catch { /* storage blocked: the choice still works for this visit */ }
}
const BAR = { light: '#f6faf7', dark: '#0a100d' }

export const useTheme = () => useSyncExternalStore(subscribe, () => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'))
export function setTheme(theme) {
  document.documentElement.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', BAR[theme])
  store('theme', theme)
}

export const useMotionOn = () => useSyncExternalStore(subscribe, () => document.documentElement.dataset.motion !== 'off')
export const setMotionOn = (on) => { document.documentElement.dataset.motion = on ? 'on' : 'off' }
