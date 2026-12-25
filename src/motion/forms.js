// Every picture on the page is made from the same set of pixels.
// A form gives each pixel a home. x goes right, y goes up, z comes to the viewer.
import { smooth } from './loop'

const TAU = Math.PI * 2
const rand = Math.random
const spread = (size) => (rand() - 0.5) * size

// A form is filled in a mixed order. A pixel of the first letter can become part of any other picture.
function makeForm(count, colors, options) {
  const order = Uint32Array.from({ length: count }, (_, i) => i)
  for (let i = count - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [order[i], order[j]] = [order[j], order[i]] }
  const pos = new Float32Array(count * 3)
  const col = new Float32Array(count * 4)
  let used = 0
  const form = {
    pos, col, tilt: [0, 0], sway: 0, dot: 2.2, extent: [1, 1], ...options,
    place(i, x, y, z) { const k = order[i] * 3; pos[k] = x; pos[k + 1] = y; pos[k + 2] = z },
    paint(i, tone, size) { const c = colors[tone], k = order[i] * 4; col[k] = c[0]; col[k + 1] = c[1]; col[k + 2] = c[2]; if (size !== undefined) col[k + 3] = size },
    size(i, size) { col[order[i] * 4 + 3] = size },
    // Adds n pixels and returns the number of the first one.
    add(n, tone, at, size = 1) {
      const first = used
      for (let i = 0; i < n && used < count; i++, used++) {
        const [x, y, z] = at(i, n)
        form.place(used, x, y, z)
        form.paint(used, tone, size)
      }
      return first
    },
    // Hides the pixels that this picture does not need.
    close() {
      const [w, h] = form.extent
      for (let i = used; i < count; i++) { form.place(i, spread(w), spread(h), 0); form.paint(i, 'ink', 0) }
      return form
    },
    // Gives pixels the colours of an image.
    dye(first, n, data) {
      for (let i = 0; i < n; i++) { const k = order[first + i] * 4; for (let c = 0; c < 3; c++) col[k + c] = data[i * 4 + c] / 255 }
    },
    left: () => count - used,
  }
  return form
}

const onBox = (w, h, d) => {
  const faces = [w * h, w * h, w * d, w * d, h * d, h * d]
  let pick = rand() * faces.reduce((a, b) => a + b)
  const face = faces.findIndex((f) => (pick -= f) < 0)
  const x = spread(w), y = spread(h), z = spread(d)
  return face < 2 ? [x, y, face ? d / 2 : -d / 2] : face < 4 ? [x, face === 2 ? h / 2 : -h / 2, z] : [face === 4 ? w / 2 : -w / 2, y, z]
}
const onTube = (r, h) => { const a = rand() * TAU; return [Math.cos(a) * r, spread(h), Math.sin(a) * r] }
const onBall = (r) => { const z = spread(2), a = rand() * TAU, q = Math.sqrt(1 - z * z); return [Math.cos(a) * q * r, z * r, Math.sin(a) * q * r] }
const CORNERS = [[-1, -1], [1, -1], [1, 1], [-1, 1]]
const onEdges = (w, h) => { const side = Math.floor(rand() * 4), t = rand(), [a, b] = [CORNERS[side], CORNERS[(side + 1) % 4]]; return [((a[0] + (b[0] - a[0]) * t) * w) / 2, ((a[1] + (b[1] - a[1]) * t) * h) / 2, 0] }
const shift = ([x, y, z], dx, dy, dz) => [x + dx, y + dy, z + dz]

// Finds the filled cells of anything that a 2D canvas can draw.
function cells(width, height, step, draw) {
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, Math.round(width)); canvas.height = Math.max(1, Math.round(height))
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  draw(ctx)
  const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height)
  const found = []
  for (let y = step / 2; y < canvas.height; y += step) for (let x = step / 2; x < canvas.width; x += step) {
    if (data[(Math.floor(y) * canvas.width + Math.floor(x)) * 4 + 3] > 127) found.push([x, y])
  }
  return found
}

