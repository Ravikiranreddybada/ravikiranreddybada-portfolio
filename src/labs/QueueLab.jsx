import { useState } from 'react'
import raw from '../models/queue.js?raw'
import { params, step } from '../models/queue.js'
import Code from './Code'
import { Hint, Readouts } from './parts'
import { range, toneOf } from './format'
import { useClock, useMotion, useVisible } from './hooks'

const TICK_MS = 850
const HISTORY = 40
const JUMP = 12 // steps to show at once when motion is off
const PER_ROW = 12
const WATCH = 5
const ALERT = 10
const dials = {
  desks: { label: 'open desks', options: range(1, 8) },
  arrivals: { label: 'people that arrive per minute', options: range(1, 10) },
}

// Made-up arrivals go up and down like a real terminal. The changes add up to zero.
const WAVE = [0, 2, 4, 4, 2, 0, -2, -4, -4, -2]

function advance(s, dialValues) {
  const p = { ...dialValues, arrivals: Math.max(0, dialValues.arrivals + WAVE[s.minute % WAVE.length]) }
  const { people, wait, status } = step(s.ids.length, p)
  const all = [...s.ids, ...range(s.next, s.next + p.arrivals - 1)]
  const served = Math.min(all.length, p.desks)
  return {
    ids: all.slice(served, served + people), next: s.next + p.arrivals, minute: s.minute + 1, leaving: all.slice(0, served),
    past: [...s.past.slice(1), { wait, status }],
  }
}

// Plays the history once, so the chart has a shape from the start.
const START = { ids: range(0, 26), next: 27, minute: 0, leaving: [], past: Array(HISTORY).fill({ wait: 0, status: 'calm' }) }
const first = () => range(1, HISTORY).reduce((s) => advance(s, params), START)

const spot = (k) => {
  const row = Math.floor(k / PER_ROW), col = k % PER_ROW
  return `translate(${row % 2 ? 500 - col * 40 : 60 + col * 40}px, ${100 + row * 27}px)`
}
const deskX = (i) => 18 + i * 67
const waitY = (w) => 306 - Math.min(w, 15) * 5.6

function Scene({ state, desks }) {
  const line = state.past.map(({ wait }, i) => `${i ? 'L' : 'M'}${(i * 560) / (HISTORY - 1)} ${waitY(wait).toFixed(1)}`).join('')
  const now = state.past.at(-1)
  return (
    <svg viewBox="0 0 560 320" className="block w-full" role="img" aria-label={`Seen from above: ${state.ids.length} people wait at ${desks} open desks. The wait is ${now.wait.toFixed(1)} minutes.`}>
      {range(0, 7).map((i) => (
        <g key={i} className={i < desks ? 'text-ink' : 'text-line'}>
          <rect x={deskX(i)} y="16" width="55" height="26" fill={i < desks ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" />
          <text x={deskX(i) + 27.5} y="34" textAnchor="middle" className="label font-mono" fill={i < desks ? 'var(--bg)' : 'var(--mute)'}>{i < desks ? 'open' : 'shut'}</text>
        </g>
      ))}
      {[0, 1, 2, 3].map((r) => <path key={r} d={`M40 ${113.5 + r * 27}H520`} stroke="var(--line)" />)}
      {state.leaving.map((id, i) => <circle key={id} r="7.5" className="move leave" fill="var(--run)" style={{ transform: `translate(${deskX(i) + 27.5}px, 56px)` }} />)}
      {state.ids.map((id, k) => (
        <g key={id} className={`move ${toneOf(now.status)}`} style={{ transform: spot(k) }}>
          <circle r="7.5" fill="currentColor" className="arrive" />
          {id % 4 === 0 && <path d="M-12 -7V-12H-7M7 -12H12V-7M12 7V12H7M-7 12H-12V7" fill="none" stroke="var(--run)" strokeWidth="1.8" />}
        </g>
      ))}
      <path d={`M0 ${waitY(WATCH)}H560M0 ${waitY(ALERT)}H560`} stroke="var(--mute)" strokeDasharray="3 5" />
      <text x="4" y={waitY(ALERT) - 5} className="label font-mono" fill="var(--mute)">alert</text>
      <text x="4" y={waitY(WATCH) + 17} className="label font-mono" fill="var(--mute)">watch</text>
      <path d={`${line}V306H0Z`} className={toneOf(now.status)} fill="currentColor" fillOpacity="0.14" />
      <path d={line} className={toneOf(now.status)} fill="none" stroke="currentColor" strokeWidth="3" />
      <path d="M0 306H560" stroke="var(--ink)" strokeWidth="2" />
    </svg>
  )
}

export default function QueueLab() {
  const [p, setP] = useState(params)
  const [state, setState] = useState(first)
  const motion = useMotion()
  const [ref, visible] = useVisible()
  useClock(motion && visible, TICK_MS, () => setState((s) => advance(s, p)))

  const change = (key, value) => {
    const next = { ...p, [key]: value }
    setP(next)
    setState((s) => (motion ? advance(s, next) : range(1, JUMP).reduce((acc) => advance(acc, next), s)))
  }
  const reset = () => { setP(params); setState(first()) }
  const now = state.past.at(-1)

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-start">
      <div ref={ref} className="scene panel lg:sticky lg:top-24">
        <Scene state={state} desks={p.desks} />
        <Readouts items={[
          { label: 'people wait', value: state.ids.length },
          { label: 'minutes to wait', value: now.wait.toFixed(1), status: now.status },
          { label: 'status', value: now.status, status: now.status },
        ]} />
        <Hint>set <b>desks</b> to 4. The queue grows, then the alert line runs.</Hint>
      </div>
      <Code file="queue.js" raw={raw} dials={dials} values={p} onChange={change} onReset={reset} on={now.status} result={`${state.ids.length} people wait. ${now.wait.toFixed(1)} minutes. Status: ${now.status}.`} />
    </div>
  )
}
