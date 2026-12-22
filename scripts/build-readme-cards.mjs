// Builds the animated SVG cards for the GitHub profile README.
// Usage: npm run cards -- [output directory]
// Content comes from src/data/profile.js, scenes from src/scenes/scenes.js.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import * as icons from 'simple-icons'
import subsetFont from 'subset-font'
import { experience, person, proof, skills, work, achievements, education } from '../src/data/profile.js'
import { R, T, loop, move, sceneCss, scenes } from '../src/scenes/scenes.js'

const VERSION = 'v5' // Change when card art changes, so GitHub's image cache cannot serve old art.
const WIDE = 846
const NARROW = 420
const HALF = 415
const out = path.resolve(process.argv[2] ?? '../github-profile/assets')

const themes = {
  dark: { bg: '#0a100d', bg2: '#0c1a1c', panel: '#111a16', line: '#22312a', ink: '#f1f7f3', mute: '#93a69d', g: '#4ade80', b: '#60a5fa', v: '#b794ff', a: '#fbbf24', r: '#fb7185', on: '#0a100d' },
  light: { bg: '#fbfdfb', bg2: '#eaf5f1', panel: '#ffffff', line: '#d5e0da', ink: '#0d1a14', mute: '#52645b', g: '#15803d', b: '#1d5fd6', v: '#7c3aed', a: '#b45309', r: '#e11d48', on: '#ffffff' },
}

const cardCss = `
.be{stroke-dasharray:.16 .84;animation:be 6s linear infinite}@keyframes be{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
.up{animation:up .8s cubic-bezier(.16,1,.3,1) both}@keyframes up{from{transform:translateY(14px)}}
.sh{animation:sh 4.5s ease-in-out infinite}@keyframes sh{0%,20%{transform:translateX(0)}80%,100%{transform:translateX(var(--d))}}
.ro{animation:ro 12s infinite}@keyframes ro{0%{opacity:0;transform:translateY(12px)}3%,22%{opacity:1;transform:none}25%,100%{opacity:0;transform:translateY(-12px)}}
.od{animation:od 9s cubic-bezier(.6,0,.2,1) infinite}@keyframes od{0%,55%{transform:none}78%,100%{transform:translateY(-420px)}}
.ti{animation:ti 6s infinite}@keyframes ti{0%{opacity:.18}6%,90%{opacity:1}100%{opacity:.18}}
.mq{animation:mq var(--t) linear infinite}@keyframes mq{to{transform:translateX(var(--w))}}
.wv{animation:mq var(--t) linear infinite}
.mq.rv,.wv.rv{animation-direction:reverse}

.cu{animation:cu 1s steps(1) infinite}@keyframes cu{50%{opacity:0}}
.tw{animation:tw 4s ease-in-out infinite}@keyframes tw{50%{opacity:.25}}
@media (prefers-reduced-motion:reduce){.ro+.ro{opacity:0}}
`

// ---------- fonts: one small subset per card, embedded ----------
const fontDir = 'node_modules/@fontsource-variable'
const fontFiles = {
  Disp: { file: `${fontDir}/archivo/files/archivo-latin-standard-normal.woff2`, axes: { wght: 800, wdth: 118 }, weight: 800, cls: 'fd' },
  Body: { file: `${fontDir}/geist/files/geist-latin-wght-normal.woff2`, axes: { wght: 500 }, weight: 500, cls: 'fs' },
  Mono: { file: `${fontDir}/geist-mono/files/geist-mono-latin-wght-normal.woff2`, axes: { wght: 500 }, weight: 500, cls: 'fm' },
}
const fontData = Object.fromEntries(await Promise.all(
  Object.entries(fontFiles).map(async ([k, f]) => [k, await readFile(f.file)]),
))

async function embedFonts(svg) {
  const faces = await Promise.all(Object.entries(fontFiles).map(async ([name, f]) => {
    const used = [...svg.matchAll(new RegExp(`<text[^>]*class="${f.cls}[^>]*>([^<]*)`, 'g'))].map((m) => m[1]).join('')
    if (!used) return ''
    const chars = [...new Set(used.replace(/&amp;/g, '&').replace(/&lt;/g, '<'))].sort().join('')
    const font = await subsetFont(fontData[name], chars, { targetFormat: 'woff2', variationAxes: f.axes })
    return `@font-face{font-family:${name};font-weight:${f.weight};src:url(data:font/woff2;base64,${font.toString('base64')}) format('woff2')}`
  }))
  return faces.join('')
}