// The name. The real heading is in the page, and the pixels land exactly on its letters.
const NAME_FONT = (px) => `900 expanded ${px}px "Archivo Variable"`
export const nameReady = () => document.fonts.load(NAME_FONT(100), 'RAVI')
export function nameForm(count, colors, slot) {
  const box = slot.getBoundingClientRect()
  const lines = [...slot.querySelectorAll('[data-line]')]
  const px = parseFloat(getComputedStyle(lines[0]).fontSize)
  const draw = (ctx) => lines.forEach((line) => {
    const r = line.getBoundingClientRect()
    ctx.font = NAME_FONT(px)
    ctx.letterSpacing = getComputedStyle(line).letterSpacing
    const m = ctx.measureText(line.textContent)
    ctx.fillText(line.textContent, r.left - box.left, r.top - box.top + (r.height + m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2)
  })
  let step = Math.max(2, px / 40)
  let found = cells(box.width, box.height, step, draw)
  while (found.length > count) { step *= 1.04; found = cells(box.width, box.height, step, draw) }
  const form = makeForm(count, colors, { flat: true, dot: step * 0.84, extent: [box.width, box.height] })
  form.add(found.length, 'ink', (i) => [found[i][0] - box.width / 2, box.height / 2 - found[i][1], 0])
  return form.close()
}

// Bengaluru International Airport: people move along a queue to five counters. Three counters are open.
const PEOPLE = 22
const LANES = [2.7, 1.1, -0.5]
const LANE = 8.4, STEP_MS = 1500, TURN = 1.6
const DESKS = [-4, -2, 0, 2, 4]
const OPEN = [0, 2, 3]
const ROUTE = LANE * 3 + TURN * 2
function onRoute(s) { // s goes from the tail (0) to the front (ROUTE)
  const leg = Math.min(2, Math.floor(s / (LANE + TURN))), rest = s - leg * (LANE + TURN), way = leg % 2 ? -1 : 1
  if (rest <= LANE || leg === 2) return [way * (rest - LANE / 2), LANES[leg]]
  return [way * (LANE / 2), LANES[leg] - (rest - LANE)]
}
export function queueForm(count, colors) {
  const form = makeForm(count, colors, { extent: [11.6, 8.4], tilt: [0.62, -0.5], sway: 0.14, drop: 0.5 })
  const each = Math.floor((count * 0.52) / PEOPLE)
  const framed = Math.floor(count * 0.008)
  const body = Array.from({ length: each }, (_, i) => {
    if (i % 4 === 0) return shift(onBall(0.2), 0, 1.36, 0)
    // Feet are narrow, shoulders are wide, and the neck is narrow again.
    const y = rand() ** 0.8, a = rand() * TAU, r = y < 0.82 ? 0.11 + 0.17 * (y / 0.82) : 0.28 - 0.2 * ((y - 0.82) / 0.18)
    return [Math.cos(a) * r, y * 1.12, Math.sin(a) * r * 0.75]
  })
  const people = Array.from({ length: PEOPLE }, (_, k) => ({ first: form.add(each, 'ink', () => [0, 0, 0]), desk: DESKS[OPEN[k % OPEN.length]] }))
  const boxes = people.filter((_, k) => k % 4 === 1).map((person) => ({ person, first: form.add(framed, 'run', () => [0, 0, 0], 0.9), shape: Array.from({ length: framed }, () => onEdges(0.95, 1.95)) }))
  DESKS.forEach((x, i) => {
    const on = OPEN.includes(i)
    form.add(count * 0.026, on ? 'run' : 'line', () => shift(onBox(1.3, 0.95, 0.6), x, 0.48, -3.4))
    form.add(count * 0.012, on ? 'run' : 'line', () => shift(onBox(1.3, 0.34, 0.06), x, 2.3, -3.6))
  })
  for (const z of [3.5, 1.9, 0.3, -1.3]) form.add(count * 0.02, 'mute', () => [spread(LANE + 1.6), 0.9, z], 0.7)
  form.add(form.left(), 'line', () => [Math.round(spread(26)) * 0.44, 0, Math.round(spread(20)) * 0.44], 0.8)

  form.animate = (time) => {
    const beat = time / STEP_MS, moved = Math.floor(beat) + smooth((beat % 1) * 1.6)
    for (const [k, p] of people.entries()) {
      const u = (k + moved) % PEOPLE
      const last = u - (PEOPLE - 1) // above zero: this person walks to a counter
      const s = (Math.min(u, PEOPLE - 1) / (PEOPLE - 1)) * ROUTE
      let [x, z] = onRoute(s)
      if (last > 0) { x += (p.desk - x) * last; z += (-2.5 - z) * last }
      const size = last > 0 ? 1 - smooth((last - 0.75) * 4) : smooth(u * 2.5)
      const hop = Math.abs(Math.sin(moved * Math.PI * 2)) * 0.05
      p.at = [x, z, size]
      for (let i = 0; i < each; i++) {
        const b = body[i]
        form.place(p.first + i, x + b[0], b[1] + hop, z + b[2])
        form.paint(p.first + i, last > 0 ? 'run' : 'ink', size)
      }
    }
    for (const { person, first, shape } of boxes) for (let i = 0; i < framed; i++) {
      form.place(first + i, person.at[0] + shape[i][0], 0.86 + shape[i][1], person.at[1] + 0.35)
      form.size(first + i, person.at[2])
    }
  }
  form.animate(0)
  return form.close()
}

// Cosmos: a robot arm works, stops, and the stop is marked in red.
const WORK_MS = 6200, HOLD_MS = 3000
const turn = (y, z, a) => [y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a)]
export function robotForm(count, colors) {
  const form = makeForm(count, colors, { extent: [8.6, 8], tilt: [0.24, -0.62], sway: 0.2, drop: 2 })
  const parts = { turret: [], upper: [], fore: [], hand: [] }
  const joints = []
  const add = (part, share, tone, at) => {
    const n = Math.floor(count * share), local = Array.from({ length: n }, at)
    const item = { first: form.add(n, tone, (i) => local[i]), local }
    parts[part].push(item)
    if (tone === 'run') joints.push(item)
  }
  add('turret', 0.07, 'ink', () => shift(onTube(0.85, 0.8), 0, 0.6, 0))
  add('turret', 0.05, 'run', () => { const [x, y, z] = onTube(0.55, 1.5); return [y, x + 1.35, z] })
  add('upper', 0.15, 'ink', () => shift(onBox(0.72, 2.7, 0.62), 0, 1.4, 0))
  add('upper', 0.05, 'run', () => { const [x, y, z] = onTube(0.48, 1.2); return [y, x + 2.9, z] })
  add('fore', 0.13, 'ink', () => shift(onBox(0.54, 2.3, 0.5), 0, 1.3, 0))
  add('fore', 0.035, 'run', () => { const [x, y, z] = onTube(0.34, 0.8); return [y, x + 2.55, z] })
  add('hand', 0.03, 'ink', () => shift(onBox(0.95, 0.2, 0.4), 0, 0.42, 0))
  add('hand', 0.02, 'ink', () => shift(onBox(0.13, 0.72, 0.3), -0.42, 0.84, 0))
  add('hand', 0.02, 'ink', () => shift(onBox(0.13, 0.72, 0.3), 0.42, 0.84, 0))
  form.add(count * 0.05, 'mute', () => { const a = rand() * TAU, r = 1.1 + rand() * 0.25; return [Math.cos(a) * r, 0.12, Math.sin(a) * r] })
  for (const x of [-2.6, 0, 2.6]) form.add(count * 0.03, 'own', () => shift(onBox(0.8, 0.6, 0.8), x, 0.62, 3))
  form.add(count * 0.09, 'mute', () => shift(onBox(7.6, 0.26, 1.3), 0, 0.15, 3))
  form.add(form.left(), 'line', () => [Math.round(spread(20)) * 0.46, 0, Math.round(spread(20)) * 0.46], 0.8)
  let red = false

  form.animate = (time) => {
    const cycle = time % (WORK_MS + HOLD_MS), stopped = cycle > WORK_MS
    const t = (Math.min(cycle, WORK_MS) / WORK_MS) * TAU
    const yaw = Math.sin(t) * 0.75, a1 = 0.42 + 0.2 * Math.sin(t * 2), a2 = 1.45 + 0.3 * Math.cos(t * 2), a3 = Math.PI - a1 - a2
    const c = Math.cos(yaw), s = Math.sin(yaw)
    const elbow = [1.35 + 2.9 * Math.cos(a1), 2.9 * Math.sin(a1)]
    const wrist = [elbow[0] + 2.55 * Math.cos(a1 + a2), elbow[1] + 2.55 * Math.sin(a1 + a2)]
    const move = { turret: [0, 0, 0], upper: [1.35, 0, a1], fore: [...elbow, a1 + a2], hand: [...wrist, a1 + a2 + a3] }
    for (const [name, items] of Object.entries(parts)) {
      const [dy, dz, a] = move[name]
      for (const { first, local } of items) local.forEach(([x, ly, lz], i) => {
        const [y, z] = turn(ly, lz, a)
        const ay = y + dy, az = z + dz
        form.place(first + i, x * c + az * s, ay, az * c - x * s)
      })
    }
    if (stopped !== red) {
      red = stopped
      for (const { first, local } of joints) local.forEach((_, i) => form.paint(first + i, red ? 'hot' : 'run'))
    }
  }
  form.animate(0)
  return form.close()
}

