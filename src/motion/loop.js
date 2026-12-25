// One requestAnimationFrame loop for the page. Lower order runs first, so the scroll moves before the drawing.
const MAX_GAP_MS = 50 // longest time that one frame may count for
let jobs = []
let frame = 0
let before = 0

function run(time) {
  const gap = Math.min(MAX_GAP_MS, Math.max(0, time - before))
  before = time
  jobs.forEach((job) => job.fn(time, gap))
  frame = jobs.length ? requestAnimationFrame(run) : 0
}

export function onFrame(fn, order = 0) {
  const job = { fn, order }
  jobs = [...jobs, job].sort((a, b) => a.order - b.order)
  if (!frame) { before = performance.now(); frame = requestAnimationFrame(run) }
  return () => { jobs = jobs.filter((j) => j !== job) }
}

// Moves a value towards its goal. The result is the same at 60 and at 120 frames per second.
export const follow = (from, to, gap, ms) => from + (to - from) * (1 - Math.exp(-gap / ms))
export const clamp = (v, low = 0, high = 1) => Math.min(high, Math.max(low, v))
export const smooth = (v) => { const t = clamp(v); return t * t * (3 - 2 * t) }
