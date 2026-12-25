// One open drawing per project. Each has its own shape and moves only its own mechanism.
import { ON_TOKEN, arrow, note, ring, stroke, text, tokens } from './kit.js'

const { yellow, pink, mint, sky, lilac } = tokens
const range = (n) => Array.from({ length: n }, (_, i) => i)
// Fixed pseudo-random value from 0 to 1, so each build draws the same picture.
const rnd = (i) => { const v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v) }

// Airport: a camera follows people in a queue. Three signals become a wait time.
function bial(c, narrow) {
  const { w } = c
  const h = narrow ? 372 : 316
  const right = narrow ? 268 : 590, x0 = narrow ? 34 : 40, r = 24
  const floor = narrow ? 'M0 30H250V0H400V262H70V288H0Z' : 'M0 34H610V0H846V240H150V262H0Z'
  const rows = 4, y0 = 64
  const turn = (i) => (i % 2 ? `H${x0 + 24}a${r} ${r} 0 0 0 0 ${2 * r}` : `H${right}a${r} ${r} 0 0 1 0 ${2 * r}`)
  const lane = `M${x0} ${y0}${range(rows - 1).map(turn).join('')}H${x0 + 40}`
  const len = (right - x0) + (right - x0 - 24) * 2 + (right - x0 - 40) + Math.PI * r * 3
  const n = narrow ? 26 : 50, gap = len / n
  const gate = narrow ? 318 : 706
  let s = `<path d="${floor}" fill="${yellow}"/><path d="${lane}" fill="none" stroke="#e0ae00" stroke-width="30" stroke-linejoin="round"/>`
  // The lane is drawn from the counters back, so people move from its far end to its start.
  s += range(n).map((i) => {
    const seen = i % 9 === 4
    const at = len - i * gap
    return `<g class="p" style="offset-path:path('${lane}');offset-distance:${(at - gap).toFixed(1)}px;--a:${at.toFixed(1)}px;--b:${(at - gap).toFixed(1)}px"><circle r="7.5" fill="${ON_TOKEN}"/>${seen ? `<path d="M-13-7v-6h6M7-13h6v6M13 7v6h-6M-7 13h-6v-6" fill="none" stroke="#fff" stroke-width="3"/>` : ''}</g>`
  }).join('')
  s += range(5).map((i) => `<rect x="${gate}" y="${22 + i * 38}" width="${narrow ? 56 : 104}" height="22" fill="${i < 3 ? ON_TOKEN : 'none'}" stroke="${ON_TOKEN}" stroke-width="3"/>`).join('')
  s += text(narrow ? 298 : gate, narrow ? 246 : 232, '3 of 5 open', narrow ? 13 : 14, ON_TOKEN, 'Mono')
  if (narrow) s += note(4, 326, 'queue + exits + open counters', c, 0.4, 32, -1) + note(150, 358, '= how long you wait', c, 1.6, 32, -1)
  else s += ring(gate + 50, 72, 70, 56, { ...c, pen: '#d42a18' }, 0.6) + note(330, 298, 'queue + exits + open counters = how long you wait', c, 1.6, 33, -1.5)
  return [w, h, s, '.p{offset-rotate:0deg;animation:p 1.7s cubic-bezier(.5,0,.3,1) infinite}@keyframes p{0%,25%{offset-distance:var(--a)}100%{offset-distance:var(--b)}}']
}

// Fleet: many camera frames, but only one alert for one event.
function airtel(c, narrow) {
  const { w } = c
  const h = narrow ? 352 : 316
  const road = narrow ? 'M-30 130C60 130 70 40 170 40S290 130 430 96' : 'M-40 128C110 128 150 38 330 38S560 146 700 118S820 40 900 44'
  let s = `<path d="${road}" fill="none" stroke="${sky}" stroke-width="58"/><path d="${road}" fill="none" stroke="${ON_TOKEN}" stroke-width="3" stroke-dasharray="16 14"/>`
  s += `<g class="t" style="offset-path:path('${road}');offset-distance:46%"><rect x="-38" y="-15" width="50" height="30" fill="${ON_TOKEN}"/><path d="M15-13H28L36-6V6L28 13H15Z" fill="${ON_TOKEN}"/><rect x="21" y="-8" width="6" height="16" fill="${sky}"/></g>`
  const n = narrow ? 26 : 56, step = w / n, base = narrow ? 262 : 258
  const event = narrow ? [15, 20] : [34, 39], stray = narrow ? 5 : 12
  s += range(n).map((i) => {
    const hot = i >= event[0] && i < event[1], odd = i === stray
    const tall = hot || odd ? 58 : 20 + rnd(i) * 10
    return `<rect x="${(i * step).toFixed(1)}" y="${(base - tall).toFixed(1)}" width="${(step - 5).toFixed(1)}" height="${tall.toFixed(1)}" fill="${hot || odd ? pink : sky}"/>`
  }).join('')
  const ex = ((event[0] + event[1]) / 2) * step - 3, ox = (stray + 0.5) * step - 3
  s += `<rect class="s" x="0" y="${base - 66}" width="3" height="74" fill="${c.ink}"/>`
  s += ring(ex, base - 30, step * 3.5, 46, c, 1.4)
  if (narrow) s += arrow(56, 288, ox, base + 6, -10, c, 0.4) + note(14, 312, 'one odd frame? ignore it', c, 0.7, 31, -1) + note(150, 342, 'many in a row? one alert', c, 2.1, 31, -1)
  else s += note(ex + 62, 302, 'many in a row? one alert', c, 2.1, 34, -2) + arrow(ox + 34, 286, ox + 2, base + 6, -8, c, 0.4) + note(ox + 42, 300, 'one odd frame? ignore', c, 0.7, 34, -2)
  return [w, h, s, `.t{animation:t 11s linear -4s infinite}@keyframes t{from{offset-distance:0%}to{offset-distance:100%}}.s{animation:s 11s linear -4s infinite}@keyframes s{to{transform:translateX(${w}px)}}`]
}

