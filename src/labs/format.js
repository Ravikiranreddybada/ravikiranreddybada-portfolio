const TONE = { alert: 'text-hot', watch: 'text-run', quiet: 'text-run' }

export const toneOf = (status) => TONE[status] ?? 'text-ink'
export const range = (from, to, step = 1) => Array.from({ length: Math.floor((to - from) / step) + 1 }, (_, i) => from + i * step)
