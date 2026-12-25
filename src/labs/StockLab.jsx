import { useMemo, useState } from 'react'
import raw from '../models/stock.js?raw'
import { params, plan, simulate } from '../models/stock.js'
import Code from './Code'
import { Hint, Readouts } from './parts'
import { range } from './format'

const W = 760, H = 430, BASE = 390, TOP_UNITS = 340 // the chart grows if the stock goes higher
const dials = {
  service: { label: 'service target in percent', options: [80, 90, 95, 99] },
  lead: { label: 'days until delivery', options: range(1, 7) },
  late: { label: 'days a delivery can be late', options: range(0, 3) },
}

function Scene({ days, safety, reorder }) {
  const top = Math.max(TOP_UNITS, ...days.map((d) => d.stock))
  const y = (units) => BASE - (units / top) * (BASE - 30)
  const x = (i) => (i * W) / (days.length - 1)
  const line = days.map((d, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(d.stock).toFixed(1)}`).join('')
  const empty = days.flatMap((d, i) => (d.empty ? [i] : []))
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block w-full" role="img" aria-label={`Stock over ${days.length} days. The reorder point is ${Math.round(reorder)} units. Days with no stock: ${empty.length}.`}>
      <rect x="0" y={y(safety)} width={W} height={BASE - y(safety)} fill="var(--run-soft)" />
      <path d={`${line}V${BASE}H0Z`} fill="var(--ink)" fillOpacity="0.07" />
      <path key={line} d={line} pathLength="1" className="draw" fill="none" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
      <path d={`M0 ${y(reorder)}H${W}`} stroke="var(--run)" strokeWidth="2.5" strokeDasharray="8 6" />
      {empty.map((i) => <rect key={i} x={x(i) - 5} y={BASE - 84} width="10" height="84" fill="var(--hot)" className="pop" />)}
      {empty.length > 0 && <text x={Math.min(x(empty[0]) + 12, W - 90)} y={BASE - 70} className="label-wide" fontWeight="700" fill="var(--hot)">no stock</text>}
      <path d={`M0 ${BASE}H${W}`} stroke="var(--ink)" strokeWidth="2" />
      <g className="label-wide" fontWeight="600" fill="var(--run)">
        <text x="8" y={y(reorder) - 9}>reorder line</text>
        <text x="8" y={BASE - 9}>safety stock</text>
      </g>
      <text x="8" y={H - 8} className="label-wide" fill="var(--mute)">day 1</text>
      <text x={W - 8} y={H - 8} className="label-wide" textAnchor="end" fill="var(--mute)">day {days.length}</text>
    </svg>
  )
}

export default function StockLab() {
  const [p, setP] = useState(params)
  const { safety, reorder } = useMemo(() => plan(p), [p])
  const days = useMemo(() => simulate(p), [p])
  const empty = days.filter((d) => d.empty).length
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:items-start">
      <div className="scene panel lg:sticky lg:top-24">
        <Scene days={days} safety={safety} reorder={reorder} />
        <Readouts items={[
          { label: 'units of safety stock', value: Math.round(safety) },
          { label: 'reorder point, units', value: Math.round(reorder) },
          { label: 'days with no stock', value: empty, status: empty ? 'alert' : 'calm' },
        ]} />
        <Hint>set <b>service</b> to 80. You hold less stock, and some days the shelf is empty.</Hint>
      </div>
      <Code file="stock.js" raw={raw} dials={dials} values={p} onChange={(k, v) => setP((old) => ({ ...old, [k]: v }))} onReset={() => setP(params)} limit={24} result={`Safety stock: ${Math.round(safety)} units. Days with no stock: ${empty}.`} />
    </div>
  )
}