const mail = (x, y, fill, turn = 0, k = 1) =>
  `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${k})"><rect x="-23" y="-15" width="46" height="30" fill="${fill}" stroke="${ON_TOKEN}" stroke-width="2.5"/><path d="M-23-15L0 4L23-15" fill="none" stroke="${ON_TOKEN}" stroke-width="2.5"/></g>`

// Email: a messy burst goes in. Evenly spaced sends come out.
function reachinbox(c, narrow) {
  const { w } = c
  const h = narrow ? 300 : 290
  const wall = narrow ? 208 : 372, mid = narrow ? 124 : 116, gap = narrow ? 74 : 92
  const fills = [pink, yellow, sky, pink, mint]
  const n = narrow ? 17 : 30
  const pile = range(n).map((i) => {
    const x = wall - 40 - rnd(i * 5 + 1) * (wall - 80)
    const room = 24 + 74 * ((wall - x) / wall)
    return `<g class="j" style="animation-delay:${(-rnd(i) * 3).toFixed(2)}s">${mail(x.toFixed(0), (mid + (rnd(i * 9 + 2) - 0.5) * 2 * room).toFixed(0), fills[i % 5], ((rnd(i * 3) - 0.5) * 70).toFixed(0))}</g>`
  }).join('')
  let s = pile
  s += `<path d="M${wall} 6V${mid - 24}M${wall} ${mid + 24}V${mid * 2 - 6}" stroke="${c.ink}" stroke-width="16"/>`
  s += `<clipPath id="out"><rect x="${wall + 9}" y="0" width="${w - wall}" height="${mid * 2}"/></clipPath><g clip-path="url(#out)"><g class="o">${range(narrow ? 4 : 7).map((i) => mail(wall - 40 + i * gap, mid, fills[(i * 2) % 5])).join('')}</g></g>`
  const g0 = wall + 52, y = mid + 40
  s += stroke(range(narrow ? 2 : 4).map((i) => `M${g0 + i * gap} ${y - 7}V${y + 8}M${g0 + i * gap} ${y}H${g0 + (i + 1) * gap}`).join('') + `M${g0 + (narrow ? 2 : 4) * gap} ${y - 7}V${y + 8}`, c, 0.5, 2.6)
  if (narrow) s += note(226, 200, 'same gap,', c, 1.2, 32, -2) + note(226, 228, 'every time', c, 1.5, 32, -2) + note(4, 284, 'over the cap? it waits. never dropped.', c, 2.4, 30, -1)
  else s += note(g0 + 70, y + 46, 'same gap, every time', c, 1.2, 35, -2) + note(24, 266, 'over the cap? it waits. never dropped.', c, 2.4, 34, -2)
  return [w, h, s, `.o{animation:o 1.6s cubic-bezier(.5,0,.2,1) infinite}@keyframes o{to{transform:translateX(${gap}px)}}.j{animation:j 3s ease-in-out infinite}@keyframes j{50%{transform:translate(5px,-6px)}}`]
}

