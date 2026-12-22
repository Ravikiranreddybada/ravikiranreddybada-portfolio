import { useMemo, useState } from 'react'
import raw from '../models/episode.js?raw'
import { params, step } from '../models/episode.js'
import { random } from '../models/random.js'
import Code from './Code'
import { Hint, Readouts } from './parts'
import { range } from './format'
import { useClock, useMotion, useVisible } from './hooks'

const TICK_MS = 850
const WINDOW = 40
const CYCLE = 26
const START = 63
const dials = {
  needed: { label: 'bad frames in a row before an alert', options: range(1, 6) },
  score: { label: 'score that counts as bad, in percent', options: range(30, 90, 10) },
}

// Made-up model scores: one long phone use and two short glitches in every cycle.
const PHONE = [7, 8, 9, 10, 11, 12, 13]
const GLITCH = [1, 18, 19]
function scoreAt(i) {
  const at = i % CYCLE
  if (PHONE.includes(at)) return 74 + Math.round(random(i) * 22)
  if (GLITCH.includes(at)) return 64 + Math.round(random(i) * 12)
  return 6 + Math.round(random(i) * 34)
}

// Runs the model on all frames up to now, then keeps the visible part.
function replay(now, p) {
  let before = { run: 0, open: false }
  return range(0, now).map((i) => {
    const score = scoreAt(i)
    before = step(before, score, p)
    return { i, score, status: before.status }
  }).slice(-WINDOW)
}

const isBad = (status) => status !== 'clear'
const barY = (score) => 306 - score * 0.86

function Driver({ bad }) {
  return (
    <g>
      <rect x="14" y="14" width="186" height="164" fill="var(--bg)" stroke="var(--ink)" strokeWidth="2" />
      <path d="M46 178Q48 128 88 124H122Q162 128 164 178Z" fill="var(--figure)" />
      <rect x="82" y="50" width="46" height="60" rx="22" fill="var(--mute)" />
      <path d="M80 72Q78 42 105 42T130 72Q118 56 80 72Z" fill="var(--figure)" />
      <path d="M72 128L132 178" stroke="var(--bg)" strokeWidth="7" />
      {bad && (
        <g className="pop">
          <path d="M160 168L146 104" stroke="var(--mute)" strokeWidth="16" strokeLinecap="round" />
          <rect x="130" y="62" width="17" height="38" rx="3" fill="var(--run)" transform="rotate(10 138 81)" />
          <rect x="70" y="36" width="88" height="82" fill="none" stroke="var(--run)" strokeWidth="2.5" />
        </g>
      )}
    </g>
  )
}

function Truck({ status }) {
  const speak = status === 'alert' || status === 'sent'
  return (
    <g>
      <clipPath id="road"><rect x="216" y="0" width="330" height="190" /></clipPath>
      <g clipPath="url(#road)">
        <path d="M216 160H546" stroke="var(--ink)" strokeWidth="2" />
        <path d="M216 172H620" stroke="var(--mute)" strokeWidth="3" strokeDasharray="22 18" className="road" />
        <rect x="258" y="78" width="140" height="66" fill="var(--ink)" />
        <path d="M404 144V96H436L458 120V144Z" fill={speak ? 'var(--hot)' : 'var(--run)'} />
        <path d="M412 103H432L445 119H412Z" fill="var(--sheet)" />
        {[290, 366, 430].map((x) => <g key={x} className="wheel"><circle cx={x} cy="147" r="13" fill="var(--sheet)" stroke="var(--ink)" strokeWidth="6" /><path d={`M${x} 139V155`} stroke="var(--ink)" strokeWidth="3" /></g>)}
      </g>
      {speak && (
        <g className="pop">
          <path d="M330 14H540V54H446L432 74V54H330Z" fill="var(--hot)" />
          <text x="435" y="40" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--bg)">Put the phone down</text>
        </g>
      )}
    </g>
  )
}

function Scene({ frames, p }) {
  const now = frames.at(-1)
  return (
    <svg viewBox="0 0 560 320" className="block w-full" role="img" aria-label={`Driver camera and a truck. The last frame has a score of ${now.score} percent. Status: ${now.status}.`}>
      <Driver bad={isBad(now.status)} />
      <Truck status={now.status} />
      {frames.map(({ i, score, status }, k) => (
        <g key={i} className={`move ${isBad(status) ? 'text-run' : 'text-line'}`} style={{ transform: `translateX(${k * 14}px)` }}>
          <rect x="2" y={barY(score)} width="10" height={306 - barY(score)} fill={status === 'alert' ? 'var(--hot)' : 'currentColor'} />
          {status === 'alert' && <path d={`M7 ${barY(score) - 3}V204M7 204h16l-4 6l4 6H7`} stroke="var(--hot)" strokeWidth="2.5" fill="var(--hot)" />}
        </g>
      ))}
      <path d={`M0 ${barY(p.score)}H560`} stroke="var(--ink)" strokeWidth="1.5" strokeDasharray="3 5" className="move" />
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
    <>
      <div ref={ref} className={`scene bg-sheet ${visible ? '' : 'idle'}`}>
        <Scene frames={frames} p={p} />
        <Readouts items={[
          { label: 'bad frames', value: frames.filter((f) => isBad(f.status)).length },
          { label: 'alerts sent', value: frames.filter((f) => f.status === 'alert').length, status: 'alert' },
          { label: 'status', value: last.status, status: last.status },
        ]} />
        <Hint>set <b>needed</b> to 1. Each short glitch now sends a false alert.</Hint>
      </div>
      <Code file="episode.js" raw={raw} dials={dials} values={p} onChange={(k, v) => setP((old) => ({ ...old, [k]: v }))} onReset={() => { setP(params); setNow(START) }} on={last.status} result={`${frames.filter((f) => f.status === 'alert').length} alerts sent.`} />
    </>
  )
}
