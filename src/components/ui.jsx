export function Section({ id, title, intro, children, className = '' }) {
  return (
    <section id={id} className={`wrap py-20 md:py-32 ${className}`} aria-labelledby={`${id}-title`}>
      <div className="mb-10 md:mb-14">
        <h2 id={`${id}-title`} className="display rise text-[clamp(3rem,8.5vw,7.5rem)]">{title}</h2>
        {intro && <p className="mt-5 max-w-[60ch] text-lg text-mute md:text-xl">{intro}</p>}
      </div>
      {children}
    </section>
  )
}

export function Stack({ items }) {
  return <p className="font-mono text-[0.8125rem] leading-loose text-mute"><span className="sr-only">Built with: </span>{items.join(' / ')}</p>
}

export function Out({ href, className = 'link', children }) {
  return <a href={href} className={className} target="_blank" rel="noreferrer">{children}</a>
}
