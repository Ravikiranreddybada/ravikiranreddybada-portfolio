import { useMemo, useState } from 'react'
import raw from '../models/episode.js?raw'
import { params, step } from '../models/episode.js'
import Code from './Code'
import { Hint, Readouts } from './parts'
import { range } from './format'
import { useClock, useMotion, useVisible } from './hooks'

const TICK_MS = 850
const WINDOW = 40
const CYCLE = 26
const START = 58 // the first frame of a problem, so a still page shows an alert
const dials = {
  clear: { label: 'safe checks in a row before the problem counts as over', options: range(1, 5) },
}

// Made-up answers from the picture check. In every cycle the belt is off two times.
// Frame 11 is a doubtful picture: the belt is off, but the check says it is on.
const BELT_OFF = [6, 7, 8, 9, 10, 12, 13, 14, 21, 22]
const beltOffAt = (i) => BELT_OFF.includes(i % CYCLE)

// Runs the model on all frames up to now, then keeps the visible part.
function replay(now, p) {
  let before = { good: 0, open: false }
  return range(0, now).map((i) => {
    const beltOff = beltOffAt(i)
    before = step(before, beltOff, p)
    return { i, beltOff, status: before.status }
  }).slice(-WINDOW)
}

const barY = (beltOff) => (beltOff ? 238 : 288)

function Driver({ beltOff }) {
  return (
    <g>
      <rect x="14" y="14" width="186" height="164" fill="var(--bg)" stroke="var(--ink)" strokeWidth="2" />
      <path d="M46 178Q48 128 88 124H122Q162 128 164 178Z" fill="var(--figure)" />
      <rect x="82" y="50" width="46" height="60" rx="22" fill="var(--mute)" />
      <path d="M80 72Q78 42 105 42T130 72Q118 56 80 72Z" fill="var(--figure)" />
      {beltOff
        ? <rect x="40" y="118" width="130" height="54" fill="none" stroke="var(--hot)" strokeWidth="3" className="pop" />
        : <path d="M70 127L136 178" stroke="var(--run)" strokeWidth="9" />}
    </g>
  )
}

function Truck({ status }) {
  const speak = status === 'alert'
  return (
    <g>
      <clipPath id="road"><rect x="216" y="0" width="330" height="190" /></clipPath>
      <g clipPath="url(#road)">
        <path d="M216 160H546" stroke="var(--ink)" strokeWidth="2" />
        <path d="M216 172H620" stroke="var(--mute)" strokeWidth="3" strokeDasharray="22 18" className="road" />
        <rect x="258" y="78" width="140" height="66" fill="var(--ink)" />
        <path d="M404 144V96H436L458 120V144Z" fill={status === 'clear' ? 'var(--run)' : 'var(--hot)'} />
        <path d="M412 103H432L445 119H412Z" fill="var(--sheet)" />
        {[290, 366, 430].map((x) => <g key={x} className="wheel"><circle cx={x} cy="147" r="13" fill="var(--sheet)" stroke="var(--ink)" strokeWidth="6" /><path d={`M${x} 139V155`} stroke="var(--ink)" strokeWidth="3" /></g>)}
      </g>
      {speak && (
        <g className="pop">
          <path d="M330 14H540V54H446L432 74V54H330Z" fill="var(--hot)" />
          <text x="435" y="40" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--bg)">Wear your seatbelt</text>
        </g>
      )}
    </g>
  )
}

function Scene({ frames }) {
  const now = frames.at(-1)
  return (
    <svg viewBox="0 0 560 320" className="block w-full" role="img" aria-label={`Driver camera and a truck. In the last frame the seatbelt is ${now.beltOff ? 'off' : 'on'}. Status: ${now.status}.`}>
      <Driver beltOff={now.beltOff} />
      <Truck status={now.status} />
      {frames.map(({ i, beltOff, status }, k) => (
        <g key={i} className={`move ${beltOff ? 'text-run' : 'text-line'}`} style={{ transform: `translateX(${k * 14}px)` }}>
          <rect x="2" y={barY(beltOff)} width="10" height={306 - barY(beltOff)} fill={status === 'alert' ? 'var(--hot)' : 'currentColor'} />
          {status === 'alert' && <path d={`M7 ${barY(beltOff) - 3}V204M7 204h16l-4 6l4 6H7`} stroke="var(--hot)" strokeWidth="2.5" fill="var(--hot)" />}
        </g>
      ))}
      <path d="M0 306H560" stroke="var(--ink)" strokeWidth="2" />
    </svg>
  )
}

export default function EpisodeLab() {
  const [p, setP] = useState(params)
  const [now, setNow] = useState(START)
  const motion = useMotion()
  const [ref, visible] = useVisible()
  useClock(motion && visible, TICK_MS, () => setNow((n) => (n >= START + CYCLE * 20 ? START : n + 1)))
  const frames = useMemo(() => replay(now, p), [now, p])
  const last = frames.at(-1)

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-start">
      <div ref={ref} className={`scene panel lg:sticky lg:top-24 ${visible ? '' : 'idle'}`}>
        <Scene frames={frames} />
        <Readouts items={[
          { label: 'checks with no seatbelt', value: frames.filter((f) => f.beltOff).length },
          { label: 'alerts to the manager', value: frames.filter((f) => f.status === 'alert').length, status: 'alert' },
          { label: 'status', value: last.status, status: last.status },
        ]} />
        <Hint>set <b>clear</b> to 1. One doubtful picture now sends the manager a second alert for the same problem.</Hint>
      </div>
      <Code file="episode.js" raw={raw} dials={dials} values={p} onChange={(k, v) => setP((old) => ({ ...old, [k]: v }))} onReset={() => { setP(params); setNow(START) }} on={last.status} result={`${frames.filter((f) => f.status === 'alert').length} alerts sent to the manager.`} />
    </div>
  )
}
