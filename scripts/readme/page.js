// Hero, agent trace, tool list, divider and sign-off.
import { encode, decode } from 'gpt-tokenizer'
import { person } from '../../src/data/profile.js'
import { headline, toolGroups } from './content.js'
import { ON_TOKEN, arrow, band, cycle, measure, note, strike, stroke, text, tokens, wrap } from './kit.js'

const split = (value) => encode(value).map((id) => decode([id]))
const DRAFT = 'Passionate AI enthusiast leveraging cutting-edge technologies to deliver innovative solutions.'

// A tangled line on the left becomes a straight line that ends in one pixel.
function thread(c, y) {
  const end = c.w - 22
  const knot = `M9 ${y}c30-40 52 34 28 30s2-62 40-48 6 62-12 40 30-52 56-30-4 46-16 28 26-36 52-20`
  const turn = c.w < 500 ? 210 : 360
  const path = `${knot}S${turn - 40} ${y} ${turn} ${y}H${end}`
  const stops = cycle.map((color, i) => `<stop offset="${i / (cycle.length - 1)}" stop-color="${color}"/>`).join('')
  const size = c.w < 500 ? 19 : 22
  return `<linearGradient id="t" gradientUnits="userSpaceOnUse" x1="0" x2="${end}" y1="0" y2="0">${stops}</linearGradient>`
    + `<path d="${path}" fill="none" stroke="url(#t)" stroke-width="4" stroke-linecap="round"/>`
    + `<rect x="${end}" y="${y - 11}" width="22" height="22" fill="${tokens.mint}"/>`
    + `<circle class="d" r="7" fill="${c.ink}" style="offset-path:path('${path}')"/>`
    + text(0, y + 54, 'messy data', size, c.soft)
    + text(c.w, y + 54, 'last pixel', size, c.soft, 'Txt', 'text-anchor="end"')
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
  const py = fy + (say.length - 1) * fl + 30
  s += thread(c, py + 36)
  const ry = py + 134
  // The first line is the job. The other lines say what he is open to, in green.
  s += role.map((l, i) => text(0, ry + i * 25, l, narrow ? 17 : 18, i ? c.own : c.ink)).join('')
  return [w, Math.ceil(ry + (role.length - 1) * 25 + 14), s, '.d{offset-distance:100%;animation:d 6s cubic-bezier(.5,0,.2,1) infinite}@keyframes d{0%{offset-distance:0%}70%,100%{offset-distance:100%}}']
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
  let s = STEPS.map(([n, t], i) => `<rect x="${i * seg}" y="${y0}" width="${seg + 0.5}" height="${h}" fill="${tokens[t]}"/>${text(i * seg + 14, y0 + 42, n, 30, ON_TOKEN, 'Big')}`).join('')
  s += `<circle class="go" cx="${5 * seg + 24}" cy="${y0 + 58}" r="6.5" fill="${ON_TOKEN}"/>`
  s += note(4, 40, 'bad input stops here', c, 0.2, 33, -2)
  s += note(330, 42, 'a person signs here', c, 0.9, 33, -3)
  s += stroke(`M${4.6 * seg} ${y0 + h + 8}C${4.5 * seg} ${y0 + h + 56} ${3.6 * seg} ${y0 + h + 58} ${3.45 * seg} ${y0 + h + 10}M${3.45 * seg - 9} ${y0 + h + 20}L${3.45 * seg} ${y0 + h + 9}L${3.45 * seg + 11} ${y0 + h + 18}`, c, 2.4, 3)
  s += note(4.66 * seg, y0 + h + 50, 'no source? redo it', c, 3, 33, -2)
  const x = (i) => `translateX(${(i - 5) * seg}px)`
  return [846, 200, s, `${extraCss}@keyframes go{0%,8%{transform:${x(0)}}16%{transform:${x(1)}}24%,36%{transform:${x(2)}}44%{transform:${x(3)}}52%,56%{transform:${x(4)}}64%{transform:${x(3)}}74%,78%{transform:${x(4)}}86%,100%{transform:${x(5)}}}`]
}

export function tools(c, narrow) {
  const { w } = c
  const left = narrow ? 0 : 164
  const size = narrow ? 19 : 25, h = narrow ? 36 : 46, pad = 10
  let y = 0, s = '', n = 0
  for (const { group, items } of toolGroups) {
    s += text(0, narrow ? y + 20 : y + 31, group, narrow ? 20 : 26, c.ink, 'Big')
    if (narrow) y += 30
    const rows = items.reduce((acc, item) => {
      const used = acc.at(-1).reduce((sum, t) => sum + measure(t, size) + pad * 2, 0)
      return used + measure(item, size) + pad * 2 <= w - left ? [...acc.slice(0, -1), [...acc.at(-1), item]] : [...acc, [item]]
    }, [[]])
    for (const row of rows) {
      s += band(left, y, row, size, 'Txt', { h: h + 0.5, pad, base: h * 0.68, offset: n })
      n += row.length + 1
      y += h
    }
    y += narrow ? 20 : 14
  }
  return [w, y - 10, s]
}

// A small heading in the colour of its section, because GitHub removes text colours from a README.
export const label = (value, section) => (c) => [Math.ceil(measure(value, 22, 'Big')) + 2, 30, text(0, 22, value, 22, c[section], 'Big')]

// A light in the five colours glides along a quiet rail. It ends one section.
export function divider() {
  const part = 34
  const comet = cycle.map((color, i) => `<rect x="${338 + i * part}" y="11" width="${part - 4}" height="6" rx="3" fill="${color}"/>`).join('')
  const rail = '<path d="M0 14H846" stroke="#8b949e" stroke-opacity=".35" stroke-width="2"/>'
  return [846, 28, `${rail}<g class="c">${comet}</g>`, '.c{animation:c 7s cubic-bezier(.45,0,.55,1) infinite alternate}@keyframes c{from{transform:translateX(-338px)}to{transform:translateX(338px)}}']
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
