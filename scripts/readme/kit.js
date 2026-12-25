// Shared drawing kit for the profile README art.
// Two voices: the machine (flat token colours, Schibsted and Martian Mono) and the red pen (Ravi's corrections).
import { readFileSync } from 'node:fs'
import * as fontkit from 'fontkit'
import subsetFont from 'subset-font'

export const WIDE = 846
export const NARROW = 400
export const ON_TOKEN = '#15181c'
export const tokens = { yellow: '#ffd43b', pink: '#ff9fce', mint: '#4fdba8', sky: '#6cc3ff', lilac: '#bda4ff' }
export const cycle = Object.values(tokens)
// Text colours: ink for sentences, soft for small labels, mute only for the draft that is crossed out.
// work and own colour the project names and small headings. figure colours the big numbers in both sections, so they differ from the headings. Each pair has a contrast of 4.5 or more.
export const themes = {
  light: { ink: '#1a1e23', soft: '#454f5a', mute: '#59636e', page: '#ffffff', pen: '#d02a19', work: '#8a5a00', own: '#0a7547', figure: '#6a41c8' },
  dark: { ink: '#f0f3f6', soft: '#b9c3cd', mute: '#9aa4af', page: '#0d1117', pen: '#ff8475', work: tokens.yellow, own: tokens.mint, figure: tokens.lilac },
}

const V = 'node_modules/@fontsource-variable'
const fontSpecs = {
  Big: { file: `${V}/schibsted-grotesk/files/schibsted-grotesk-latin-wght-normal.woff2`, axes: { wght: 800 } },
  Txt: { file: `${V}/schibsted-grotesk/files/schibsted-grotesk-latin-wght-normal.woff2`, axes: { wght: 500 } },
  Mono: { file: `${V}/martian-mono/files/martian-mono-latin-standard-normal.woff2`, axes: { wght: 500, wdth: 75 } },
  Pen: { file: 'node_modules/@fontsource/nanum-pen-script/files/nanum-pen-script-latin-400-normal.woff2' },
}
const fonts = Object.fromEntries(Object.entries(fontSpecs).map(([name, spec]) => {
  const data = readFileSync(spec.file)
  const parsed = fontkit.create(data)
  return [name, { data, axes: spec.axes, metrics: spec.axes ? parsed.getVariation(spec.axes) : parsed }]
}))

