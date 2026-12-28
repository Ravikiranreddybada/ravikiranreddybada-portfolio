// Project art. A main project has a title, one calm drawing and three numbers.
// Only one thing moves in each drawing, so the words stay easy to read.
import { more, office, personal, sections, toolCards, awardCards } from './content.js'
import { ON_TOKEN, cycle, measure, note, stroke, text, tokens, wrap } from './kit.js'

const { yellow, pink, mint, sky, lilac } = tokens
const range = (n) => Array.from({ length: n }, (_, i) => i)
// Fixed pseudo-random value from 0 to 1, so each build draws the same picture.
const rnd = (i) => { const v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v) }
const COLUMNS = [{ x: 0, label: 240 }, { x: 338, label: 190 }, { x: 556, label: 225 }]
const STILL_PEN = '.pen,.write{animation:none}'
const lines = (rows, x, y, size, lead, fill, font) => rows.map((l, i) => text(x, y + i * lead, l, size, fill, font)).join('')

// Airport: a queue in the five colours flows to the open counters. The corners mark what the camera sees.
function airport(c, narrow) {
  const right = narrow ? 212 : 500, x0 = narrow ? 58 : 62, r = narrow ? 34 : 36, wide = narrow ? 38 : 44
  const rows = [24, 24 + 2 * r, 24 + 4 * r], end = right + r + wide / 2 + 2
  const lane = `M-30 ${rows[0]}H${right}a${r} ${r} 0 0 1 0 ${2 * r}H${x0}a${r} ${r} 0 0 0 0 ${2 * r}H${end}`
  const len = right + 30 + (right - x0) + (end - x0) + 2 * Math.PI * r
  const part = len / (narrow ? 10 : 15)
  const queue = cycle.map((color, i) => `<path d="${lane}" fill="none" stroke="${color}" stroke-width="${wide}" stroke-dasharray="${part.toFixed(2)} ${(part * 4).toFixed(2)}" stroke-dashoffset="${(-part * i).toFixed(2)}"/>`).join('')

  const n = narrow ? 24 : 40, gap = len / n
  const at = (i) => `offset-path:path('${lane}');offset-distance:${(i * gap).toFixed(1)}px`
  const people = range(n).map((i) => `<circle class="p${i === n - 1 ? ' q' : ''}" r="${narrow ? 7 : 8}" fill="${ON_TOKEN}" style="${at(i)};--a:${(i * gap).toFixed(1)}px;--b:${((i + 1) * gap).toFixed(1)}px"/>`).join('')
  // The camera corners stay in place. People step through them.
  const seen = (narrow ? [4, 12, 20] : [7, 20, 33]).map((i) => `<path d="M-15-7v-8h8M7-15h8v8M15 7v8h-8M-7 15h-8v-8" fill="none" stroke="${ON_TOKEN}" stroke-width="3.5" style="offset-rotate:0deg;${at(i)}"/>`).join('')

  const dx = narrow ? 316 : 640, dw = c.w - dx, dh = 32, size = narrow ? 17 : 22
  const step = (rows[2] + wide / 2 - dh - 2) / 4
  const desks = [null, null, sky, lilac, mint].map((color, i) => {
    const y = 2 + i * step, mid = y + dh / 2, bend = (end + dx) / 2
    const label = (word, fill) => text(dx + (narrow ? 10 : 16), mid + size * 0.35, word, size, fill, 'Big')
    if (!color) return `<rect x="${dx + 1.5}" y="${y + 1.5}" width="${dw - 3}" height="${dh - 3}" fill="none" stroke="${c.soft}" stroke-width="3"/>${label('Closed', c.soft)}`
    return `<path d="M${end - 1} ${rows[2] + (i - 3) * 13}C${bend} ${rows[2] + (i - 3) * 13} ${bend} ${mid} ${dx + 1} ${mid}" fill="none" stroke="${color}" stroke-width="13"/><rect x="${dx}" y="${y}" width="${dw}" height="${dh}" fill="${color}"/>${label('Open', ON_TOKEN)}`
  }).join('')

  const h = rows[2] + wide / 2
  const body = queue + people + seen + desks
    + (narrow
      ? note(4, h + 38, 'how long is the queue?', c, 0, 32, -1) + note(110, h + 70, 'how long is the wait?', c, 0, 32, -1)
      : note(60, h + 46, 'how long is the queue? how long is the wait?', c, 0, 42, -1))
  return { h: h + (narrow ? 80 : 56), body, css: '.p{offset-rotate:0deg;animation:p 2.6s cubic-bezier(.6,0,.3,1) infinite}.q{animation-name:p,q}@keyframes p{0%,35%{offset-distance:var(--a)}100%{offset-distance:var(--b)}}@keyframes q{0%,60%{opacity:1}95%,100%{opacity:0}}' }
}

