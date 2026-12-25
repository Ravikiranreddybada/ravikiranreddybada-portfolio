import { useEffect, useRef } from 'react'
import { person } from '../data/profile'
import { useMotion, useTheme } from '../labs/hooks'
import { careForm, mailForm, nameForm, nameReady, photoForm, queueForm, robotForm, sheetForm } from './forms'
import { createField, rotation, TRAIL_LENGTH } from './gl'
import { clamp, follow, onFrame } from './loop'

const MANY = 14000, FEW = 7500 // pixels on a large and on a small screen
const INTRO_MS = 2000
const SCAN_MS = 6500
const TONES = ['ink', 'mute', 'line', 'run', 'own', 'hot']
const makers = { name: nameForm, airport: queueForm, robot: robotForm, mail: mailForm, care: careForm, sheet: sheetForm }
const REST = 0.3 // part of the way between two pictures in which nothing flies

function readColors() {
  const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true })
  const css = getComputedStyle(document.documentElement)
  return Object.fromEntries(TONES.map((tone) => {
    ctx.fillStyle = css.getPropertyValue(`--${tone}`)
    ctx.fillRect(0, 0, 1, 1)
    return [tone, [...ctx.getImageData(0, 0, 1, 1).data].slice(0, 3).map((v) => v / 255)]
  }))
}