// SupMail: 25 workers race for one email. One line gets through.
const WORKERS = 25, WINNER = 9, GATE = -0.9
export function mailForm(count, colors) {
  const form = makeForm(count, colors, { extent: [13, 7.4], tilt: [0.16, -0.36], sway: 0.16 })
  const W = 5.4, H = 3.7, MID = 3.1
  const side = (from, to, z) => () => { const t = rand(); return [MID + from[0] + (to[0] - from[0]) * t + spread(0.09), from[1] + (to[1] - from[1]) * t + spread(0.09), z + spread(0.06)] }
  form.add(count * 0.2, 'mute', () => shift(onBox(W, H, 0.7), MID, 0, 0), 0.8)
  for (const z of [0.36, -0.36]) CORNERS.forEach((a, i) => { const b = CORNERS[(i + 1) % 4]; form.add(count * 0.022, 'ink', side([a[0] * W / 2, a[1] * H / 2], [b[0] * W / 2, b[1] * H / 2], z)) })
  form.add(count * 0.05, 'own', side([-W / 2, H / 2], [0, -0.35], 0.4), 1.15)
  form.add(count * 0.05, 'own', side([W / 2, H / 2], [0, -0.35], 0.4), 1.15)
  form.add(count * 0.025, 'ink', side([-W / 2, -H / 2], [-0.7, -0.05], 0.4))
  form.add(count * 0.025, 'ink', side([W / 2, -H / 2], [0.7, -0.05], 0.4))
  const each = Math.floor(form.left() / (WORKERS + 5))
  const lines = Array.from({ length: WORKERS }, (_, k) => {
    const wins = k === WINNER, n = wins ? each * 4 : each
    const y = (k / (WORKERS - 1) - 0.5) * 7, z = Math.sin(k * 2.4) * 1.6
    const start = Array.from({ length: n }, (_, i) => i / n)
    return { wins, y, z, n, start, first: form.add(n, wins ? 'own' : 'mute', () => [0, 0, 0], wins ? 1.3 : 0.85) }
  })
  form.animate = (time) => lines.forEach((l) => {
    const end = l.wins ? MID - W / 2 : GATE - 0.5
    for (let i = 0; i < l.n; i++) {
      const u = (l.start[i] + time / 9000) % 1, bend = smooth(u)
      form.place(l.first + i, -6.4 + (end + 6.4) * u, l.y * (1 - bend * (l.wins ? 1 : 0.8)), l.z * (1 - bend))
      if (!l.wins) form.size(l.first + i, 0.85 * (1 - smooth((u - 0.82) * 5.5)))
    }
  })
  form.animate(0)
  return form.close()
}

