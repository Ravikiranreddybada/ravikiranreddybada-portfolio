import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowCounterClockwise } from '@phosphor-icons/react'

const REPO = 'https://github.com/Ravikiranreddybada/ravikiranreddybada-portfolio/blob/main/src/models'
const TOKEN = /(\/\/.*$)|('[^']*')|\b(import|from|export|const|let|function|return|if|new|true|false|null)\b/g
const DRAG_PX = 14 // pointer distance for one step
const SAY_MS = 1000 // screen readers hear the result after the last change

function paint(text) {
  const parts = []
  let last = 0
  for (const m of text.matchAll(TOKEN)) {
    parts.push(text.slice(last, m.index))
    const kind = m[1] ? 'text-mute' : m[2] ? 'text-run' : 'font-bold'
    parts.push(<span key={m.index} className={kind}>{m[0]}</span>)
    last = m.index + m[0].length
  }
  return [...parts, text.slice(last)]
}

// Splits the raw file into lines. "//@name" marks the line that runs for that state.
function parse(raw, dials) {
  return raw.trimEnd().split('\n').map((line) => {
    const [text, tag] = line.split(/\s*\/\/@/)
    const key = text.match(/^ {2}(\w+): \S+,/)?.[1]
    return { text, tag, param: key && dials[key] ? key : null, note: text.split('//')[1]?.trim() }
  })
}

function Dial({ name, dial, value, onChange }) {
  const drag = useRef(null)
  const { options, label } = dial
  const at = options.indexOf(value)
  const go = (i) => {
    const next = options[Math.min(options.length - 1, Math.max(0, i))]
    if (next !== value) onChange(name, next)
  }
  const keys = { ArrowUp: at + 1, ArrowRight: at + 1, ArrowDown: at - 1, ArrowLeft: at - 1, Home: 0, End: options.length - 1 }
  return (
    <span className="dial">
      <button type="button" aria-label={`Less: ${label}`} aria-disabled={at === 0} onClick={() => go(at - 1)}>−</button>
      <span
        className="dial-value" role="spinbutton" tabIndex={0} aria-label={label}
        aria-valuenow={value} aria-valuemin={options[0]} aria-valuemax={options.at(-1)}
        onKeyDown={(e) => { if (e.key in keys) { e.preventDefault(); go(keys[e.key]) } }}
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); drag.current = { x: e.clientX, at } }}
        onPointerMove={(e) => { if (drag.current) go(drag.current.at + Math.round((e.clientX - drag.current.x) / DRAG_PX)) }}
        onPointerUp={() => { drag.current = null }}
        onPointerCancel={() => { drag.current = null }}
      >{value}</span>
      <button type="button" aria-label={`More: ${label}`} aria-disabled={at === options.length - 1} onClick={() => go(at + 1)}>+</button>
    </span>
  )
}

// Shows a model file. The page also imports this file and runs it.
export default function Code({ file, raw, dials, values, onChange, onReset, on, limit, result }) {
  const all = useMemo(() => parse(raw, dials), [raw, dials])
  const [full, setFull] = useState(!limit)
  const [said, setSaid] = useState('')
  const latest = useRef(result)
  const timer = useRef(0)
  useEffect(() => { latest.current = result })
  useEffect(() => () => clearTimeout(timer.current), [])
  const change = (key, value) => {
    onChange(key, value)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setSaid(latest.current ?? ''), SAY_MS)
  }
  const lines = full ? all : all.slice(0, limit)
  return (
    <figure className="flex flex-col bg-sheet">
      <figcaption className="flex min-h-12 items-center justify-between gap-3 border-b border-line px-4 font-mono text-xs">
        <a className="link" href={`${REPO}/${file}`} target="_blank" rel="noreferrer">{file}</a>
        {onReset && <button type="button" onClick={onReset} className="inline-flex min-h-11 items-center gap-2 hover:text-run"><ArrowCounterClockwise size={15} weight="bold" />Reset</button>}
      </figcaption>
      <p className="sr-only" role="status">{said}</p>
      <div className="code grow py-3">
        {lines.map(({ text, tag, param, note }, i) => (
          <span key={i} className={`code-line ${param ? 'code-param' : ''}`} data-on={Boolean(tag) && tag === on}>
            {param
              ? <>{`  ${param}: `}<Dial name={param} dial={dials[param]} value={values[param]} onChange={change} /><span className="text-mute">{`  ${note}`}</span></>
              : paint(text)}
          </span>
        ))}
      </div>
      {limit && <button type="button" aria-expanded={full} onClick={() => setFull(!full)} className="min-h-12 border-t border-line px-4 text-left font-bold hover:text-run">{full ? 'Show less code' : `Show all ${all.length} lines`}</button>}
    </figure>
  )
}