// Runs the field until the returned function is called.
function start(canvas, motion, introDone) {
  const small = innerWidth < 768, count = small ? FEW : MANY
  const field = createField(canvas, count)
  if (!field) return null
  const root = document.documentElement
  let colors = readColors()
  const slots = [...document.querySelectorAll('[data-form]')].map((el) => ({ el, id: el.dataset.form, landed: 0 }))
  const trail = new Float32Array(TRAIL_LENGTH * 3).fill(-999)
  const burst = [0, 0, 0]
  const mouse = { x: -999, y: -999, seen: false, tiltX: 0, tiltY: 0 }
  let width = 0, height = 0, born = 0, dirty = true, stopped = false, image = null, lastScroll = -1

  const build = (slot) => {
    if (slot.id === 'photo' && !image) return
    slot.form = slot.id === 'photo' ? photoForm(count, colors, slot.el, image) : makers[slot.id](count, colors, slot.el)
    slot.data?.free()
    slot.data = field.load(slot.form)
    slot.data.send()
    slot.stale = false
    dirty = true
  }
  // Builds the other pictures one by one, when the browser has time.
  const later = window.requestIdleCallback ?? ((fn) => setTimeout(fn, 60))
  const buildRest = () => {
    const next = slots.find((s) => (!s.form || s.stale) && (s.id !== 'photo' || image))
    if (!next || stopped) return
    build(next)
    later(buildRest)
  }
  const resize = () => {
    const wide = innerWidth !== width
    width = innerWidth; height = innerHeight
    field.resize(width, height, Math.min(devicePixelRatio, 2))
    if (wide) slots.filter((s) => s.form && (s.id === 'name' || s.id === 'photo')).forEach(build)
    dirty = true
  }

  const place = (slot, time) => {
    const { form, el } = slot, box = el.getBoundingClientRect()
    const scale = form.flat ? 1 : Math.min(box.width / form.extent[0], box.height / form.extent[1])
    const passed = (box.top + box.height / 2 - height / 2) / height
    slot.at = [box.left + box.width / 2, box.top + box.height / 2, slot.id === 'sheet' ? Math.max(scale, box.width / 22) : scale, form.drop ?? 0]
    slot.turn = form.flat ? rotation(0, 0) : rotation(form.tilt[0] + mouse.tiltY * 0.1, form.tilt[1] + Math.sin(time / 4200) * form.sway + mouse.tiltX * 0.16 - clamp(passed, -1, 1) * 0.3)
    slot.dot = form.dot * (small && !form.flat ? 0.82 : 1)
    slot.show = 1 - slot.landed
    slot.near = box.bottom > -80 && box.top < height + 80
  }

  const draw = (time, gap) => {
    const ready = slots.filter((s) => s.form)
    if (!ready.length) return
    if (!motion && !dirty && lastScroll === scrollY) return
    dirty = false; lastScroll = scrollY
    const clock = motion ? time : 0
    mouse.tiltX = follow(mouse.tiltX, mouse.seen ? mouse.x / width - 0.5 : 0, gap, 260)
    mouse.tiltY = follow(mouse.tiltY, mouse.seen ? mouse.y / height - 0.5 : 0, gap, 260)
    ready.forEach((s) => place(s, clock))

    const next = ready.findIndex((s) => s.at[1] > height / 2)
    const b = ready[next < 0 ? ready.length - 1 : next], a = ready[next < 0 ? ready.length - 1 : Math.max(0, next - 1)]
    const between = b.at[1] - a.at[1], raw = between > 1 ? (height / 2 - a.at[1]) / between : 0
    const flown = clamp((raw - REST) / (1 - 2 * REST))
    const mix = motion ? flown : Math.round(flown)

    for (const s of ready) {
      const home = (s === a && mix < 0.02) || (s === b && mix > 0.98)
      if (s.id === 'photo') {
        s.landed = motion ? follow(s.landed, home ? 1 : 0, gap, home ? 520 : 90) : 1
        s.el.style.setProperty('--landed', s.landed.toFixed(3))
      }
    }
    if (!a.near && !b.near) { field.clear(); return }
    if (motion) for (const s of a === b ? [a] : [a, b]) if (s.near && s.form.animate) { s.form.animate(time); s.data.send() }

    // Each point of the trail follows the point before it.
    const weight = mouse.seen && motion ? 1 : 0
    for (let i = TRAIL_LENGTH - 1; i >= 0; i--) {
      const k = i * 3, x = i ? trail[k - 3] : mouse.x, y = i ? trail[k - 2] : mouse.y
      trail[k] = trail[k] < -900 ? x : follow(trail[k], x, gap, 26)
      trail[k + 1] = trail[k + 1] < -900 ? y : follow(trail[k + 1], y, gap, 26)
      trail[k + 2] = follow(Math.max(0, trail[k + 2]), weight * (1 - i / TRAIL_LENGTH) * 0.7, gap, 160)
    }
    burst[2] = follow(burst[2], 0, gap, 420)
    const intro = !motion || introDone.current ? 1 : clamp((time - born) / INTRO_MS)
    if (intro === 1) introDone.current = true
    const scan = motion && a.id === 'name' ? ((time % SCAN_MS) / SCAN_MS) * (width + 1500) - 300 : -9999
    field.draw(a, b, { mix, far: clamp(1 - (Math.abs(between) / height - 1.7) / 0.5), intro, scan, trail, burst, glow: colors.run })
  }

  const move = (e) => { if (e.pointerType !== 'touch') { mouse.x = e.clientX; mouse.y = e.clientY; mouse.seen = true } }
  const leave = () => { mouse.seen = false }
  // A click, not a press: a swipe on a phone must not break the picture.
  const press = (e) => { if (motion && !e.target.closest('a, button, input, [role=spinbutton], .panel')) { burst[0] = e.clientX; burst[1] = e.clientY; burst[2] = 1 } }
  const lost = (e) => { e.preventDefault(); root.dataset.field = 'off' }
  let stopFrames = () => {}
  let watch = null

  nameReady().catch(() => {}).then(() => {
    if (stopped) return
    resize()
    slots.filter((s) => s.id === 'name').forEach(build)
    born = performance.now()
    root.dataset.field = 'on'
    stopFrames = onFrame(draw, 1)
    watch = new ResizeObserver(() => { dirty = true; if (innerWidth !== width || innerHeight !== height) resize() })
    watch.observe(document.body)
    addEventListener('resize', resize)
    later(buildRest)
    const photo = new Image()
    photo.src = person.photo
    photo.decode().then(() => { image = photo; later(buildRest) }).catch(() => { slots.filter((s) => s.id === 'photo').forEach((s) => s.el.style.setProperty('--landed', 1)) })
  })
  addEventListener('pointermove', move, { passive: true })
  addEventListener('click', press)
  root.addEventListener('pointerleave', leave)
  canvas.addEventListener('webglcontextlost', lost)
  // The pictures on the screen change at once. The others wait until the browser has time.
  const recolor = () => {
    colors = readColors()
    slots.filter((s) => s.form).forEach((s) => { if (s.near) build(s); else s.stale = true })
    later(buildRest)
  }
  const stop = () => {
    stopped = true
    stopFrames()
    watch?.disconnect()
    removeEventListener('resize', resize)
    removeEventListener('pointermove', move)
    removeEventListener('click', press)
    root.removeEventListener('pointerleave', leave)
    canvas.removeEventListener('webglcontextlost', lost)
    slots.forEach((s) => s.data?.free())
    delete root.dataset.field
    field.destroy()
  }
  return { stop, recolor }
}

// A new canvas starts for each motion setting, because a lost WebGL context cannot start again.
export default function PixelField() {
  const theme = useTheme()
  const motion = useMotion()
  const holder = useRef(null)
  const running = useRef(null)
  const introDone = useRef(false)
  useEffect(() => {
    const canvas = document.createElement('canvas')
    holder.current.append(canvas)
    // Without WebGL the page shows the plain heading and the photo, and it hides the empty picture places.
    try { running.current = start(canvas, motion, introDone) } catch (error) { console.error('The pixel field did not start.', error) }
    if (!running.current) document.documentElement.dataset.field = 'off'
    return () => { running.current?.stop(); running.current = null; canvas.remove() }
  }, [motion])
  useEffect(() => { running.current?.recolor() }, [theme])
  return <div ref={holder} className="field" aria-hidden="true" />
}