// Sahay: one heart serves a hospital, a clinic, a lab and an insurer.
const ICONS = [
  { at: [-5, 2.5], draw: (c) => { c.fillRect(36, 8, 28, 84); c.fillRect(8, 36, 84, 28) } }, // hospital: cross
  { at: [5, 2.5], draw: (c) => { c.beginPath(); c.moveTo(50, 6); c.lineTo(96, 48); c.lineTo(82, 48); c.lineTo(82, 94); c.lineTo(60, 94); c.lineTo(60, 64); c.lineTo(40, 64); c.lineTo(40, 94); c.lineTo(18, 94); c.lineTo(18, 48); c.lineTo(4, 48); c.fill() } }, // clinic: house
  { at: [-5, -2.5], draw: (c) => { c.fillRect(32, 4, 36, 9); c.beginPath(); c.moveTo(39, 13); c.lineTo(61, 13); c.lineTo(61, 38); c.lineTo(90, 88); c.quadraticCurveTo(92, 96, 84, 96); c.lineTo(16, 96); c.quadraticCurveTo(8, 96, 10, 88); c.lineTo(39, 38); c.fill(); c.clearRect(38, 56, 24, 7) } }, // lab: flask
  { at: [5, -2.5], draw: (c) => { c.beginPath(); c.moveTo(50, 4); c.lineTo(90, 18); c.lineTo(90, 50); c.quadraticCurveTo(86, 82, 50, 97); c.quadraticCurveTo(14, 82, 10, 50); c.lineTo(10, 18); c.fill() } }, // insurer: shield
]
const BEAT_MS = 1300
const pulse = (p) => Math.exp(-(((p - 0.12) / 0.06) ** 2)) + 0.6 * Math.exp(-(((p - 0.32) / 0.07) ** 2))
export function careForm(count, colors) {
  const form = makeForm(count, colors, { extent: [13.4, 8], tilt: [0.12, -0.3], sway: 0.24 })
  const n = Math.floor(count * 0.46)
  const heart = Array.from({ length: n }, () => {
    const a = rand() * TAU, r = Math.sqrt(rand()), s = Math.sin(a)
    const x = 16 * s * s * s, y = 13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)
    return [x * r * 0.135, (y * r + 2) * 0.135, (rand() < 0.5 ? -1 : 1) * Math.sqrt(1 - r * r) * 1.05]
  })
  const first = form.add(n, 'own', (i) => heart[i])
  ICONS.forEach(({ at, draw }) => {
    const inside = cells(100, 100, 2, draw)
    form.add(count * 0.085, 'ink', () => { const [x, y] = inside[Math.floor(rand() * inside.length)]; return [at[0] + (x + spread(2) - 50) * 0.019, at[1] - (y + spread(2) - 50) * 0.019, spread(0.36)] })
  })
  const each = Math.floor(form.left() / 4)
  const links = ICONS.map(({ at }) => ({ at, first: form.add(each, 'own', () => [0, 0, 0], 0.9) }))
  form.animate = (time) => {
    const grow = 1 + 0.075 * pulse((time % BEAT_MS) / BEAT_MS)
    heart.forEach(([x, y, z], i) => form.place(first + i, x * grow, y * grow, z * grow))
    for (const l of links) for (let i = 0; i < each; i++) {
      const u = (i / each + time / 6000) % 1, r = 0.4 + 0.33 * u
      form.place(l.first + i, l.at[0] * r, l.at[1] * r * (0.75 + 0.25 * u), Math.sin(u * Math.PI) * 0.5 + spread(0.05))
    }
  }
  form.animate(0)
  return form.close()
}

