// Project art. A main project has a title, one calm drawing and three numbers.
// Only one thing moves in each drawing, so the words stay easy to read.
import { more, office, personal, sections, toolCards, awardCards } from './content.js'
import { ON_TOKEN, cycle, measure, note, stroke, text, tokens, wrap } from './kit.js'

const { yellow, pink, mint, sky, lilac } = tokens
const range = (n) => Array.from({ length: n }, (_, i) => i)
// Fixed pseudo-random value from 0 to 1, so each build draws the same picture.
const rnd = (i) => { const v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v) }
const STILL_PEN = '.pen,.write{animation:none}'
const lines = (rows, x, y, size, lead, fill, font) => rows.map((l, i) => text(x, y + i * lead, l, size, fill, font)).join('')

// Airport: people move through a queue to the counters.
function airport(c, narrow) {
  const x0 = narrow ? 30 : 44, right = narrow ? 240 : 610, r = 24, y0 = 46
  const gate = narrow ? 322 : 690, floorH = 190
  const lane = `M${right + 34} ${y0}H${x0 + r}a${r} ${r} 0 0 0 0 ${2 * r}H${right}a${r} ${r} 0 0 1 0 ${2 * r}H-20`
  const len = (right + 34 - x0 - r) + (right - x0 - r) + (right + 20) + 2 * Math.PI * r
  const n = narrow ? 20 : 42, gap = len / n
  const people = range(n).map((i) => {
    const box = i % 9 === 4 ? '<path d="M-13-7v-6h6M7-13h6v6M13 7v6h-6M-7 13h-6v-6" fill="none" stroke="#fff" stroke-width="3"/>' : ''
    const from = `${((i + 1) * gap).toFixed(1)}px`, to = `${(i * gap).toFixed(1)}px`
    return `<g class="p" style="offset-path:path('${lane}');offset-distance:${to};--a:${from};--b:${to}"><circle r="7.5" fill="${ON_TOKEN}"/>${box}</g>`
  }).join('')
  const desks = range(5).map((i) => `<rect x="${gate}" y="${18 + i * 27}" width="${narrow ? 60 : 124}" height="16" fill="${i < 3 ? ON_TOKEN : 'none'}" stroke="${ON_TOKEN}" stroke-width="3"/>`).join('')
  const label = '3 of 5 open'
  const body = `<rect width="${c.w}" height="${floorH}" fill="${yellow}"/><path d="${lane}" fill="none" stroke="#e8b80c" stroke-width="30" stroke-linejoin="round"/>${people}${desks}`
    + text(narrow ? c.w - 12 - measure(label, 14, 'Mono') : gate, 174, label, 14, ON_TOKEN, 'Mono')
    + (narrow
      ? note(4, floorH + 34, 'queue + exits + open counters', c, 0, 32, -1) + note(150, floorH + 66, '= how long you wait', c, 0, 32, -1)
      : note(150, floorH + 42, 'queue + exits + open counters = how long you wait', c, 0, 34, -1))
  return { h: floorH + (narrow ? 76 : 54), body, css: '.p{offset-rotate:0deg;animation:p 3.4s cubic-bezier(.6,0,.3,1) infinite}@keyframes p{0%,45%{offset-distance:var(--a)}100%{offset-distance:var(--b)}}' }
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
    : note(150, fh + 42, 'it moves', c, 0, 35, -1) + note(sx + 60, fh + 42, 'same pose: it stopped. so, why?', c, 0, 35, -1))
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
      : note(20, h + 42, '25 workers want the same email', c, 0, 35, -1) + note(556, h + 14, 'one wins. the rest stop.', c, 0, 35, -2))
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
      : note(tx - 80, mid + 96, 'waits here until the patient says yes', c, 0, 35, -2))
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

function numbers(items, c, narrow, y, color) {
  if (narrow) {
    const size = 34, step = 62
    return { h: items.length * step, body: items.map(([v, l], i) => {
      const fig = figure(v, 0, y + 32 + i * step, size, color)
      const x = Math.max(116, fig.w + 14)
      const rows = wrap(l, 17, c.w - x)
      return fig.body + lines(rows, x, y + (rows.length > 1 ? 17 : 27) + i * step, 17, 21, c.soft)
    }).join('') }
  }
  const col = c.w / 3
  return { h: 98, body: items.map(([v, l], i) => figure(v, i * col, y + 36, 42, color).body + lines(wrap(l, 18, col - 34), (i * col).toFixed(1), y + 64, 18, 23, c.soft)).join('') }
}

const main = (p, draw, section) => (c, narrow) => {
  const full = narrow ? 42 : 60, sub = narrow ? 19 : 22
  // A long name gets a smaller size, so it stays on one line.
  const size = Math.min(full, Math.floor(full * (c.w - 8) / measure(p.name, full, 'Big')))
  const title = text(-2, size * 0.86, p.name, size, c[section], 'Big', 'letter-spacing="-1"')
  const kindY = size * 0.86 + (narrow ? 30 : 36)
  const tag = wrap(p.tagline, sub, c.w - 4)
  const tagY = kindY + (narrow ? 32 : 36), lead = sub * 1.3
  const top = tagY + (tag.length - 1) * lead + 26
  const art = draw(c, narrow)
  const nums = p.numbers ? numbers(p.numbers, c, narrow, top + art.h + 14, c[section]) : { h: -8, body: '' }
  return [c.w, top + art.h + 14 + nums.h,
    title + text(0, kindY, p.kind, sub, c.soft) + lines(tag, 0, tagY, sub, lead, c.ink) + `<g transform="translate(0 ${top})">${art.body}</g>` + nums.body,
    STILL_PEN + art.css]
}

// Sydney: the eight chillers as a still 3D block drawing.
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

// The band that opens a section.
const opener = ({ tone, title, side }) => (c, narrow) => {
  const h = narrow ? 124 : 112, size = narrow ? 50 : 70
  const words = narrow
    ? lines(side, 14, 82, 17, 23, ON_TOKEN)
    : side.map((l, i) => text(c.w - 20, 50 + i * 26, l, 19, ON_TOKEN, 'Txt', 'text-anchor="end"')).join('')
  return [c.w, h, `<rect width="${c.w}" height="${h}" fill="${tokens[tone]}"/>${text(narrow ? 12 : 18, narrow ? 49 : 80, title, size, ON_TOKEN, 'Big', 'letter-spacing="-1.4"')}${words}`]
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
  return [c.w, 126, `<rect width="${left - 24}" height="114" fill="${tokens[p.tone]}"/>${text(14, 48, p.value, 40, ON_TOKEN, 'Big', 'letter-spacing="-.6"')}${lines(p.plant ? ['Three.js', '+ R3F'] : wrap(p.label, 17, left - 52), 14, 76, 17, 22, ON_TOKEN)}${p.plant ? plant(164, 29, 0.92) : ''}`
    + text(left, 27, p.name, 30, color, 'Big') + text(left + measure(p.name, 30, 'Big') + 14, 27, kind, 17, c.soft) + lines(wrap(p.text, 18, c.w - left), left, 58, 18, 25, c.ink)]
}

const draws = { bial: airport, cosmos: robot, supmail: race, sahay: care }
export const projectArt = {
  ...Object.fromEntries(Object.entries(sections).map(([id, s]) => [id, opener(s)])),
  ...Object.fromEntries(office.map((p) => [p.id, main(p, draws[p.id], 'work')])),
  ...Object.fromEntries(personal.map((p) => [p.id, main(p, draws[p.id], 'own')])),
  ...Object.fromEntries([...more, ...toolCards, ...awardCards].map((p) => [p.id, row(p)])),
}