// ---------- helpers ----------
const wrap = (text, max) => text.split(' ').reduce((lines, word) => {
  const last = lines.at(-1)
  return `${last} ${word}`.trim().length <= max ? [...lines.slice(0, -1), `${last} ${word}`.trim()] : [...lines, word]
}, [''])
const lines = (x, y, text, max, size, lh, fill, cls = 'fs', extra = '') =>
  wrap(text, max).map((l, i) => T(x, y + i * lh, l, size, fill, cls, extra)).join('')
const icon = (name, x, y, size, fill) => {
  const found = icons[`si${name}`]
  if (!found) throw new Error(`Icon not found: ${name}`)
  return `<g transform="translate(${x} ${y}) scale(${size / 24})"><path d="${found.path}" fill="${fill}"/></g>`
}
const chipW = (label, hasIcon = false) => label.length * 6.9 + 22 + (hasIcon ? 20 : 0)
const chip = (c, x, y, label, tone, ic) => {
  const w = chipW(label, ic)
  return R(x, y, w, 28, 8, c.panel, `stroke="${tone}" stroke-opacity=".5"`) + (ic ? icon(ic, x + 10, y + 7, 14, tone) : '') + T(x + (ic ? 31 : 11), y + 18, label, 11.5, c.ink, 'fm')
}
const frame = (c, p, w, h, tone, tone2) => `<defs><linearGradient id="${p}bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${c.bg}"/><stop offset="1" stop-color="${c.bg2}"/></linearGradient><linearGradient id="${p}bm"><stop stop-color="${tone}"/><stop offset="1" stop-color="${tone2}"/></linearGradient></defs>${R(1, 1, w - 2, h - 2, 18, `url(#${p}bg)`, `stroke="${c.line}"`)}`
const beam = (p, w, h) => `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="18" fill="none" stroke="url(#${p}bm)" stroke-width="2" stroke-linecap="round" pathLength="1" class="be"/>`

async function save(name, theme, w, h, label, body) {
  const css = sceneCss + cardCss
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label.replace(/&/g, '&amp;').replace(/"/g, '&quot;')}"><style>${await embedFonts(body)}${css.replace(/\n/g, '')}</style>${body}</svg>`
  await writeFile(path.join(out, `${name}-${VERSION}-${theme}.svg`), svg)
}

// ---------- cards ----------
function hero(c, narrow) {
  const w = narrow ? NARROW : WIDE, h = narrow ? 660 : 400, x = narrow ? 26 : 38
  const size = narrow ? 42 : 47
  const names = narrow ? ['Bada', 'Ravi Kiran', 'Reddy'] : person.nameLines
  const y0 = narrow ? 112 : 142, lh = size * 1.02
  const nameText = (fill) => names.map((l, i) => T(x, y0 + i * lh, l, size, fill, 'fd', 'letter-spacing="-1.2"')).join('')
  let s = frame(c, 'h', w, h, c.g, c.b)
  s += `<defs><pattern id="hd" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="${c.mute}" fill-opacity=".28"/></pattern><clipPath id="hc">${nameText('#000')}</clipPath><linearGradient id="hs"><stop stop-color="${c.g}" stop-opacity="0"/><stop offset=".35" stop-color="${c.g}"/><stop offset=".65" stop-color="${c.b}"/><stop offset="1" stop-color="${c.b}" stop-opacity="0"/></linearGradient><radialGradient id="hg"><stop stop-color="${c.g}" stop-opacity=".2"/><stop offset="1" stop-color="${c.g}" stop-opacity="0"/></radialGradient></defs>`
  s += R(1, 1, w - 2, h - 2, 18, 'url(#hd)') + `<circle cx="${narrow ? 210 : 655}" cy="${narrow ? 460 : 196}" r="230" fill="url(#hg)"/>`
  const pill = 'AI/ML ENGINEER'
  s += `<g class="up">${R(x, narrow ? 36 : 54, 160, 28, 14, c.g, `fill-opacity=".12" stroke="${c.g}" stroke-opacity=".6"`)}<circle cx="${x + 16}" cy="${narrow ? 50 : 68}" r="4" fill="${c.g}" class="pu"/><circle cx="${x + 16}" cy="${narrow ? 50 : 68}" r="9" fill="none" stroke="${c.g}" class="ri"/>${T(x + 30, narrow ? 54 : 72, pill, 12, c.g, 'fm')}</g>`
  s += `<g class="up" style="animation-delay:.12s">${nameText(c.ink)}</g><g clip-path="url(#hc)"><rect class="sh" style="--d:${w * 0.95}px" x="-200" y="${y0 - 60}" width="200" height="${lh * 3 + 30}" fill="url(#hs)"/></g>`
  const ry = y0 + (names.length - 1) * lh + (narrow ? 44 : 46)
  s += `<g>${person.roles.map((r, i) => `<g class="ro" style="animation-delay:${i * 3}s"${i ? ' opacity="0"' : ''}>${T(x, ry, r, narrow ? 18 : 20, c.b, 'fs')}</g>`).join('')}</g>`
  if (!narrow) {
    s += T(x, ry + 30, 'AI/ML Engineering Intern at BLP Industry.AI', 14.5, c.mute)
    const cy = 306
    s += `<path d="M${x} ${cy}H420" stroke="${c.line}"/>` + move(`M${x} ${cy}H420`, 4, 0, `<rect x="-20" y="-1" width="40" height="2" fill="${c.g}"/>`)
    let cx = x
    for (const [l, t, ic] of [['Airports', 'g', null], ['Fleets', 'b', null], ['Supply chain', 'v', null], ['Healthcare', 'a', null]]) { s += chip(c, cx, cy + 20, l, c[t], ic); cx += chipW(l) + 8 }
  } else s += T(x, ry + 28, 'Intern at BLP Industry.AI, Bengaluru', 14.5, c.mute)
  s += `<g transform="translate(${narrow ? 30 : 462} ${narrow ? 278 : 10}) scale(${narrow ? 0.95 : 1})">${loop(c, 'l')}</g>`
  return [w, h, s + beam('h', w, h)]
}

function projectCard(c, p, tone, tone2, title, subtitle, scene, metrics, items, stack, footer) {
  const h = 566
  let s = frame(c, p, HALF, h, tone, tone2)
  s += scenes[scene](c, `${p}s`).replace(/^/, '<g transform="translate(0 6)">') + '</g>'
  s += `<path d="M20 232H395" stroke="${c.line}"/>` + move('M20 232H395', 5, 0, `<rect x="-18" y="-1" width="36" height="2" fill="${tone}"/>`)
  s += T(20, 265, title, 21, c.ink, 'fd', 'letter-spacing="-.3"')
  s += `<circle cx="25" cy="285.5" r="4" fill="${tone}" class="pu"/>` + T(36, 290, subtitle, 13, tone, 'fm')
  metrics.forEach((m, i) => {
    const x = 20 + i * 127
    s += R(x, 308, 121, 74, 10, tone, 'fill-opacity=".07"') + `<rect x="${x}" y="380" width="121" height="2" fill="${tone}" fill-opacity=".8" class="ba" style="transform-origin:0 50%;animation:none"/>`
    s += `<g class="up" style="animation-delay:${0.25 + i * 0.15}s">${T(x + 11, 343, m.value, 25, tone, 'fd')}</g>` + T(x + 11, 367, m.label, 11, c.mute)
  })
  items.forEach((it, i) => {
    const y = 412 + i * 27
    s += `<path d="M21 ${y - 9}l4 4l7-8" fill="none" stroke="${tone}" stroke-width="2.2" stroke-linecap="round" class="ti" style="animation-delay:${i * 0.6}s"/>` + T(42, y, it, 13, c.ink)
  })
  let x = 20
  for (const l of stack) { const w = chipW(l); if (x + w > 398) break; s += chip(c, x, 486, l, tone); x += w + 7 }
  s += T(20, 543, footer, 12, c.mute, 'fm') 
  return [HALF, h, s + beam(p, HALF, h)]
}

function proofCard(c, narrow) {
  const w = narrow ? NARROW : WIDE, cw = narrow ? 182 : 190, ch = 160, h = narrow ? 444 : 256
  let s = frame(c, 'p', w, h, c.a, c.g) + T(26, 42, 'Measured before it ships', 22, c.ink, 'fd') + T(26, 64, 'Evaluation numbers from Kairos and Sahay', 13, c.mute)
  const tones = ['g', 'b', 'v', 'a']
  proof.forEach((m, i) => {
    const x = (narrow ? 22 : 26) + (narrow ? i % 2 : i) * (cw + (narrow ? 12 : 11.5)), y = 82 + (narrow ? Math.floor(i / 2) * (ch + 12) : 0), t = c[tones[i]]
    s += R(x, y, cw, ch, 12, c.panel, `stroke="${c.line}"`)
    // Rolling digits: a full turn of ten rows, so the first and last frames show the true value
    s += `<svg x="${x + 14}" y="${y + 12}" width="${cw - 20}" height="42">` + [...m.value].map((d, k) => {
      const dx = k * 25, roll = Array.from({ length: 10 }, (_, n) => n + 1).map((n) => T(dx, 34 + n * 42, (Number(d) + n) % 10, 36, t, 'fd')).join('')
      return `<g class="od" style="animation-delay:${(k * 0.15 + i * 0.5).toFixed(2)}s">${T(dx, 34, d, 36, t, 'fd')}${roll}</g>`
    }).join('') + '</svg>'
    s += T(x + cw - 14, y + 30, m.from, 11.5, c.mute, 'fm', 'text-anchor="end"')
    // Every number has its own small picture
    const gy = y + 66, gx = x + 14
    if (m.id === 'tools') for (let k = 0; k < 22; k++) { const g = k % 5; s += `<circle cx="${gx + 7 + g * 32 + Math.floor(k / 5) * 6.5 - 3}" cy="${gy + 14 + Math.sin(k * 1.4) * 7}" r="2.8" fill="${t}" class="tw" style="animation-delay:${(-k * 0.25).toFixed(2)}s"/>` }
    if (m.id === 'evals') for (let k = 0; k < 42; k++) s += R(gx + (k % 14) * 11.4, gy + Math.floor(k / 14) * 11, 8, 8, 2, t, `class="ti" style="animation-delay:${(k * 0.07).toFixed(2)}s"`)
    if (m.id === 'fair') s += `<path d="M${gx} ${gy + 9}q10-14 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0" fill="none" stroke="${t}" stroke-width="2" class="da"/><path d="M${gx} ${gy + 21}q10-14 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0" fill="none" stroke="${t}" stroke-opacity=".5" stroke-width="2" class="da"/>`
    if (m.id === 'tests') for (let k = 0; k < 18; k++) { const bh = 10 + ((k * 13) % 18); s += R(gx + k * 8.9, gy + 30 - bh, 5.5, bh, 2, t, `class="ba" style="animation-delay:${(-k * 0.2).toFixed(1)}s"`) }
    s += lines(x + 14, y + 122, m.label, 25, 12.5, 17, c.ink)
  })
  return [w, h, s + beam('p', w, h)]
}

const flow = [
  ['GUARD', 'block bad input', 'r'], ['PLAN', 'route and pick tools', 'b'], ['CONFIRM', 'person approves writes', 'a'],
  ['ACT', 'typed MCP tools', 'v'], ['VERIFY', 'check every number', 'g'], ['ANSWER', 'with its evidence', 'g'],
]
function agentCard(c, narrow) {
  const w = narrow ? NARROW : WIDE, h = narrow ? 610 : 272
  let s = frame(c, 'w', w, h, c.b, c.v) + T(26, 42, 'How my agents work', 22, c.ink, 'fd') + T(26, 64, narrow ? 'A bounded loop. Evidence is required.' : 'One request, a bounded loop, and evidence for every answer', 13, c.mute)
  const node = (i) => narrow ? [60, 88 + i * 84, 300, 58] : [26 + i * 135, 96, 119, 72]
  const spine = narrow ? 'M210 88V566' : 'M26 132H820'
  s += `<path d="${spine}" stroke="${c.line}" stroke-width="2"/><path d="${spine}" stroke="${c.b}" stroke-width="2" class="da"/>`
  const back = narrow ? 'M360 453H394V537H360' : 'M625 168V214H760V168'
  s += `<path d="${back}" fill="none" stroke="${c.a}" stroke-width="1.6" class="da"/>` + move(back, 4, 0, `<circle r="4" fill="${c.a}"/>`) + (narrow ? T(388, 495, 'REWRITE', 11, c.a, 'fm', 'text-anchor="middle" transform="rotate(90 388 495) translate(0 -14)"') : R(599, 203, 186, 22, 11, c.bg, `stroke="${c.a}"`) + T(692, 218, 'NOT GROUNDED: REWRITE', 11.5, c.a, 'fm', 'text-anchor="middle"'))
  ;[0, 1, 2].forEach((i) => { s += move(spine, 6, -i * 2, `<circle r="10" fill="${c.g}" fill-opacity=".25"/><circle r="4.5" fill="${c.g}"/>`) })
  flow.forEach(([a, b, t], i) => {
    const [x, y, nw, nh] = node(i)
    s += R(x, y, nw, nh, 12, c.panel, `stroke="${c[t]}" stroke-width="1.5"`) + `<rect x="${x}" y="${y}" width="${nw}" height="${nh}" rx="12" fill="${c[t]}" fill-opacity=".18" class="node" style="animation:nd 6s infinite;animation-delay:${i}s"/>`
    s += `<circle cx="${x + 16}" cy="${y + 22}" r="4" fill="${c[t]}" class="pu" style="animation-delay:${i * 0.3}s"/>` + T(x + 27, y + 26.5, a, 13, c.ink, 'fm')
    s += narrow ? T(x + 27, y + 45, b, 13, c.mute) : lines(x + 12, y + 45, b, 16, 11.5, 14, c.mute)
  })
  s += `<style>@keyframes nd{0%,20%,100%{opacity:0}8%{opacity:1}}.node{opacity:0}</style>`
  if (!narrow) s += T(26, 248, 'SAHAY: 22 TOOLS, 5 MCP SERVERS', 11.5, c.mute, 'fm') + T(820, 248, 'KAIROS: 16 TYPED READ-ONLY TOOLS', 11.5, c.mute, 'fm', 'text-anchor="end"')
  return [w, h, s + beam('w', w, h)]
}

const toolRows = [
  ['g', 'AGENTS AND ML', [['LangGraph', 'Langgraph'], ['MCP', 'Modelcontextprotocol'], ['Claude', 'Claude'], ['Gemini', 'Googlegemini'], ['PyTorch', 'Pytorch'], ['scikit-learn', 'Scikitlearn'], ['MLflow', 'Mlflow'], ['OpenCV', 'Opencv'], ['pandas', 'Pandas']]],
  ['b', 'BACKEND AND DATA', [['Python', 'Python'], ['FastAPI', 'Fastapi'], ['Kafka', 'Apachekafka'], ['PostgreSQL', 'Postgresql'], ['TimescaleDB', 'Timescale'], ['MongoDB', 'Mongodb'], ['Redis', 'Redis'], ['DuckDB', 'Duckdb']]],
  ['v', 'FRONTEND AND CLOUD', [['TypeScript', 'Typescript'], ['React', 'React'], ['Next.js', 'Nextdotjs'], ['Three.js', 'Threedotjs'], ['Docker', 'Docker'], ['Kubernetes', 'Kubernetes'], ['Terraform', 'Terraform'], ['GitHub Actions', 'Githubactions'], ['OpenTelemetry', 'Opentelemetry']]],
]
function toolCard(c, narrow) {
  const w = narrow ? NARROW : WIDE, h = 286
  let s = frame(c, 't', w, h, c.v, c.b) + `<defs><linearGradient id="tf"><stop stop-color="#000"/><stop offset=".08" stop-color="#fff"/><stop offset=".92" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient><mask id="tm"><rect x="2" width="${w - 4}" height="${h}" fill="url(#tf)"/></mask></defs>`
  s += T(26, 42, 'Toolbelt', 22, c.ink, 'fd')
  toolRows.forEach(([t, label, items], r) => {
    const y = 66 + r * 70
    const width = items.reduce((n, [l]) => n + chipW(l, true) + 10, 0)
    const row = (off) => items.reduce(([acc, x], [l, ic]) => [acc + chip(c, x, y + 16, l, c[t], ic), x + chipW(l, true) + 10], ['', off])[0]
    s += T(26, y + 6, label, 11.5, c[t], 'fm') + `<g mask="url(#tm)"><g class="mq${r === 1 ? ' rv' : ''}" style="--w:-${width.toFixed(1)}px;--t:${30 + r * 5}s">${row(10)}${row(10 + width)}</g></g>`
  })
  return [w, h, s + beam('t', w, h)]
}

function terminal(c, narrow) {
  const w = narrow ? NARROW : WIDE, h = narrow ? 372 : 300, x = narrow ? 24 : 262
  let s = frame(c, 'n', w, h, c.g, c.v) + `<path d="M1 42H${w - 1}" stroke="${c.line}"/>` + ['r', 'a', 'g'].map((t, i) => `<circle cx="${24 + i * 18}" cy="22" r="5" fill="${c[t]}"/>`).join('') + T(w / 2, 26, 'ravi@blr: ~', 12, c.mute, 'fm', 'text-anchor="middle"')
  const mark = ['111110', '110011', '110011', '111110', '110110', '110011', '110011']
  if (!narrow) mark.forEach((row, j) => [...row].forEach((on, i) => { s += R(48 + i * 27, 74 + j * 27, 22, 22, 5, on === '1' ? [c.g, c.b, c.v][Math.floor((i + j) / 4) % 3] : c.line, `class="tw" style="animation-delay:${(-(i + j) * 0.3).toFixed(1)}s"`) }))
  const rows = [
    ['now', 'AI/ML Engineering Intern, BLP Industry.AI'],
    ['study', `B.Tech CSE (AI & ML), ${education.school}`],
    ['award', `${achievements[0].title}, siNUsoid vX CTF`],
    ['cert', achievements[1].title],
    ['open_to', 'AI/ML, GenAI, forward-deployed roles (2027)'],
  ]
  s += T(x, 76, '$ whoami --verbose', 13.5, c.g, 'fm')
  rows.forEach(([k, v], i) => {
    const y = narrow ? 108 + i * 46 : 108 + i * 32
    s += `<rect x="${x - 10}" y="${y - 19}" width="${w - x - 14}" height="${narrow ? 46 : 30}" rx="7" fill="${c.g}" class="node" style="animation:nd 7s infinite;animation-delay:${(i * 1.4).toFixed(1)}s"/><g>${T(x, y, k, 13, c.b, 'fm')}${T(narrow ? x : x + 84, narrow ? y + 19 : y, v, 13.5, c.ink)}</g>`
  })
  s += `<style>@keyframes nd{0%,24%,100%{opacity:0}10%{opacity:.16}}.node{opacity:0}</style>`
  const ey = narrow ? 346 : 272
  s += T(x, ey, '$', 13.5, c.g, 'fm') + `<rect x="${x + 16}" y="${ey - 12}" width="9" height="16" fill="${c.g}" class="cu"/>`
  return [w, h, s + beam('n', w, h)]
}

function heading(c, narrow, text, tone) {
  const w = narrow ? NARROW : WIDE, size = narrow ? 23 : 26, tw = text.length * size * 0.66 + 44, m = w / 2
  let s = T(m, 36, text, size, c.ink, 'fd', 'text-anchor="middle" letter-spacing="-.4"')
  ;[[m - tw / 2, 10], [m + tw / 2, w - 10]].forEach(([a, b]) => {
    s += `<path d="M${a} 28H${b}" stroke="${c.line}" stroke-width="2"/><circle cx="${a}" cy="28" r="4" fill="${c[tone]}" class="pu"/>` + (Math.abs(b - a) > 20 ? move(`M${a} 28H${b}`, 2.6, 0, `<rect x="-14" y="-1.5" width="28" height="3" rx="1.5" fill="${c[tone]}"/>`) : '')
  })
  return [w, 56, s]
}

function button(c, label, ic, tone, i) {
  const w = 156, h = 46, linkedIn = 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.850 3.370-1.850 3.601 0 4.267 2.370 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452z'
  const mail = 'M2 5h20v14H2zM2 6l10 8 10-8', globe = 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20M2 12h20M12 2c-6 6-6 14 0 20 6-6 6-14 0-20'
  const art = ic === 'li' ? `<path d="${linkedIn}" fill="${tone}"/>` : ic === 'gh' ? `<path d="${icons.siGithub.path}" fill="${tone}"/>` : `<path d="${ic === 'mail' ? mail : globe}" fill="none" stroke="${tone}" stroke-width="2" stroke-linejoin="round"/>`
  const s = `<defs><clipPath id="bc"><rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="12"/></clipPath><linearGradient id="bs"><stop stop-color="${tone}" stop-opacity="0"/><stop offset=".5" stop-color="${tone}" stop-opacity=".45"/><stop offset="1" stop-color="${tone}" stop-opacity="0"/></linearGradient></defs>${R(1, 1, w - 2, h - 2, 12, c.panel, `stroke="${tone}" stroke-opacity=".7" stroke-width="1.5"`)}<g clip-path="url(#bc)"><rect x="-70" width="70" height="${h}" fill="url(#bs)" class="sh" style="--d:240px;animation-delay:${i * 0.4}s"/></g><g transform="translate(20 14) scale(.78)" class="pu" style="animation-duration:3s;animation-delay:${i * 0.4}s">${art}</g>${T(50, 28, label, 14.5, c.ink, 'fd')}`
  return [w, h, s]
}

function footer(c, narrow) {
  const w = narrow ? NARROW : WIDE, h = 200
  const wave = (y, a) => `M0 ${y}` + Array.from({ length: 2 }, () => `q${w / 4}-${a} ${w / 2} 0t${w / 2} 0`).join('') + `V${h}H0Z`
  let s = frame(c, 'f', w, h, c.g, c.a) + `<defs><clipPath id="fc"><rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="18"/></clipPath></defs><g clip-path="url(#fc)">`
  ;[['v', 128, 34, 13, .22], ['b', 144, 28, 9, .28], ['g', 160, 22, 6, .4]].forEach(([t, y, a, d, o], i) => { s += `<path d="${wave(y, a)}" fill="${c[t]}" fill-opacity="${o}" class="wv${i === 1 ? ' rv' : ''}" style="--w:-${w}px;--t:${d}s"/>` })
  s += '</g>' + T(w / 2, 58, narrow ? 'Have an AI system' : 'Have an AI system that must be right?', narrow ? 24 : 27, c.ink, 'fd', 'text-anchor="middle"')
  s += narrow ? T(w / 2, 86, 'that must be right?', 24, c.ink, 'fd', 'text-anchor="middle"') : ''
  s += T(w / 2, narrow ? 112 : 88, person.email, 14, c.g, 'fm', 'text-anchor="middle"')
  return [w, h, s + beam('f', w, h)]
}

// ---------- build ----------
await mkdir(out, { recursive: true })
const jobs = []
for (const [theme, c] of Object.entries(themes)) {
  const add = (name, label, [w, h, body]) => jobs.push(save(name, theme, w, h, label, body))
  for (const [suffix, narrow] of [['', false], ['-narrow', true]]) {
    add(`hero${suffix}`, `${person.name}, ${person.role}`, hero(c, narrow))
    add(`proof${suffix}`, 'Evaluation numbers', proofCard(c, narrow))
    add(`agents${suffix}`, 'Agent workflow', agentCard(c, narrow))
    add(`toolbelt${suffix}`, skills.map((g) => g.group).join(', '), toolCard(c, narrow))
    add(`terminal${suffix}`, 'About Ravi', terminal(c, narrow))
    add(`footer${suffix}`, 'Contact', footer(c, narrow))
    for (const [id, text, tone] of [['production', 'Production work', 'g'], ['systems', 'Systems I built', 'v'], ['activity', 'GitHub activity', 'b']]) add(`h-${id}${suffix}`, text, heading(c, narrow, text, tone))
  }
  for (const p of experience.projects) add(p.id, p.client, projectCard(c, p.id, c[p.tone], c.v, p.client, p.name, p.scene, p.metrics, p.cards, p.stack.slice(0, 5), `${experience.company}, ${experience.dates.split(' - ')[0]} to now`))
  for (const p of work) add(p.id, p.name, projectCard(c, p.id, c[p.tone], c.g, p.name, p.kind, p.scene, p.metrics, p.id === 'kairos' ? ['Six forecasting candidates, one promotion gate', 'Monte Carlo supply twin and approval ledger', 'Copilot checks every number against its source'] : ['Multilingual emergency rules, no LLM needed', 'A person confirms before every write', '78 golden and 24 held-out evaluation cases'], p.stack.slice(0, 5), p.id === 'kairos' ? 'Metrics: synthetic benchmark' : 'Designed to serve 1 lakh users daily'))
  ;[['portfolio', 'Portfolio', 'globe', 'g'], ['linkedin', 'LinkedIn', 'li', 'b'], ['email', 'Email me', 'mail', 'a'], ['repos', 'Projects', 'gh', 'v']].forEach(([id, l, ic, t], i) => add(`btn-${id}`, l, button(c, l, ic, c[t], i)))
}
await Promise.all(jobs)
console.log(`Wrote ${jobs.length} cards to ${out}`)
