// Builds the animated SVG cards for the GitHub profile README.
// Usage: npm run cards -- [output directory]
// Content comes from src/data/profile.js, scenes from scripts/scenes.js.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import * as icons from 'simple-icons'
import subsetFont from 'subset-font'
import { experience, person, proof, skills, work, achievements, education } from '../src/data/profile.js'
import { R, T, loop, move, sceneCss, scenes } from './scenes.js'

const VERSION = 'v6' // Change when card art changes, so GitHub's image cache cannot serve old art.
const WIDE = 846
const NARROW = 420
const HALF = 415
const out = path.resolve(process.argv[2] ?? '../github-profile/assets')

// Neutral surfaces close to GitHub's own. Each project owns one colour in every card:
// g = airport (sky), b = Airtel (amber), v = Kairos (violet), a = Sahay (pink), r = alerts only.
const themes = {
  dark: { bg: '#0d1117', bg2: '#11161e', panel: '#171d27', line: '#2b3340', ink: '#f0f4f9', mute: '#9ba7b6', g: '#5cc4ff', b: '#ffb84d', v: '#b99bff', a: '#ff8fb8', r: '#ff6257', on: '#0d1117' },
  light: { bg: '#ffffff', bg2: '#f7f9fb', panel: '#ffffff', line: '#d5dbe3', ink: '#12161d', mute: '#566171', g: '#0a6cb0', b: '#9a5200', v: '#6b3fd1', a: '#b8225f', r: '#cf222e', on: '#ffffff' },
}

