// Hero, agent trace, tool list, divider and sign-off.
import { encode, decode } from 'gpt-tokenizer'
import { person } from '../../src/data/profile.js'
import { headline, toolGroups } from './content.js'
import { ON_TOKEN, arrow, band, cycle, measure, note, strike, stroke, text, tokens, wrap } from './kit.js'

const split = (value) => encode(value).map((id) => decode([id]))
const DRAFT = 'Passionate AI enthusiast leveraging cutting-edge technologies to deliver innovative solutions.'

// Loose squares on the left become an ordered grid on the right. The last one drops in red.
function pixels(c, y) {
  const cell = 14, cols = Math.floor(c.w / cell), rows = 4
  const rnd = (i) => { const v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v) }
  return Array.from({ length: cols * rows }, (_, i) => {
    const col = Math.floor(i / rows), row = i % rows
    const mess = Math.max(0, 1 - col / (cols * 0.62)) ** 1.4
    if (rnd(i + 900) < mess * 0.45) return ''
    const last = i === cols * rows - 1
    const dx = (rnd(i) - 0.5) * 44 * mess, dy = (rnd(i + 300) - 0.5) * 54 * mess
    const color = mess > 0 ? cycle[Math.floor(rnd(i + 600) * 5)] : cycle[Math.floor((col + row) / 4) % 5]
    return `<g transform="translate(${Math.max(0, col * cell + dx).toFixed(1)} ${(y + row * cell + dy).toFixed(1)}) rotate(${((rnd(i + 50) - 0.5) * 90 * mess).toFixed(0)} 6 6)"><rect${last ? ' class="last"' : ''} width="12.5" height="12.5" fill="${last ? c.pen : color}"/></g>`
  }).join('')
}

export function hero(c, narrow) {
  const { w } = c
  const names = split(person.name)
  const cut = names.indexOf(' K')
  const rows = narrow ? [names.slice(0, cut), names.slice(cut).map((t, i) => (i ? t : t.trim()))] : [names]
  const size = Math.min(...rows.map((r) => (100 * w) / r.reduce((s, t) => s + measure(t, 100, 'Big'), 0)))
  const rowH = size * 1.3
  let s = rows.map((r, i) => band(0, 12 + i * rowH, r, size, 'Big', { h: rowH + 0.5, base: size * 0.98, hop: true, offset: i ? cut : 0 })).join('')
  const top = 12 + rows.length * rowH

  s += note(narrow ? 150 : 590, top + 40, `${names.length} tokens, one person`, c, 0.6, narrow ? 31 : 34, -2)
  s += arrow(narrow ? 140 : 580, top + 32, narrow ? 104 : 536, top + 8, -14, c, 0.4)

  const ds = narrow ? 17 : 18, dl = narrow ? 24 : 26
  const draft = wrap(DRAFT, ds, narrow ? 392 : 600)
  const dy = top + (narrow ? 88 : 66)
  s += draft.map((l, i) => text(0, dy + i * dl, l, ds, c.mute)).join('')
  s += draft.map((l, i) => strike(0, measure(l, ds), dy - 5 + i * dl, c, 1.6 + i * 0.5)).join('')
  const after = dy + (draft.length - 1) * dl
  s += note(narrow ? 96 : 430, after + (narrow ? 40 : 20), 'AI wrote this. says nothing.', c, 3, narrow ? 29 : 32, -2)

  const fs = narrow ? 37 : 47, fl = fs * 1.12
  const say = wrap(headline, fs, w - 4, 'Big')
  const fy = after + (narrow ? 96 : 92)
  s += say.map((l, i) => text(0, fy + i * fl, l, fs, c.ink, 'Big', 'letter-spacing="-.5"')).join('')
  const target = 'last pixel.'
  const hit = say.findIndex((l) => l.endsWith(target))
  const before = say[hit].slice(0, -target.length)
  const ux = measure(before, fs, 'Big') - before.length * 0.5
  const uw = measure(target, fs, 'Big') - 8
  const uy = fy + hit * fl + 9
  s += stroke(`M${ux} ${uy + 1}Q${ux + uw * 0.5} ${uy - 4} ${ux + uw} ${uy}Q${ux + uw * 0.5} ${uy + 2} ${ux + uw * 0.16} ${uy + 7}`, c, 4.4, 3.4)

  const role = [`${person.title}.`, 'Open to AI/ML, GenAI and forward-deployed roles for 2027.'].flatMap((l) => wrap(l, narrow ? 17 : 18, w))
  const py = fy + (say.length - 1) * fl + 50
  s += pixels(c, py)
  const ry = py + 102
  // The first line is the job. The other lines say what he is open to, in green.
  s += role.map((l, i) => text(0, ry + i * 25, l, narrow ? 17 : 18, i ? c.own : c.ink)).join('')
  return [w, Math.ceil(ry + (role.length - 1) * 25 + 14), s, '.last{animation:last 13s cubic-bezier(.3,0,.2,1) infinite}@keyframes last{0%,38%{transform:none;opacity:1}40%{opacity:0}41%{transform:translateY(-46px);opacity:0}43%{opacity:1}50%,100%{transform:none;opacity:1}}']
}

