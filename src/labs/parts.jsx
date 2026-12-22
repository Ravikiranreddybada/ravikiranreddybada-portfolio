import { toneOf } from './format'

export function Readouts({ items }) {
  return (
    <dl className="grid grid-cols-3 border-t border-line">
      {items.map(({ label, value, status }) => (
        <div key={label} className="flex flex-col-reverse justify-end border-l border-line px-3 py-3 first:border-l-0 sm:px-4">
          <dt className="text-sm leading-tight text-mute">{label}</dt>
          <dd className={`text-2xl font-extrabold tabular-nums tracking-tight ${toneOf(status)}`}>{value}</dd>
        </div>
      ))}
    </dl>
  )
}

export function Hint({ children }) {
  return <p className="border-t border-line px-4 py-3 text-[0.9375rem] leading-snug"><strong>Try this:</strong> {children}</p>
}