// Healthcare: four organisations share one engine. The write waits for a person.
function sahay(c, narrow) {
  const { w } = c
  const h = narrow ? 330 : 270
  const mid = narrow ? 130 : 124, join = narrow ? 150 : 300, stop = narrow ? 226 : 520, on = narrow ? 296 : 616
  const orgs = ['Hospital', 'Clinic', 'Lab', 'Insurer']
  const ys = narrow ? [28, 96, 164, 232] : [26, 91, 157, 222]
  const tones = [mint, sky, yellow, lilac]
  const label = narrow ? 20 : 22
  let s = orgs.map((o, i) => `<path d="M0 ${ys[i]}H${narrow ? 78 : 130}C${join - 40} ${ys[i]} ${join - 60} ${mid} ${join + 8} ${mid}" fill="none" stroke="${tones[i]}" stroke-width="32"/>${text(8, ys[i] + 7, o, label, ON_TOKEN, 'Big')}`).join('')
  const beat = narrow ? `M${join} ${mid}H${stop}` : `M${join} ${mid}H372L388 ${mid - 34}L412 ${mid + 46}L432 ${mid - 16}L442 ${mid}H${stop}`
  s += `<path d="${beat}" fill="none" stroke="${mint}" stroke-width="32" stroke-linejoin="round"/>`
  s += `<g class="g"><path d="M${on} ${mid}H${w - 34}" stroke="${mint}" stroke-width="32"/><path d="M${w - 36} ${mid - 34}L${w} ${mid}L${w - 36} ${mid + 34}Z" fill="${mint}"/></g>`
  s += text(on + (narrow ? 4 : 14), mid + 7, narrow ? 'Write' : 'Write to record', narrow ? 20 : 22, ON_TOKEN, 'Big')
  const tx = (stop + on) / 2
  s += stroke(`M${tx - 22} ${mid + 2}L${tx - 5} ${mid + 22}L${tx + 27} ${mid - 30}`, c, 0.9, 7)
  if (narrow) s += note(190, 226, 'waits here until', c, 1.8, 32, -2) + note(190, 254, 'a person says yes', c, 2.2, 32, -2) + note(4, 310, 'four organisations, one engine', c, 0.2, 32, -1)
  else s += note(tx - 80, mid + 84, 'waits here until a person says yes', c, 1.8, 35, -2) + note(330, 34, 'four organisations, one engine', c, 0.2, 35, -2)
  return [w, h, s, `.g{transform-origin:${on}px ${mid}px;animation:g 13s cubic-bezier(.3,0,.1,1) infinite}@keyframes g{0%,25%{transform:none}28%,40%{transform:scaleX(0)}48%,100%{transform:none}}`]
}

// Forecast: the interval opens with time. Twelve actual values arrive and two miss.
function kairos(c, narrow) {
  const { w } = c
  const h = narrow ? 330 : 300
  const now = narrow ? 130 : 300, base = 150, n = 12
  const px = (t) => now + t * (w - now)
  const mean = (t) => base - 34 * t - 20 * Math.sin(t * 7)
  const half = (t) => 10 + 92 * Math.pow(t, 0.75)
  const ts = range(41).map((i) => i / 40)
  const edge = (k, sign) => ts.map((t) => `${px(t).toFixed(1)} ${(mean(t) + sign * k * half(t)).toFixed(1)}`)
  const fan = (k) => `M${edge(k, -1).join('L')}L${edge(k, 1).reverse().join('L')}Z`
  const past = range(narrow ? 9 : 19)
  const hist = past.map((i) => [(i / (past.length - 1)) * now, i === past.length - 1 ? base : base + (rnd(i + 21) - 0.5) * 78 + 14])
  let s = `<g class="f"><path d="${fan(1)}" fill="${lilac}"/><path d="${fan(0.5)}" fill="#9b78f5"/></g>`
  s += `<path d="M${hist.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L')}" fill="none" stroke="${c.ink}" stroke-width="5" stroke-linejoin="round"/>`
  s += `<path d="M${ts.map((t) => `${px(t).toFixed(1)} ${mean(t).toFixed(1)}`).join('L')}" fill="none" stroke="${ON_TOKEN}" stroke-width="3" stroke-dasharray="9 7"/>`
  const miss = { 4: 1.55, 9: -1.22 }
  const dots = range(n).map((i) => {
    const t = (i + 0.7) / n
    const k = miss[i] ?? (rnd(i + 40) - 0.5) * 1.5
    return { x: px(t), y: mean(t) + k * half(t), bad: i in miss }
  })
  s += dots.map((d, i) => `<circle class="d" cx="${d.x.toFixed(1)}" cy="${d.y.toFixed(1)}" r="${narrow ? 6 : 7.5}" fill="${d.bad ? c.ink : '#fff'}" stroke="${d.bad ? c.ink : ON_TOKEN}" stroke-width="3" style="animation-delay:${(1 + i * 0.16).toFixed(2)}s"/>`).join('')
  s += dots.filter((d) => d.bad).map((d, i) => ring(d.x, d.y, 20, 18, c, 3.2 + i * 0.5)).join('')
  s += `<circle cx="${now}" cy="${base}" r="8" fill="${c.ink}"/>` + text(now - 10, base + (narrow ? 88 : 90), 'today', narrow ? 15 : 14, c.mute, 'Mono', 'text-anchor="middle"')
  s += narrow ? note(40, 290, '10 of 12 land inside.', c, 3.8, 33, -1) + note(76, 320, 'I count the misses too.', c, 4.4, 33, -1) : note(330, 284, '10 of 12 land inside. I count the misses too.', c, 3.9, 35, -1.5)
  return [w, h, s, `.f{transform-origin:${now}px ${base}px;animation:f 13s cubic-bezier(.3,0,.1,1) infinite}@keyframes f{0%,24%{transform:none}28%{transform:scale(.3,.1)}40%,100%{transform:none}}.d{transform-box:fill-box;transform-origin:center;animation:d 13s infinite}@keyframes d{0%,16%{transform:none}18%,28%{transform:scale(0)}30%{transform:scale(1.5)}32%,100%{transform:none}}`]
}

export const projectArt = { bial, airtel, reachinbox, sahay, kairos }
