export function Section({ id, title, intro, children, className = '' }) {
  return (
    <section id={id} className={`wrap py-14 md:py-20 ${className}`} aria-labelledby={`${id}-title`}>
      <div className="mb-10 md:mb-14">
        <h2 id={`${id}-title`} className="text-[clamp(2.5rem,6.5vw,5.25rem)]">{title}</h2>
        {intro && <p className="mt-5 max-w-[60ch] text-lg text-mute md:text-xl">{intro}</p>}
      </div>
      {children}
    </section>
  )
}

// Real project numbers. Blue is data. Amber is only for values that a visitor can change.
export function Facts({ items }) {
  return (
    <dl className="panel grid grid-cols-3">
      {items.map((m) => (
        <div key={m.label} className="flex flex-col-reverse justify-end border-l border-line px-3 py-4 first:border-l-0 sm:px-5">
          <dt className="mt-1 text-sm leading-tight text-mute">{m.label}</dt>
          <dd className="text-[clamp(1.75rem,3.4vw,2.75rem)] font-extrabold leading-none tracking-[-0.04em] text-run">{m.value}</dd>
        </div>
      ))}
    </dl>
  )
}

export function Points({ items, className = '' }) {
  return <ul className={className}>{items.map((p) => <li key={p} className="border-t border-line py-4 leading-relaxed">{p}</li>)}</ul>
}

export function Stack({ items }) {
  return <p className="font-mono text-[0.8125rem] leading-loose"><span className="sr-only">Built with: </span>{items.join(' / ')}</p>
}

export function Out({ href, className = 'link', children }) {
  return <a href={href} className={className} target="_blank" rel="noreferrer">{children}</a>
}