export const measure = (text, size, font = 'Txt') => {
  const f = fonts[font].metrics
  return (f.layout(text).advanceWidth / f.unitsPerEm) * size
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const unesc = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')

export const text = (x, y, value, size, fill, font = 'Txt', extra = '') =>
  `<text x="${x}" y="${y}" font-family="${font}" font-size="${size}" fill="${fill}" xml:space="preserve" ${extra}>${esc(value)}</text>`

export const wrap = (value, size, width, font = 'Txt') => value.split(' ').reduce((rows, word) => {
  const next = `${rows.at(-1)} ${word}`.trim()
  return measure(next, size, font) <= width ? [...rows.slice(0, -1), next] : [...rows, word]
}, [''])

// Flat, touching bands. This is how a tokenizer view shows text.
export const band = (x, y, items, size, font, { h, pad = 0, base, hop = false, offset = 0 }) => {
  const { out } = items.reduce(({ out, cx }, item, i) => {
    const w = measure(item, size, font) + pad * 2
    const style = hop ? ` class="hop" style="animation-delay:${(i * 0.11).toFixed(2)}s"` : ''
    const part = `<g${style}><rect x="${cx.toFixed(1)}" y="${y}" width="${(w + 0.4).toFixed(1)}" height="${h}" fill="${cycle[(i + offset) % cycle.length]}"/>${text((cx + pad).toFixed(1), y + base, item, size, ON_TOKEN, font)}</g>`
    return { out: [...out, part], cx: cx + w }
  }, { out: [], cx: x })
  return out.join('')
}

// ---------- the red pen ----------
let clipId = 0
export const resetIds = () => { clipId = 0 }
export const stroke = (d, c, delay = 0, width = 3) =>
  `<path d="${d}" fill="none" stroke="${c.pen}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" pathLength="1" class="pen" style="animation-delay:${delay}s"/>`
// A note moves left when it would cross the right edge of the drawing (c.w).
export const note = (wanted, y, value, c, delay = 0, size = 30, tilt = -3) => {
  clipId += 1
  const w = measure(value, size, 'Pen')
  const x = Math.max(2, Math.min(wanted, c.w - w - 10))
  return `<g transform="rotate(${tilt} ${x} ${y})"><clipPath id="n${clipId}"><rect x="${x - 4}" y="${y - size}" width="${(w + 12).toFixed(0)}" height="${size * 1.5}" class="write" style="animation-delay:${delay}s"/></clipPath><g clip-path="url(#n${clipId})">${text(x, y, value, size, c.pen, 'Pen')}</g></g>`
}
export const strike = (x1, x2, y, c, delay) => {
  const w = x2 - x1
  return stroke(`M${x1 - 5} ${y + 2}C${x1 + w * 0.25} ${y - 5} ${x1 + w * 0.5} ${y + 5} ${x1 + w * 0.7} ${y - 1}S${x2 - 8} ${y - 4} ${x2 + 7} ${y + 1}`, c, delay, 3)
}
// An ellipse that overshoots its start, as a hand does.
export const ring = (cx, cy, rx, ry, c, delay, width = 3) =>
  stroke(`M${cx - rx * 0.55} ${cy - ry * 0.95}C${cx - rx * 1.35} ${cy - ry * 0.3} ${cx - rx * 1.05} ${cy + ry * 1.05} ${cx} ${cy + ry}S${cx + rx * 1.25} ${cy + ry * 0.2} ${cx + rx * 0.9} ${cy - ry * 0.55}S${cx - rx * 0.2} ${cy - ry * 1.25} ${cx - rx * 0.8} ${cy - ry * 0.62}`, c, delay, width)
export const arrow = (x1, y1, x2, y2, bend, c, delay) => {
  const mx = (x1 + x2) / 2 + bend, my = (y1 + y2) / 2 - Math.abs(bend) * 0.4
  const a = Math.atan2(y2 - my, x2 - mx)
  const tip = (t) => `${(x2 - 11 * Math.cos(a + t)).toFixed(1)} ${(y2 - 11 * Math.sin(a + t)).toFixed(1)}`
  return stroke(`M${x1} ${y1}Q${mx} ${my} ${x2} ${y2}M${tip(0.55)}L${x2} ${y2}L${tip(-0.55)}`, c, delay, 2.6)
}

// Each drawing is complete in its first frame, so a slow load or a screenshot never shows a gap.
// After a few seconds the pen clears and writes again. All replays share this 13 s cycle.
const css = `
.pen{stroke-dasharray:1 2;animation:pen 13s infinite}@keyframes pen{0%,24%{stroke-dashoffset:0;opacity:1}26%{stroke-dashoffset:0;opacity:0}27%{stroke-dashoffset:1.02;opacity:0}27.1%{stroke-dashoffset:1.02;opacity:1}33%,100%{stroke-dashoffset:0;opacity:1}}
.write{transform-box:fill-box;transform-origin:0 50%;animation:write 13s infinite}@keyframes write{0%,25%{transform:none}26%,27%{transform:scaleX(0)}35%,100%{transform:none}}
.hop{animation:hop 7s cubic-bezier(.3,0,.2,1) infinite}@keyframes hop{0%,9%,100%{transform:none}4%{transform:translateY(-9px)}}
`
const still = '@media (prefers-reduced-motion:reduce){*{animation:none!important}}'

async function embed(body) {
  const faces = await Promise.all(Object.entries(fonts).map(async ([name, f]) => {
    const used = [...body.matchAll(new RegExp(`<text[^>]*font-family="${name}"[^>]*>([^<]*)`, 'g'))].map((m) => unesc(m[1])).join('')
    if (!used) return ''
    const sub = await subsetFont(f.data, [...new Set(used)].sort().join(''), { targetFormat: 'woff2', ...(f.axes && { variationAxes: f.axes }) })
    return `@font-face{font-family:${name};src:url(data:font/woff2;base64,${sub.toString('base64')}) format('woff2')}`
  }))
  return faces.join('')
}

export async function svg({ w, h, label, body, extraCss = '' }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label).replace(/"/g, '&quot;')}"><style>${await embed(body)}${(css + extraCss + still).replace(/\n/g, '')}</style>${body}</svg>`
}