const STEPS = [['Guard', 'yellow'], ['Plan', 'pink'], ['Confirm', 'mint'], ['Act', 'sky'], ['Verify', 'lilac'], ['Answer', 'yellow']]

export function agents(c, narrow) {
  const DUR = 9
  const extraCss = `.go{animation:go ${DUR}s cubic-bezier(.6,0,.3,1) infinite}`
  if (narrow) {
    const h = 58
    let s = STEPS.map(([n, t], i) => `<rect y="${i * h}" width="190" height="${h + 0.5}" fill="${tokens[t]}"/>${text(16, i * h + 39, n, 30, ON_TOKEN, 'Big')}`).join('')
    s += `<circle class="go" cx="168" cy="${5.5 * h}" r="8" fill="${ON_TOKEN}"/>`
    s += arrow(200, 4.5 * h, 200, 3.5 * h, 44, c, 2.4) + note(232, 4.1 * h, 'no source?', c, 3, 31, -2) + note(232, 4.1 * h + 28, 'write it again', c, 3.4, 31, -2)
    s += note(208, 2.62 * h, 'a person signs', c, 0.8, 31, -3)
    s += note(208, 0.68 * h, 'bad input stops', c, 0.2, 31, -2)
    s += note(208, 5.7 * h, 'with its evidence', c, 4.4, 31, -2)
    const y = (i) => `translateY(${(i - 5) * h}px)`
    return [400, 6 * h + 6, s, `${extraCss}@keyframes go{0%,8%{transform:${y(0)}}16%{transform:${y(1)}}24%,36%{transform:${y(2)}}44%{transform:${y(3)}}52%,56%{transform:${y(4)}}64%{transform:${y(3)}}74%,78%{transform:${y(4)}}86%,100%{transform:${y(5)}}}`]
  }
  const y0 = 62, h = 72, seg = 141
  let s = STEPS.map(([n, t], i) => `<rect x="${i * seg}" y="${y0}" width="${seg + 0.5}" height="${h}" fill="${tokens[t]}"/>${text(i * seg + 14, y0 + 42, n, 29, ON_TOKEN, 'Big')}`).join('')
  s += `<circle class="go" cx="${5 * seg + 24}" cy="${y0 + 58}" r="6.5" fill="${ON_TOKEN}"/>`
  s += note(4, 40, 'bad input stops here', c, 0.2, 31, -2)
  s += note(286, 42, 'a person signs here', c, 0.9, 31, -3)
  s += stroke(`M${4.6 * seg} ${y0 + h + 8}C${4.5 * seg} ${y0 + h + 56} ${3.6 * seg} ${y0 + h + 58} ${3.45 * seg} ${y0 + h + 10}M${3.45 * seg - 9} ${y0 + h + 20}L${3.45 * seg} ${y0 + h + 9}L${3.45 * seg + 11} ${y0 + h + 18}`, c, 2.4, 3)
  s += note(4.66 * seg, y0 + h + 50, 'no source? redo it', c, 3, 31, -2)
  const x = (i) => `translateX(${(i - 5) * seg}px)`
  return [846, 200, s, `${extraCss}@keyframes go{0%,8%{transform:${x(0)}}16%{transform:${x(1)}}24%,36%{transform:${x(2)}}44%{transform:${x(3)}}52%,56%{transform:${x(4)}}64%{transform:${x(3)}}74%,78%{transform:${x(4)}}86%,100%{transform:${x(5)}}}`]
}

