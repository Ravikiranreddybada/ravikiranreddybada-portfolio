import { useEffect, useRef } from 'react'
import { useMotion } from '../labs/hooks'
import { follow, onFrame } from './loop'

const TARGETS = 'a, button, input, [role=spinbutton]'
const IDLE = 30 // size of the free frame in pixels
const PAD = 5
const FREE_MS = 48, LOCK_MS = 62
const names = { A: 'link', BUTTON: 'button', INPUT: 'text', SPAN: 'value' }

// A detection box follows the mouse. It locks on to anything that the visitor can use.
export default function Pointer() {
  const motion = useMotion()
  const box = useRef(null)
  const tag = useRef(null)
  useEffect(() => {
    if (!motion || !matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined
    const el = box.current
    const mouse = { x: 0, y: 0, down: false }
    let now = null, target = null

    const move = (e) => {
      if (e.pointerType === 'touch') return
      mouse.x = e.clientX; mouse.y = e.clientY
      const found = e.target.closest?.(TARGETS) ?? null
      if (found !== target) {
        target = found
        el.dataset.lock = found ? 'on' : 'off'
        if (found) tag.current.textContent = found.dataset.tag ?? names[found.tagName] ?? 'item'
      }
      if (!now) now = { x: mouse.x, y: mouse.y, w: IDLE, h: IDLE }
      el.dataset.seen = 'yes'
    }
    const leave = () => { el.dataset.seen = 'no'; now = null }
    const down = () => { mouse.down = true }
    const up = () => { mouse.down = false }
    const stop = onFrame((time, gap) => {
      if (!now) return
      if (target && !target.isConnected) { target = null; el.dataset.lock = 'off' }
      const r = target?.getBoundingClientRect(), pad = mouse.down ? 0 : PAD, idle = mouse.down ? IDLE * 0.6 : IDLE
      // A locked frame leans a little towards the mouse.
      const goal = r
        ? { x: r.left + r.width / 2 + (mouse.x - r.left - r.width / 2) * 0.04, y: r.top + r.height / 2 + (mouse.y - r.top - r.height / 2) * 0.08, w: r.width + pad * 2, h: r.height + pad * 2 }
        : { x: mouse.x, y: mouse.y, w: idle, h: idle }
      const ms = r ? LOCK_MS : FREE_MS
      now = { x: follow(now.x, goal.x, gap, ms), y: follow(now.y, goal.y, gap, ms), w: follow(now.w, goal.w, gap, ms), h: follow(now.h, goal.h, gap, ms) }
      el.style.transform = `translate3d(${(now.x - now.w / 2).toFixed(2)}px, ${(now.y - now.h / 2).toFixed(2)}px, 0)`
      el.style.width = `${now.w.toFixed(2)}px`
      el.style.height = `${now.h.toFixed(2)}px`
    }, 2)
    addEventListener('pointermove', move, { passive: true })
    addEventListener('pointerdown', down, { passive: true })
    addEventListener('pointerup', up, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      stop()
      removeEventListener('pointermove', move)
      removeEventListener('pointerdown', down)
      removeEventListener('pointerup', up)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [motion])
  if (!motion) return null
  return <div ref={box} className="pointer-box" data-seen="no" data-lock="off" aria-hidden="true"><i /><i /><i /><i /><span ref={tag} /></div>
}