const cardCss = `
.be{stroke-dasharray:.16 .84;animation:be 6s linear infinite}@keyframes be{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
.up{animation:up .8s cubic-bezier(.16,1,.3,1) both}@keyframes up{from{transform:translateY(14px)}}
.sh{animation:sh 4.5s ease-in-out infinite}@keyframes sh{0%,20%{transform:translateX(0)}80%,100%{transform:translateX(var(--d))}}
.ro{animation:ro 12s infinite}@keyframes ro{0%{opacity:0;transform:translateY(12px)}3%,22%{opacity:1;transform:none}25%,100%{opacity:0;transform:translateY(-12px)}}
.ti{animation:ti 6s infinite}@keyframes ti{0%{opacity:.18}6%,90%{opacity:1}100%{opacity:.18}}
.wv{animation:wv var(--t) linear infinite}.wv.rv{animation-direction:reverse}@keyframes wv{to{transform:translateX(var(--w))}}
.hl{opacity:0;animation:hl var(--t) infinite}@keyframes hl{0%,16%,100%{opacity:0}7%{opacity:.2}}
.sw2{animation:sw2 5s linear infinite}@keyframes sw2{0%,12%,100%{opacity:1}5%{opacity:.3}}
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
  return R(x, y, w, 28, 8, c.panel, `stroke="${c.line}"`) + (ic ? icon(ic, x + 10, y + 7, 14, tone) : '') + T(x + (ic ? 31 : 11), y + 18, label, 11.5, c.ink, 'fm')
}
const frame = (c, p, w, h, tone, tone2) => `<defs><linearGradient id="${p}bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${c.bg}"/><stop offset="1" stop-color="${c.bg2}"/></linearGradient><linearGradient id="${p}bm"><stop stop-color="${tone}"/><stop offset="1" stop-color="${tone2}"/></linearGradient></defs>${R(1, 1, w - 2, h - 2, 12, `url(#${p}bg)`, `stroke="${c.line}"`)}`
const beam = (p, w, h) => `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="12" fill="none" stroke="url(#${p}bm)" stroke-width="2" stroke-linecap="round" pathLength="1" class="be"/>`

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
  let s = frame(c, 'h', w, h, c.g, c.v)
  s += `<defs><pattern id="hd" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="${c.mute}" fill-opacity=".28"/></pattern><clipPath id="hc">${nameText('#000')}</clipPath><linearGradient id="hs"><stop stop-color="${c.g}" stop-opacity="0"/><stop offset=".35" stop-color="${c.g}"/><stop offset=".65" stop-color="${c.v}"/><stop offset="1" stop-color="${c.v}" stop-opacity="0"/></linearGradient><radialGradient id="hg"><stop stop-color="${c.g}" stop-opacity=".2"/><stop offset="1" stop-color="${c.g}" stop-opacity="0"/></radialGradient></defs>`
  s += R(1, 1, w - 2, h - 2, 12, 'url(#hd)') + `<circle cx="${narrow ? 210 : 655}" cy="${narrow ? 460 : 196}" r="230" fill="url(#hg)"/>`
  const pill = 'AI/ML ENGINEER'
  s += `<g class="up">${R(x, narrow ? 36 : 54, 160, 28, 14, c.g, `fill-opacity=".12" stroke="${c.g}" stroke-opacity=".6"`)}<circle cx="${x + 16}" cy="${narrow ? 50 : 68}" r="4" fill="${c.g}"/>${T(x + 30, narrow ? 54 : 72, pill, 12, c.g, 'fm')}</g>`
  s += `<g class="up" style="animation-delay:.12s">${nameText(c.ink)}</g><g clip-path="url(#hc)"><rect class="sh" style="--d:${w * 0.95}px" x="-200" y="${y0 - 60}" width="200" height="${lh * 3 + 30}" fill="url(#hs)"/></g>`
  const ry = y0 + (names.length - 1) * lh + (narrow ? 44 : 46)
  s += `<g>${person.roles.map((r, i) => `<g class="ro" style="animation-delay:${i * 3}s"${i ? ' opacity="0"' : ''}>${T(x, ry, r, narrow ? 18 : 20, c.g, 'fs')}</g>`).join('')}</g>`
  if (!narrow) {
    s += T(x, ry + 30, 'AI/ML Engineering Intern at BLP Industry.AI', 14.5, c.mute)
    const cy = 306
    s += `<path d="M${x} ${cy}H420" stroke="${c.line}"/>`
    let cx = x
    for (const [l, t] of [['Airports', 'g'], ['Fleets', 'b'], ['Supply chain', 'v'], ['Healthcare', 'a']]) { const cw = chipW(l) + 14; s += R(cx, cy + 20, cw, 28, 8, c.panel, `stroke="${c.line}"`) + `<circle cx="${cx + 14}" cy="${cy + 34}" r="4" fill="${c[t]}"/>` + T(cx + 25, cy + 38, l, 11.5, c.ink, 'fm'); cx += cw + 8 }
  } else s += T(x, ry + 28, 'Intern at BLP Industry.AI, Bengaluru', 14.5, c.mute)
  s += `<g transform="translate(${narrow ? 30 : 462} ${narrow ? 278 : 10}) scale(${narrow ? 0.95 : 1})">${loop(c, 'l')}</g>`
  return [w, h, s + beam('h', w, h)]
}

function projectCard(c, p, tone, title, subtitle, scene, metrics, items, stack, footer) {
  const h = 566
  let s = frame(c, p, HALF, h, tone, tone)
  s += scenes[scene](c, `${p}s`).replace(/^/, '<g transform="translate(0 6)">') + '</g>'
  s += `<path d="M20 232H395" stroke="${c.line}"/>`
  s += T(20, 265, title, 21, c.ink, 'fd', 'letter-spacing="-.3"')
  s += T(20, 290, subtitle, 13, tone, 'fm')
  metrics.forEach((m, i) => {
    const x = 20 + i * 127
    if (i) s += `<path d="M${x - 5} 310V374" stroke="${c.line}"/>`
    s += T(x + (i ? 8 : 0), 339, m.value, 28, c.ink, 'fd', 'letter-spacing="-.6"') + T(x + (i ? 8 : 0), 364, m.label, 11.5, c.mute)
  })
  items.forEach((it, i) => {
    const y = 412 + i * 27
    s += `<path d="M21 ${y - 9}l4 4l7-8" fill="none" stroke="${tone}" stroke-width="2.2" stroke-linecap="round"/>` + T(42, y, it, 13, c.ink)
  })
  let x = 20
  for (const l of stack) { const w = chipW(l); if (x + w > 398) break; s += chip(c, x, 486, l, tone); x += w + 7 }
  s += T(20, 543, footer, 12, c.mute, 'fm') 
  return [HALF, h, s]
}

function proofCard(c, narrow) {
  const w = narrow ? NARROW : WIDE, cw = narrow ? 182 : 190, ch = 182, h = narrow ? 488 : 278
  let s = frame(c, 'p', w, h, c.g, c.v) + T(26, 42, 'Measured before it ships', 22, c.ink, 'fd') + T(26, 64, 'One mark is one tool, one case, one run or one test', 13, c.mute)
  const tones = { Kairos: c.v, Sahay: c.a }
  proof.forEach((m, i) => {
    const x = (narrow ? 22 : 26) + (narrow ? i % 2 : i) * (cw + (narrow ? 12 : 11.5)), y = 82 + (narrow ? Math.floor(i / 2) * (ch + 12) : 0), t = tones[m.from]
    s += R(x, y, cw, ch, 8, c.panel, `stroke="${c.line}"`) + T(x + 14, y + 44, m.value, 36, c.ink, 'fd', 'letter-spacing="-1"') + T(x + cw - 14, y + 30, m.from, 11.5, t, 'fm', 'text-anchor="end"')
    const n = Number(m.value), per = n < 50 ? 14 : 27, pitch = (cw - 28) / per, size = pitch * 0.72
    for (let k = 0; k < n; k++) s += `<rect x="${(x + 14 + (k % per) * pitch).toFixed(1)}" y="${(y + 60 + Math.floor(k / per) * pitch).toFixed(1)}" width="${size.toFixed(1)}" height="${size.toFixed(1)}" fill="${t}" class="sw2" style="animation-delay:${((k % per) * 0.07 + i * 0.6 - 5).toFixed(2)}s"/>`
    s += lines(x + 14, y + 137, m.label, 25, 12.5, 17, c.ink)
  })
  return [w, h, s]
}

const flow = [
  ['GUARD', 'block bad input'], ['PLAN', 'route and pick tools'], ['CONFIRM', 'person approves writes', true],
  ['ACT', 'typed MCP tools'], ['VERIFY', 'check every number'], ['ANSWER', 'with its evidence'],
]
function agentCard(c, narrow) {
  const w = narrow ? NARROW : WIDE, h = narrow ? 610 : 272
  let s = frame(c, 'w', w, h, c.g, c.v) + T(26, 42, 'How my agents work', 22, c.ink, 'fd') + T(26, 64, narrow ? 'A bounded loop. Evidence is required.' : 'One request, a bounded loop, and evidence for every answer', 13, c.mute)
  const node = (i) => narrow ? [60, 88 + i * 84, 300, 58] : [26 + i * 135, 96, 119, 72]
  const spine = narrow ? 'M210 88V566' : 'M26 132H820'
  s += `<path d="${spine}" stroke="${c.line}" stroke-width="2"/>`
  const back = narrow ? 'M360 453H394V537H360' : 'M625 168V214H760V168'
  s += `<path d="${back}" fill="none" stroke="${c.r}" stroke-width="1.6" stroke-dasharray="4 5"/>` + move(back, 4, 0, `<circle r="4" fill="${c.r}"/>`) + (narrow ? T(388, 495, 'REWRITE', 11, c.r, 'fm', 'text-anchor="middle" transform="rotate(90 388 495) translate(0 -14)"') : R(599, 203, 186, 22, 11, c.bg, `stroke="${c.r}"`) + T(692, 218, 'NOT GROUNDED: REWRITE', 11.5, c.r, 'fm', 'text-anchor="middle"'))
  s += move(spine, 6, 0, `<circle r="10" fill="${c.g}" fill-opacity=".25"/><circle r="4.5" fill="${c.g}"/>`)
  flow.forEach(([a, b, byPerson], i) => {
    const t = byPerson ? 'b' : 'g'
    const [x, y, nw, nh] = node(i)
    s += R(x, y, nw, nh, 12, c.panel, `stroke="${byPerson ? c.b : c.line}" stroke-width="1.5"`) + `<rect x="${x}" y="${y}" width="${nw}" height="${nh}" rx="12" fill="${c[t]}" fill-opacity=".18" class="node" style="animation:nd 6s infinite;animation-delay:${i}s"/>`
    s += T(x + 12, y + 26.5, a, 13.5, c.ink, 'fm')
    s += narrow ? T(x + 12, y + 45, b, 13, c.mute) : lines(x + 12, y + 45, b, 16, 11.5, 14, c.mute)
  })
  s += `<style>@keyframes nd{0%,20%,100%{opacity:0}8%{opacity:1}}.node{opacity:0}</style>`
  if (!narrow) s += T(26, 248, 'SAHAY: 22 TOOLS, 5 MCP SERVERS', 11.5, c.mute, 'fm') + T(820, 248, 'KAIROS: 16 TYPED READ-ONLY TOOLS', 11.5, c.mute, 'fm', 'text-anchor="end"')
  return [w, h, s]
}

const toolRows = [
  ['g', 'AGENTS AND ML', [['LangGraph', 'Langgraph'], ['MCP', 'Modelcontextprotocol'], ['Claude', 'Claude'], ['Gemini', 'Googlegemini'], ['PyTorch', 'Pytorch'], ['scikit-learn', 'Scikitlearn'], ['MLflow', 'Mlflow'], ['OpenCV', 'Opencv'], ['pandas', 'Pandas']]],
  ['g', 'BACKEND AND DATA', [['Python', 'Python'], ['FastAPI', 'Fastapi'], ['Kafka', 'Apachekafka'], ['PostgreSQL', 'Postgresql'], ['TimescaleDB', 'Timescale'], ['MongoDB', 'Mongodb'], ['Redis', 'Redis'], ['DuckDB', 'Duckdb']]],
  ['g', 'FRONTEND AND CLOUD', [['TypeScript', 'Typescript'], ['React', 'React'], ['Next.js', 'Nextdotjs'], ['Three.js', 'Threedotjs'], ['Docker', 'Docker'], ['Kubernetes', 'Kubernetes'], ['Terraform', 'Terraform'], ['GitHub Actions', 'Githubactions'], ['OpenTelemetry', 'Opentelemetry']]],
]
function toolCard(c, narrow) {
  const w = narrow ? NARROW : WIDE, left = 26, right = w - 20
  const total = toolRows.reduce((sum, [, , items]) => sum + items.length, 0)
  let s = T(left, 42, 'Toolbelt', 22, c.ink, 'fd'), y = 66, n = 0
  for (const [t, label, items] of toolRows) {
    s += T(left, y + 8, label, 12, c.mute, 'fm')
    y += 20
    let x = left
    for (const [l, ic] of items) {
      const cw = chipW(l, true)
      if (x + cw > right) { x = left; y += 36 }
      s += chip(c, x, y, l, c[t], ic) + `<rect x="${x}" y="${y}" width="${cw}" height="28" rx="8" fill="${c[t]}" class="hl" style="--t:${total * 0.4}s;animation-delay:${(n++ * 0.4).toFixed(1)}s"/>`
      x += cw + 8
    }
    y += 52
  }
  const h = y - 4
  return [w, h, frame(c, 't', w, h, c.g, c.v) + s]
}

function facts(c, narrow) {
  const w = narrow ? NARROW : WIDE, h = narrow ? 330 : 262, x = narrow ? 24 : 262
  let s = frame(c, 'n', w, h, c.g, c.v)
  const mark = ['111110', '110011', '110011', '111110', '110110', '110011', '110011']
  if (!narrow) mark.forEach((row, j) => [...row].forEach((on, i) => { if (on === '1') s += R(40 + i * 28, 36 + j * 28, 23, 23, 3, c.g, `class="tw" style="animation-delay:${(-(i + j) * 0.3).toFixed(1)}s"`) }))
  const rows = [
    ['Now', 'AI/ML Engineering Intern, BLP Industry.AI'],
    ['Study', `B.Tech CSE (AI & ML), ${education.school}`],
    ['Award', `${achievements[0].title}, siNUsoid vX CTF`],
    ['Certificate', achievements[1].title],
    ['Open to', 'AI/ML, GenAI, forward-deployed roles (2027)'],
  ]
  rows.forEach(([k, v], i) => {
    const y = narrow ? 44 + i * 60 : 54 + i * 42
    if (i) s += `<path d="M${x} ${y - (narrow ? 22 : 27)}H${w - 26}" stroke="${c.line}"/>`
    s += T(x, y, k, 13, c.mute) + T(narrow ? x : x + 104, narrow ? y + 20 : y, v, 15, c.ink)
  })
  return [w, h, s]
}

function button(c, label, ic, tone, i) {
  const w = 156, h = 46, linkedIn = 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.850 3.370-1.850 3.601 0 4.267 2.370 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452z'
  const mail = 'M2 5h20v14H2zM2 6l10 8 10-8', globe = 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20M2 12h20M12 2c-6 6-6 14 0 20 6-6 6-14 0-20'
  const art = ic === 'li' ? `<path d="${linkedIn}" fill="${tone}"/>` : ic === 'gh' ? `<path d="${icons.siGithub.path}" fill="${tone}"/>` : `<path d="${ic === 'mail' ? mail : globe}" fill="none" stroke="${tone}" stroke-width="2" stroke-linejoin="round"/>`
  const s = `<defs><clipPath id="bc"><rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="12"/></clipPath><linearGradient id="bs"><stop stop-color="${tone}" stop-opacity="0"/><stop offset=".5" stop-color="${tone}" stop-opacity=".45"/><stop offset="1" stop-color="${tone}" stop-opacity="0"/></linearGradient></defs>${R(1, 1, w - 2, h - 2, 12, c.panel, `stroke="${i ? c.line : tone}" stroke-width="1.5"`)}<g clip-path="url(#bc)"><rect x="-70" width="70" height="${h}" fill="url(#bs)" class="sh" style="--d:240px;animation-delay:${i * 0.4}s"/></g><g transform="translate(20 14) scale(.78)">${art}</g>${T(50, 28, label, 14.5, c.ink, 'fd')}`
  return [w, h, s]
}

function footer(c, narrow) {
  const w = narrow ? NARROW : WIDE, h = 200
  const wave = (y, a) => `M0 ${y}` + Array.from({ length: 2 }, () => `q${w / 4}-${a} ${w / 2} 0t${w / 2} 0`).join('') + `V${h}H0Z`
  let s = frame(c, 'f', w, h, c.g, c.v) + `<defs><clipPath id="fc"><rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="12"/></clipPath></defs><g clip-path="url(#fc)">`
  ;[['v', 128, 34, 26, .22], ['v', 144, 28, 18, .28], ['g', 160, 22, 12, .4]].forEach(([t, y, a, d, o], i) => { s += `<path d="${wave(y, a)}" fill="${c[t]}" fill-opacity="${o}" class="wv${i === 1 ? ' rv' : ''}" style="--w:-${w}px;--t:${d}s"/>` })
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
    add(`facts${suffix}`, 'About Ravi', facts(c, narrow))
    add(`footer${suffix}`, 'Contact', footer(c, narrow))
  }
  for (const p of experience.projects) add(p.id, p.client, projectCard(c, p.id, c[p.tone], p.client, p.name, p.scene, p.metrics, p.cards, p.stack.slice(0, 5), `${experience.company}, ${experience.dates.split(' - ')[0]} to now`))
  for (const p of work) add(p.id, p.name, projectCard(c, p.id, c[p.tone], p.name, p.kind, p.scene, p.metrics, p.id === 'kairos' ? ['Six forecasting candidates, one promotion gate', 'Monte Carlo supply twin and approval ledger', 'Copilot checks every number against its source'] : ['Multilingual emergency rules, no LLM needed', 'A person confirms before every write', '78 golden and 24 held-out evaluation cases'], p.stack.slice(0, 5), p.id === 'kairos' ? 'Metrics: synthetic benchmark' : 'Designed to serve 1 lakh users daily'))
  ;[['portfolio', 'Portfolio', 'globe', 'g'], ['linkedin', 'LinkedIn', 'li', 'g'], ['email', 'Email me', 'mail', 'g'], ['repos', 'Projects', 'gh', 'g']].forEach(([id, l, ic, t], i) => add(`btn-${id}`, l, button(c, l, ic, c[t], i)))
}
await Promise.all(jobs)
console.log(`Wrote ${jobs.length} cards to ${out}`)