const arm = (x, y, [a, b, d], joint) => {
  const go = (px, py, deg, l) => [px + l * Math.cos((deg * Math.PI) / 180), py + l * Math.sin((deg * Math.PI) / 180)]
  const elbow = go(x, y, a, 58), wrist = go(...elbow, b, 50), at = (p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`
  const claw = `<g transform="translate(${at(wrist)}) rotate(${d})"><path d="M0 0H10M10-11V11M10-11H23M10 11H23" fill="none" stroke="${ON_TOKEN}" stroke-width="6"/></g>`
  return `<path d="M${x - 24} ${y + 24}H${x + 24}L${x + 13} ${y}H${x - 13}Z" fill="${ON_TOKEN}"/><path d="M${x} ${y}L${at(elbow)}L${at(wrist)}" fill="none" stroke="${ON_TOKEN}" stroke-width="15" stroke-linejoin="round" stroke-linecap="round"/>${claw}${[[x, y], elbow, wrist].map((p) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4" fill="${joint}"/>`).join('')}`
}

// Cosmos: video frames. The arm moves, then every frame shows the same pose.
function robot(c, narrow) {
  const moving = narrow ? 2 : 3, n = moving * 2, fw = c.w / n, fh = 178
  const poses = [[-125, -40, 50], [-100, -10, 80], [-75, 15, 90]]
  const held = [-62, 28, 90]
  const frames = range(n).map((i) => {
    const stopped = i >= moving, fill = stopped ? pink : [mint, sky, mint][i]
    return `<rect x="${(i * fw).toFixed(1)}" width="${(fw + 0.4).toFixed(1)}" height="${fh}" fill="${fill}"/>${i ? `<rect x="${(i * fw - 1.5).toFixed(1)}" width="3" height="${fh}" fill="${ON_TOKEN}"/>` : ''}<g transform="translate(${(i * fw + fw * (stopped ? 0.28 : 0.38)).toFixed(1)} ${narrow ? 136 : 142}) scale(${narrow ? 0.74 : 1})">${arm(0, 0, stopped ? held : poses[i], fill)}</g>`
  }).join('')
  const mark = `<rect class="v" x="0" y="-8" width="4" height="${fh + 16}" fill="${c.ink}"/>`
  const sx = moving * fw
  const body = frames + mark + (narrow
    ? note(20, fh + 38, 'it moves', c, 0, 33, -1) + note(sx + 4, fh + 38, 'same pose: it stopped', c, 0, 31, -1) + note(sx + 60, fh + 70, 'so, why?', c, 0, 33, -1)
    : note(130, fh + 44, 'it moves', c, 0, 43, -1) + note(sx + 30, fh + 44, 'same pose: stopped. why?', c, 0, 43, -1))
  return { h: fh + (narrow ? 80 : 54), body, css: `.v{animation:v 12s linear infinite}@keyframes v{to{transform:translateX(${c.w - 4}px)}}` }
}

// SupMail: 25 workers race for one email. One gets it.
function race(c, narrow) {
  const n = 25, lh = 8, wall = narrow ? 236 : 520, win = 11, mx = narrow ? 336 : 724, h = n * lh
  const y = (win + 0.5) * lh
  const tracks = range(n).filter((i) => i !== win).map((i) => {
    const v = rnd(i), stop = wall - 14 - v * (narrow ? 60 : 130)
    return `<rect class="r" y="${i * lh}" width="${stop.toFixed(0)}" height="${lh + 0.3}" fill="${cycle[(i * 2) % 5]}" style="animation-delay:${(v * 0.5).toFixed(2)}s"/>`
  }).join('')
  const k = narrow ? 1 : 1.35
  const envelope = `<g transform="translate(${mx} ${y}) scale(${k})"><rect x="-52" y="-34" width="104" height="68" fill="${mint}" stroke="${ON_TOKEN}" stroke-width="4"/><path d="M-52-34L0 9L52-34" fill="none" stroke="${ON_TOKEN}" stroke-width="4"/></g>`
  const body = `${tracks}<rect class="r" y="${win * lh - 3}" width="${mx - 52 * k}" height="${lh + 6}" fill="${c.ink}"/>${envelope}`
    + (narrow
      ? note(4, h + 34, '25 workers, one email.', c, 0, 32, -1) + note(110, h + 66, 'one wins. the rest stop.', c, 0, 32, -1)
      : note(20, h + 44, '25 workers, one email', c, 0, 43, -1) + note(500, h + 30, 'one wins. the rest stop.', c, 0, 40, -2))
  return { h: h + (narrow ? 76 : 54), body, css: '.r{transform-origin:0 0;animation:r 9s cubic-bezier(.2,.7,.2,1) infinite}@keyframes r{0%,72%{transform:none}76%{transform:scaleX(.04)}92%,100%{transform:none}}' }
}

// Sahay: four organisations share one engine. The write waits for a person.
function care(c, narrow) {
  const { w } = c
  const mid = narrow ? 120 : 112, join = narrow ? 150 : 300, stop = narrow ? 226 : 520, on = narrow ? 296 : 616
  const ys = narrow ? [20, 84, 152, 218] : [18, 80, 144, 206]
  const paths = ['Hospital', 'Clinic', 'Lab', 'Insurer'].map((o, i) => `<path d="M0 ${ys[i]}H${narrow ? 78 : 130}C${join - 40} ${ys[i]} ${join - 60} ${mid} ${join + 8} ${mid}" fill="none" stroke="${[mint, sky, yellow, lilac][i]}" stroke-width="34"/>${text(8, ys[i] + 7, o, narrow ? 20 : 22, ON_TOKEN, 'Big')}`).join('')
  const beat = narrow ? `M${join} ${mid}H${stop}` : `M${join} ${mid}H372L388 ${mid - 34}L412 ${mid + 30}L432 ${mid - 16}L442 ${mid}H${stop}`
  const tx = (stop + on) / 2
  const body = `${paths}<path d="${beat}" fill="none" stroke="${mint}" stroke-width="34" stroke-linejoin="round"/>`
    + `<g class="g"><path d="M${on} ${mid}H${w - 34}" stroke="${mint}" stroke-width="34"/><path d="M${w - 36} ${mid - 34}L${w} ${mid}L${w - 36} ${mid + 34}Z" fill="${mint}"/>${text(on + (narrow ? 4 : 14), mid + 7, narrow ? 'Book' : 'Book the visit', narrow ? 20 : 22, ON_TOKEN, 'Big')}</g>`
    + stroke(`M${tx - 22} ${mid + 2}L${tx - 5} ${mid + 22}L${tx + 27} ${mid - 30}`, c, 0, 7)
    + (narrow
      ? note(190, 206, 'waits here until', c, 0, 32, -2) + note(190, 234, 'the patient says yes', c, 0, 32, -2)
      : note(tx - 120, mid + 98, 'waits here until the patient says yes', c, 0, 41, -2))
  return { h: narrow ? 246 : 228, body, css: `.g{transform-origin:${on}px ${mid}px;animation:g 11s cubic-bezier(.3,0,.1,1) infinite}@keyframes g{0%,60%{transform:none}64%,78%{transform:scaleX(0)}88%,100%{transform:none}}` }
}

// The font has no arrow, so "a → b" gets a drawn one. Returns the art and its true width.
function figure(value, x, y, size, color) {
  const say = (v, at) => text(at.toFixed(1), y, v, size, color, 'Big')
  const [from, to] = value.split(' → ')
  const w = measure(from, size, 'Big')
  if (!to) return { w, body: say(from, x) }
  const a = x + w + size * 0.24, b = a + size * 0.72, my = y - size * 0.34, head = size * 0.2
  const shaft = `<path d="M${a.toFixed(1)} ${my}H${b.toFixed(1)}M${(b - head).toFixed(1)} ${my - head}L${b.toFixed(1)} ${my}L${(b - head).toFixed(1)} ${my + head}" fill="none" stroke="${color}" stroke-width="${size * 0.1}"/>`
  const end = b + size * 0.24
  return { w: end + measure(to, size, 'Big') - x, body: say(from, x) + shaft + say(to, end) }
}

function numbers(items, c, narrow, y) {
  // One number has the full width, so its label goes below it and can be a full sentence.
  if (items.length === 1) {
    const [[value, label]] = items
    const size = narrow ? 44 : 52, small = narrow ? 18 : 24, lead = small * 1.25
    const rows = wrap(label, small, c.w - 4)
    const labelY = y + size * 0.85 + small * 1.5
    return { h: labelY - y + (rows.length - 1) * lead + 14,
      body: figure(value, 0, y + size * 0.85, size, c.figure).body + lines(rows, 0, labelY, small, lead, c.soft) }
  }
  if (narrow) {
    const size = 34, step = 62
    return { h: items.length * step, body: items.map(([v, l], i) => {
      const fig = figure(v, 0, y + 32 + i * step, size, c.figure)
      const x = Math.max(116, fig.w + 14)
      const rows = wrap(l, 17, c.w - x)
      return fig.body + lines(rows, x, y + (rows.length > 1 ? 17 : 27) + i * step, 17, 21, c.soft)
    }).join('') }
  }
  // The columns start at the same place in every project. The first and last fit the longest figures.
  return { h: 120, body: items.map(([v, l], i) =>
    figure(v, COLUMNS[i].x, y + 44, 52, c.figure).body + lines(wrap(l, 24, COLUMNS[i].label), COLUMNS[i].x, y + 80, 24, 30, c.soft)).join('') }
}

const main = (p, draw, section) => (c, narrow) => {
  const full = narrow ? 42 : 60, sub = narrow ? 19 : 26
  // A long name gets a smaller size, so it stays on one line.
  const size = Math.min(full, Math.floor(full * (c.w - 8) / measure(p.name, full, 'Big')))
  const title = text(-2, size * 0.86, p.name, size, c[section], 'Big', 'letter-spacing="-1"')
  const kindY = size * 0.86 + (narrow ? 30 : 40)
  const tag = wrap(p.tagline, sub, c.w - 4)
  const tagY = kindY + (narrow ? 32 : 40), lead = sub * 1.3
  const top = tagY + (tag.length - 1) * lead + 26
  const art = draw(c, narrow)
  const nums = p.numbers ? numbers(p.numbers, c, narrow, top + art.h + 14) : { h: -8, body: '' }
  return [c.w, top + art.h + 14 + nums.h,
    title + text(0, kindY, p.kind, sub, c.soft) + lines(tag, 0, tagY, sub, lead, c.ink) + `<g transform="translate(0 ${top})">${art.body}</g>` + nums.body,
    STILL_PEN + art.css]
}

// Cooling plant: the chillers as a still 3D block drawing.
function plant(x, y, k) {
  const at = (i, j, z) => `${((i - j) * 17.3).toFixed(1)} ${((i + j) * 10 - z).toFixed(1)}`
  const box = (i, j) => {
    const [a, b, z] = [i + 0.68, j + 1.5, 17]
    const face = (points, fill) => `<path d="M${points.join('L')}Z" fill="${fill}" stroke="${ON_TOKEN}" stroke-width="1.6" stroke-linejoin="round"/>`
    return face([at(i, b, 0), at(a, b, 0), at(a, b, z), at(i, b, z)], sky) + face([at(a, j, 0), at(a, b, 0), at(a, b, z), at(a, j, z)], ON_TOKEN) + face([at(i, j, z), at(a, j, z), at(a, b, z), at(i, b, z)], '#fff')
  }
  const floor = `<path d="M${[at(-0.4, -0.4, 0), at(4.1, -0.4, 0), at(4.1, 4, 0), at(-0.4, 4, 0)].join('L')}Z" fill="#a9dbff" stroke="${ON_TOKEN}" stroke-width="1.6"/>`
  return `<g transform="translate(${x} ${y}) scale(${k})">${floor}${range(4).flatMap((i) => [box(i, 0), box(i, 2.1)]).join('')}</g>`
}

// The opener of a section: a large plain title with a short line in the section colour.
const opener = ({ title, side }, id) => (c, narrow) => {
  const size = narrow ? 44 : 58
  const words = narrow
    ? lines(side, 0, 100, 18, 24, c.soft)
    : side.map((l, i) => text(c.w, 36 + i * 32, l, 24, c.soft, 'Txt', 'text-anchor="end"')).join('')
  return [c.w, narrow ? 138 : 92, `${text(-2, size * 0.86, title, size, c.ink, 'Big', 'letter-spacing="-1.2"')}<rect y="${size + 8}" width="${measure(title, size, 'Big').toFixed(0)}" height="8" fill="${c[id]}"/>${words}`]
}

// A small project: one flat colour block with its number, then the words. Nothing moves.
const row = (p) => (c, narrow) => {
  const kind = p.tag ?? sections[p.section].tag, color = c[p.section]
  if (narrow) {
    const words = wrap(p.text, 17, c.w - 4), label = wrap(p.label, 16, c.w - measure(p.value, 34, 'Big') - 42)
    return [c.w, 122 + words.length * 23, `<rect width="${c.w}" height="62" fill="${tokens[p.tone]}"/>${text(12, 43, p.value, 34, ON_TOKEN, 'Big')}${lines(label, measure(p.value, 34, 'Big') + 28, label.length > 1 ? 27 : 37, 16, 20, ON_TOKEN)}`
      + text(0, 94, p.name, 26, color, 'Big') + text(measure(p.name, 26, 'Big') + 12, 94, kind, 16, c.soft) + lines(words, 0, 120, 17, 23, c.ink)]
  }
  const left = 268
  const words = wrap(p.text, 23, c.w - left)
  const tall = Math.max(132, 58 + words.length * 30)
  return [c.w, tall + 10, `<rect width="${left - 24}" height="${tall}" fill="${tokens[p.tone]}"/>${text(14, 56, p.value, 48, ON_TOKEN, 'Big', 'letter-spacing="-.6"')}${lines(p.plant ? ['Three.js', '+ R3F'] : wrap(p.label, 21, p.plant ? 140 : left - 48), 14, 88, 21, 25, ON_TOKEN)}${p.plant ? plant(164, 33, 0.92) : ''}`
    + text(left, 34, p.name, 36, color, 'Big') + text(left + measure(p.name, 36, 'Big') + 14, 34, kind, 20, c.soft) + lines(words, left, 72, 23, 30, c.ink)]
}

const draws = { airport, cosmos: robot, supmail: race, sahay: care }
export const projectArt = {
  ...Object.fromEntries(Object.entries(sections).map(([id, s]) => [id, opener(s, id)])),
  ...Object.fromEntries(office.map((p) => [p.id, main(p, draws[p.id], 'work')])),
  ...Object.fromEntries(personal.map((p) => [p.id, main(p, draws[p.id], 'own')])),
  ...Object.fromEntries([...more, ...toolCards, ...awardCards].map((p) => [p.id, row(p)])),
}
