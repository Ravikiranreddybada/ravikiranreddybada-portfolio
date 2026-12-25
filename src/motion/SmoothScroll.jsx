import { useEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { useMotion } from '../labs/hooks'
import { onFrame } from './loop'

// The browser looks for #work before React draws it, so a direct link needs help.
// Late fonts move the page, so it goes there again, unless the visitor has scrolled.
function openAtHash() {
  const [entry] = performance.getEntriesByType('navigation')
  const target = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)))
  if (!target || (entry && entry.type !== 'navigate')) return undefined
  const go = () => { target.scrollIntoView({ behavior: 'instant' }); return Math.round(scrollY) }
  const first = go()
  let live = true
  document.fonts.ready.then(() => { if (live && Math.abs(scrollY - first) < 2) go() })
  return () => { live = false }
}

// Smooth wheel scroll and smooth links. Touch screens keep their own scroll.
// Lenis reads scroll-padding-top from the CSS, so links stop below the menu.
export default function SmoothScroll() {
  const motion = useMotion()
  useEffect(openAtHash, [])
  useEffect(() => {
    if (!motion) return undefined
    const lenis = new Lenis({ lerp: 0.1, anchors: true, stopInertiaOnNavigate: true })
    const stop = onFrame((time) => lenis.raf(time), -1)
    return () => { stop(); lenis.destroy() }
  }, [motion])
  return null
}
