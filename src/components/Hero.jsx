import { useEffect, useRef, useState } from 'react'
import { ArrowDown, GithubLogo, LinkedinLogo } from '@phosphor-icons/react'
import raw from '../models/noise.js?raw'
import { params, place } from '../models/noise.js'
import { education, experience, person } from '../data/profile'
import Code from '../labs/Code'
import { range } from '../labs/format'
import { useMotion, useTheme, useVisible } from '../labs/hooks'
import { Out } from './ui'

const FONT = '800 100px "Schibsted Grotesk Variable"'
const INTRO_MS = 1700
const PUSH = 90 // pointer radius in pixels
const EASE_MS = 110
const SCAN_MS = 5200 // one pass of the light over the name
const SCAN_WIDTH = 70
const MAX_GAP_MS = 50 // longest time that one frame may count for
const dials = {
  noise: { label: 'noise in percent', options: range(0, 100, 10) },
  dot: { label: 'dot size in pixels', options: range(5, 12) },
}
const facts = [
  ['Now', `${experience.role}, ${experience.company}`],
  ['Clients', experience.projects.map((p) => p.client).join(' and ')],
  ['Study', `B.Tech CSE (AI & ML), ${education.school}, ${education.dates.replace(' - ', ' to ')}`],
  ['Open to', 'AI/ML, GenAI and forward-deployed roles, 2027'],
]

// Draws the name off screen and returns one home position for each dot inside the letters.
function homes(width, height, dot, lines) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  ctx.font = FONT
  ctx.letterSpacing = '-3px'
  const widest = Math.max(...lines.map((l) => ctx.measureText(l).width))
  const size = Math.min((width / widest) * 100, (height / lines.length / 0.86) * 1)
  ctx.font = FONT.replace('100px', `${size}px`)
  ctx.letterSpacing = `${-0.03 * size}px`
  lines.forEach((l, i) => ctx.fillText(l, -0.05 * size, size * (0.76 + i * 0.86)))
  const { data } = ctx.getImageData(0, 0, width, height)
  const found = []
  for (let y = dot / 2; y < height; y += dot) {
    for (let x = dot / 2; x < width; x += dot) if (data[(Math.floor(y) * width + Math.floor(x)) * 4 + 3] > 120) found.push({ x, y })
  }
  return found
}

function NameField({ values }) {
  const motion = useMotion()
  const theme = useTheme()
  const canvasRef = useRef(null)
  const noise = useRef(null)
  const [ref, visible] = useVisible()
  const { noise: target, dot } = values

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const pointer = { x: -999, y: -999 }
    let dots = [], frame = 0, width = 0, height = 0, stopped = false, before = performance.now()
    const css = getComputedStyle(document.documentElement)
    const ink = css.getPropertyValue('--ink'), run = css.getPropertyValue('--run')
    noise.current ??= motion ? 100 : target

    const draw = (time) => {
      const gap = Math.min(MAX_GAP_MS, Math.max(0, time - before))
      before = time
      noise.current = motion ? noise.current + (target - noise.current) * (1 - Math.exp((-3 * gap) / INTRO_MS)) : target
      if (Math.abs(target - noise.current) < 0.4) noise.current = target
      ctx.clearRect(0, 0, width, height)
      const ease = motion ? 1 - Math.exp(-gap / EASE_MS) : 1
      const scan = motion ? ((time % SCAN_MS) / SCAN_MS) * (width + height + SCAN_WIDTH * 4) - SCAN_WIDTH * 2 : -SCAN_WIDTH * 2
      dots.forEach((d, i) => {
        const goal = place(d.home, i, { noise: noise.current })
        const dx = goal.x - pointer.x, dy = goal.y - pointer.y, near = Math.hypot(dx, dy)
        const push = near < PUSH ? (PUSH - near) / Math.max(near, 1) : 0
        d.x += (goal.x + dx * push - d.x) * ease
        d.y += (goal.y + dy * push - d.y) * ease
        const wave = motion ? 0.84 + 0.12 * Math.sin(time / 700 + d.home.x / 60 + d.home.y / 90) : 0.86
        const away = Math.hypot(d.x - d.home.x, d.y - d.home.y) > dot
        const lit = Math.abs(d.home.x + d.home.y - scan) < SCAN_WIDTH
        const s = dot * wave
        ctx.fillStyle = away || lit ? run : ink
        ctx.fillRect(d.x - s / 2, d.y - s / 2, s, s)
      })
      if (motion && visible && !stopped) frame = requestAnimationFrame(draw)
    }
    const setup = () => {
      const box = canvas.getBoundingClientRect(), ratio = Math.min(devicePixelRatio, 2)
      width = Math.round(box.width); height = Math.round(box.height)
      canvas.width = width * ratio; canvas.height = height * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      const size = width < 640 ? dot - 2 : dot
      dots = homes(width, height, size, width < 640 ? ['RAVI', 'KIRAN'] : ['RAVI KIRAN']).map((home, i) => ({ home, ...place(home, i, { noise: noise.current }) }))
      cancelAnimationFrame(frame)
      draw(performance.now())
    }
    const move = (e) => { const box = canvas.getBoundingClientRect(); pointer.x = e.clientX - box.left; pointer.y = e.clientY - box.top }
    const leave = () => { pointer.x = -999; pointer.y = -999 }
    const resize = new ResizeObserver(setup)
    document.fonts.load(FONT, 'RAVI KIRAN').finally(() => { if (!stopped) resize.observe(canvas) })
    canvas.addEventListener('pointermove', move)
    canvas.addEventListener('pointerleave', leave)
    return () => {
      stopped = true
      cancelAnimationFrame(frame)
      resize.disconnect()
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerleave', leave)
    }
  }, [motion, visible, target, dot, theme])

  return <div ref={ref}><canvas ref={canvasRef} className="block aspect-[10/5.2] w-full sm:aspect-[6.1/1]" aria-hidden="true" /></div>
}

export default function Hero() {
  const [p, setP] = useState(params)
  return (
    <section id="top" className="backdrop">
      <div className="wrap pb-12 pt-24 md:pt-28">
      <NameField values={p} />
      <div className="mt-8 grid gap-10 lg:mt-10 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
        <div className="flex flex-col">
          <h1 className="text-[clamp(1.5rem,2.6vw,2.25rem)]">{person.name}<span className="text-run"> / {person.role}</span></h1>
          <p className="mt-6 max-w-[20ch] text-[clamp(2.25rem,4.6vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.035em]">I turn noisy data into answers you can check.</p>
          <p className="mt-6 max-w-[56ch] text-lg text-mute md:text-xl">{person.sub}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#work" className="btn btn-solid">See the work<ArrowDown size={18} weight="bold" /></a>
            <Out href={person.links.github} className="btn"><GithubLogo size={20} weight="bold" />GitHub</Out>
            <Out href={person.links.linkedin} className="btn"><LinkedinLogo size={20} weight="bold" />LinkedIn</Out>
          </div>
        </div>
        <div>
          <Code file="noise.js" raw={raw} dials={dials} values={p} onChange={(k, v) => setP((old) => ({ ...old, [k]: v }))} onReset={() => setP(params)} />
          <p className="mt-3 text-[0.9375rem]"><strong>Try this:</strong> this code draws my name. Raise <b>noise</b>, then bring it back to 0.</p>
        </div>
      </div>
      <dl className="mt-14 grid gap-x-10 gap-y-6 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-4">
        {facts.map(([k, v]) => <div key={k}><dt className="text-mute">{k}</dt><dd className="mt-1 text-lg font-bold leading-snug">{v}</dd></div>)}
      </dl>
      </div>
    </section>
  )
}
