import { useMemo, useState } from 'react'
import raw from '../models/pace.js?raw'
import { params, schedule } from '../models/pace.js'
import Code from './Code'
import { Hint, Readouts } from './parts'
import { range } from './format'

const W = 760, H = 430, BASE = 390, TOP = 40
const EMAILS = 30
const HOURS = 5
const dials = {
  gap: { label: 'minutes between two sends', options: range(1, 5) },
  limit: { label: 'most sends in one hour', options: [6, 10, 15, 30] },
}
const x = (minute) => 14 + (minute / (HOURS * 60)) * (W - 28)
const y = (i) => BASE - 14 - (i * (BASE - TOP)) / EMAILS

function Scene({ sends, waited }) {
  const line = sends.map((s, i) => `${i ? 'H' : 'M'}${x(s.slot).toFixed(1)}${i ? 'V' : ' '}${y(i).toFixed(1)}`).join('')
  const firstWait = sends.findIndex((s) => s.waited)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block w-full" role="img" aria-label={`${sends.length} emails over time. The last one goes out at minute ${sends.at(-1).slot}. ${waited} emails waited for the hourly limit.`}>
      {range(0, HOURS - 1).map((h) => (
        <g key={h}>
          {h % 2 === 0 && <rect x={x(h * 60)} y="0" width={x(60) - x(0)} height={BASE} fill="var(--run-soft)" fillOpacity="0.55" />}
          <text x={x(h * 60) + 6} y={H - 12} className="label-wide" fill="var(--mute)">hour {h + 1}</text>
        </g>
      ))}
      <path key={line} d={line} pathLength="1" className="draw" fill="none" stroke="var(--ink)" strokeOpacity="0.35" strokeWidth="2" />
      {sends.map((s, i) => <rect key={`${i}-${s.slot}`} x={x(s.slot) - 6} y={y(i) - 4.5} width="12" height="9" rx="2" fill={s.waited ? 'var(--run)' : 'var(--ink)'} className="pop" />)}
      {firstWait > 0 && <text x={x(sends[firstWait].slot) - 12} y={y(firstWait) - 14} className="label-wide" textAnchor="end" fontWeight="700" fill="var(--run)">limit: wait</text>}
      <path d={`M0 ${BASE}H${W}`} stroke="var(--ink)" strokeWidth="2" />
    </svg>
  )
}

export default function PaceLab() {
  const [p, setP] = useState(params)
  const sends = useMemo(() => schedule(EMAILS, p), [p])
  const waited = sends.filter((s) => s.waited).length
  const last = sends.at(-1).slot
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:items-start">
      <div className="scene panel lg:sticky lg:top-24">
        <Scene sends={sends} waited={waited} />
        <Readouts items={[
          { label: 'emails sent', value: sends.length },
          { label: 'times the limit made one wait', value: waited },
          { label: 'minutes until the last send', value: last },
        ]} />
        <Hint>set <b>limit</b> to 6. The batch takes longer, but all {EMAILS} emails still go out.</Hint>
      </div>
      <Code file="pace.js" raw={raw} dials={dials} values={p} onChange={(k, v) => setP((old) => ({ ...old, [k]: v }))} onReset={() => setP(params)} limit={21} result={`${sends.length} emails sent. The last one goes out at minute ${last}.`} />
    </div>
  )
}