export function tools(c, narrow) {
  const { w } = c
  const left = narrow ? 0 : 176
  const size = narrow ? 18 : 19, h = narrow ? 34 : 35, pad = 8
  let y = 0, s = '', n = 0
  for (const { group, items } of toolGroups) {
    s += text(0, narrow ? y + 18 : y + 24, group, 17, c.ink, 'Big')
    if (narrow) y += 28
    const rows = items.reduce((acc, item) => {
      const used = acc.at(-1).reduce((sum, t) => sum + measure(t, size) + pad * 2, 0)
      return used + measure(item, size) + pad * 2 <= w - left ? [...acc.slice(0, -1), [...acc.at(-1), item]] : [...acc, [item]]
    }, [[]])
    for (const row of rows) {
      s += band(left, y, row, size, 'Txt', { h: h + 0.5, pad, base: 23.5, offset: n })
      n += row.length + 1
      y += h
    }
    y += narrow ? 20 : 14
  }
  return [w, y - 10, s]
}

// A small heading in the colour of its section, because GitHub removes text colours from a README.
export const label = (value, section) => (c) => [Math.ceil(measure(value, 18, 'Big')) + 2, 24, text(0, 18, value, 18, c[section], 'Big')]

// Bars rise and fall like next-token odds. The pen picks one.
export function divider() {
  const step = 7, count = 120, mid = 30
  const bars = Array.from({ length: count }, (_, i) => {
    const swell = 0.25 + 0.75 * Math.abs(Math.sin(i * 0.083) * Math.cos(i * 0.031 + 0.4))
    const height = 6 + 44 * swell * (0.55 + 0.45 * Math.abs(Math.sin(i * 1.7)))
    const color = cycle[Math.floor(i / 3 + Math.sin(i) * 0.8 + 5) % cycle.length]
    return `<rect class="b" x="${i * step + 5}" y="${(mid - height / 2).toFixed(1)}" width="5" height="${height.toFixed(1)}" fill="${color}" style="animation-delay:${(-i * 0.07).toFixed(2)}s"/>`
  }).join('')
  return [846, 60, bars, '.b{transform-box:fill-box;transform-origin:center;animation:b 2.1s ease-in-out infinite}@keyframes b{0%,100%{transform:scaleY(.35)}50%{transform:none}}']
}

// Two parallel lines that move in opposite directions. They show where one project ends.
export function parallel() {
  const line = (y, color, way) => `<path class="${way}" d="M0 ${y}H846" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-dasharray="26 14" fill="none"/>`
  return [846, 40, line(15, cycle[0], 'l') + line(25, cycle[1], 'r'), '.l{animation:l 1.6s linear infinite}@keyframes l{to{stroke-dashoffset:-40}}.r{animation:r 1.6s linear infinite}@keyframes r{to{stroke-dashoffset:40}}']
}

export function footer(c, narrow) {
  const { w } = c
  const size = narrow ? 24 : 30
  const parts = ['<|endoftext|>'] // One special token in the real vocabulary.
  const bw = parts.reduce((a, t) => a + measure(t, size, 'Mono'), 0)
  let s = band(0, 14, parts, size, 'Mono', { h: size * 1.6, base: size * 1.13, hop: true })
  const y = 14 + size * 1.6
  if (narrow) {
    s += arrow(bw + 10, 36, 330, 84, 26, c, 0.3) + note(190, 112, 'your turn to type', c, 0.8, 34, -3)
    const fit = (100 * (w - 6)) / measure(person.email, 100, 'Big')
    s += text(0, 172, person.email, fit.toFixed(1), c.ink, 'Big') + stroke(`M2 184Q180 176 ${w - 10} 183`, c, 2, 3.4)
    return [w, 200, s]
  }
  s += arrow(bw + 14, 40, bw + 92, 50, 0, c, 0.3) + note(bw + 106, 60, 'your turn to type', c, 0.7, 38, -3)
  s += text(0, y + 72, person.email, 46, c.ink, 'Big', 'letter-spacing="-.8"') + stroke(`M4 ${y + 88}Q320 ${y + 78} ${measure(person.email, 46, 'Big') - 22} ${y + 86}`, c, 1.8, 4)
  return [w, y + 104, s]
}