// About: the pixels land in a clean grid and become the photo.
export function photoForm(count, colors, slot, image) {
  const { width, height } = slot.getBoundingClientRect()
  const cols = Math.floor(Math.sqrt((count * width) / height)), rows = Math.floor(count / cols)
  const form = makeForm(count, colors, { flat: true, dot: (width / cols) * 0.86, extent: [width, height] })
  const canvas = document.createElement('canvas')
  canvas.width = cols; canvas.height = rows
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  const scale = Math.max(cols / image.naturalWidth, rows / image.naturalHeight)
  const w = image.naturalWidth * scale, h = image.naturalHeight * scale
  ctx.drawImage(image, (cols - w) / 2, (rows - h) / 2, w, h)
  const { data } = ctx.getImageData(0, 0, cols, rows)
  const first = form.add(cols * rows, 'ink', (i) => [((i % cols) + 0.5) * (width / cols) - width / 2, height / 2 - (Math.floor(i / cols) + 0.5) * (height / rows), 0])
  form.close()
  form.dye(first, cols * rows, data)
  return form
}

// Contact: a calm sheet of pixels, all in place.
export function sheetForm(count, colors) {
  const cols = Math.floor(Math.sqrt(count * 2.6)), rows = Math.floor(count / cols)
  const form = makeForm(count, colors, { extent: [20, 7], tilt: [0.5, 0], sway: 0, dot: 2.4 })
  const at = (i) => [((i % cols) / (cols - 1) - 0.5) * 30, (Math.floor(i / cols) / (rows - 1) - 0.5) * 15]
  const first = form.add(cols * rows, 'run', (i) => [at(i)[0], 0, at(i)[1]])
  form.animate = (time) => {
    for (let i = 0; i < cols * rows; i++) {
      const [x, z] = at(i)
      const y = 0.42 * Math.sin(x * 0.55 + time / 1400) + 0.34 * Math.cos(z * 0.8 - time / 1900 + x * 0.2)
      form.place(first + i, x, y, z)
      form.size(first + i, 0.75 + y * 0.6)
    }
  }
  form.animate(0)
  return form.close()
}
