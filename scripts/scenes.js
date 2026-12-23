// Animated SVG scenes for the GitHub profile cards (scripts/build-readme-cards.mjs).
// The site does not use them. It has its own working models in src/models and src/labs.
// Rule: all shapes are visible without animation. Moving packets carry class "mv",
// so reduced motion hides them and stops the rest.

export const sceneCss = `
.fd{font-family:Disp,'Archivo Variable',Archivo,'Arial Black',sans-serif;font-weight:800;font-stretch:118%}
.fs{font-family:Body,'Geist Variable',-apple-system,'Segoe UI',Helvetica,Arial,sans-serif;font-weight:500}
.fm{font-family:Mono,'Geist Mono Variable',ui-monospace,Menlo,Consolas,monospace;font-weight:500}
.pu{animation:pu 1.8s ease-in-out infinite}@keyframes pu{50%{opacity:.25}}
.ri{transform-box:fill-box;transform-origin:center;animation:ri 2.6s ease-out infinite}@keyframes ri{0%{transform:scale(.3);opacity:.9}100%{transform:scale(1);opacity:0}}
.da{stroke-dasharray:4 6;animation:da 1.1s linear infinite}@keyframes da{to{stroke-dashoffset:-20}}
.sp{transform-box:fill-box;transform-origin:center;animation:sp 24s linear infinite}@keyframes sp{to{transform:rotate(360deg)}}
.rv{animation-direction:reverse}
.sw{animation:sw 5s ease-in-out infinite alternate}@keyframes sw{from{transform:rotate(-24deg)}to{transform:rotate(26deg)}}
.sc{animation:sc 2.8s ease-in-out infinite alternate}@keyframes sc{from{transform:translateY(0)}to{transform:translateY(74px)}}
.dr{stroke-dasharray:1;animation:dr 9s linear infinite}@keyframes dr{0%{stroke-dashoffset:1}100%{stroke-dashoffset:0}}
.fc{stroke-dasharray:1;animation:fc 7s ease-in-out infinite}@keyframes fc{0%{stroke-dashoffset:1}35%,92%{stroke-dashoffset:0;opacity:1}100%{stroke-dashoffset:0;opacity:0}}
.bd{animation:bd 7s ease-in-out infinite}@keyframes bd{0%,34%{opacity:0}48%,92%{opacity:1}100%{opacity:0}}
.ba{transform-box:fill-box;transform-origin:50% 100%;animation:ba 2.4s ease-in-out infinite alternate}@keyframes ba{from{transform:scaleY(.45)}to{transform:scaleY(1)}}
.c3{animation:c3 7.5s linear infinite}@keyframes c3{0%,31%{opacity:1}34%,97%{opacity:0}100%{opacity:1}}
.gl{animation:gl 6s ease-in-out infinite}.gr{animation:gr 6s ease-in-out infinite}
@keyframes gl{0%,36%{transform:none}46%,72%{transform:translateY(-11px)}84%,100%{transform:none}}
@keyframes gr{0%,36%{transform:none}46%,72%{transform:translateY(11px)}84%,100%{transform:none}}
.ec{stroke-dasharray:.28 .72;animation:ec 3.2s linear infinite}@keyframes ec{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
.still{display:none}
@media (prefers-reduced-motion:reduce){*{animation:none!important}.mv{display:none}.still{display:inline}.c3+.c3{opacity:0}.dr,.fc{stroke-dasharray:none}}
`

export const R = (x, y, w, h, r, fill, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`
export const T = (x, y, s, size, fill, cls = 'fs', extra = '') =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" class="${cls}" ${extra}>${String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text>`
export const move = (path, dur, begin, inner, rot = false) =>
  `<g class="mv">${inner}<animateMotion dur="${dur}s" begin="${begin}s" repeatCount="indefinite" path="${path}"${rot ? ' rotate="auto"' : ''}/></g>`

// Four stages with data packets that run between them.
function strip(c, y, labels, tones) {
  const w = 89, gap = 13
  const x = (i) => 10 + i * (w + gap)
  return labels.map((l, i) => {
    const tone = c[tones[i]]
    const link = i < 3 ? `<path d="M${x(i) + w} ${y + 14}h${gap}" stroke="${tone}" stroke-width="1.5" class="da"/>` : ''
    return `${link}${R(x(i), y, w, 28, 8, c.panel, `stroke="${c.line}"`)}${T(x(i) + w / 2, y + 18, l, 10.5, c.ink, 'fm', 'text-anchor="middle"')}`
  }).join('') + [0, 1, 2].map((i) => move(`M10 ${y + 28}H${x(3) + w}`, 3.6, -i * 1.2, `<rect x="-9" y="-1.25" width="18" height="2.5" rx="1.25" fill="${c[tones[i + 1]]}"/>`)).join('')
}

const bracket = (col, s = 8) => `<path d="M${-s} ${-s + 4}V${-s}H${-s + 4}M${s - 4} ${-s}H${s}V${-s + 4}M${s} ${s - 4}V${s}H${s - 4}M${-s + 4} ${s}H${-s}V${s - 4}" fill="none" stroke="${col}" stroke-width="1.3"/>`

// Terminal floor: passengers queue in per-airline zones, a camera sweeps, a plane departs.
export function airport(c, p) {
  const zones = [['g', 20], ['b', 116], ['v', 212]]
  let s = `<defs><radialGradient id="${p}cone" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="scale(200)"><stop stop-color="${c.g}" stop-opacity=".34"/><stop offset="1" stop-color="${c.g}" stop-opacity="0"/></radialGradient></defs>`
  for (const [tone, x] of zones) {
    const col = c[tone]
    s += R(x, 40, 86, 116, 8, col, `fill-opacity=".07" stroke="${col}" stroke-opacity=".6" class="da"`)
    for (let i = 0; i < 2; i++) s += R(x + 6 + i * 40, 20, 34, 11, 3, col, `fill-opacity="${i ? 0.35 : 0.9}" ${i ? '' : 'class="pu"'}`)
    const q = `M${x + 14} 172V128Q${x + 14} 118 ${x + 24} 118H${x + 62}Q${x + 72} 118 ${x + 72} 108V96Q${x + 72} 86 ${x + 62} 86H${x + 24}Q${x + 14} 86 ${x + 14} 76V68Q${x + 14} 58 ${x + 24} 58V30`
    s += `<path d="${q}" fill="none" stroke="${col}" stroke-opacity=".2" stroke-width="1"/>`
    ;[[24, 58], [62, 86], [40, 118]].forEach(([dx, y]) => { s += `<circle cx="${x + dx}" cy="${y}" r="3.5" fill="${col}" class="still"/>` })
    for (let i = 0; i < 5; i++) s += move(q, 11 + zones.findIndex((z) => z[1] === x), -i * 2.3, `<circle r="4" fill="${col}"/>${i % 2 ? '' : bracket(col)}`)
  }
  // Runway and departure
  s += `<path d="M322 168L402 58" stroke="${c.line}" stroke-width="22" stroke-linecap="round"/><path d="M322 168L402 58" stroke="${c.mute}" stroke-width="1.4" stroke-dasharray="7 8" class="da"/>`
  const plane = `<path d="M13 0C13-2 9-2.4 6-2.4L-1-11H-5L-2-2.4H-8L-11-6H-13.5L-12 0L-13.5 6H-11L-8 2.4H-2L-5 11H-1L6 2.4C9 2.4 13 2 13 0Z" fill="${c.ink}"/>`
  s += `<g transform="translate(354 124) rotate(-54)" class="still">${plane}</g>`
  s += move('M316 176L414 41', 5, 0, plane, true)
  // Camera
  s += `<g transform="translate(318 24)"><g class="sw"><path d="M0 0L-190 26A192 192 0 0 0 -104 160Z" fill="url(#${p}cone)"/></g><rect x="-9" y="-8" width="24" height="14" rx="4" fill="${c.panel}" stroke="${c.g}" stroke-width="1.4"/><circle cx="-5" cy="-1" r="3.4" fill="${c.g}"/><circle cx="10" cy="-4" r="1.6" fill="${c.r}" class="pu"/></g>`
  return s + strip(c, 180, ['DEEPSTREAM', 'KAFKA', 'TIMESCALEDB', 'FASTAPI'], ['g', 'b', 'v', 'a'])
}

// City map: a vehicle follows its GPS route, the driver camera is checked, an alert fires.
export function fleet(c, p) {
  const route = 'M-10 134H64Q78 134 78 120V74Q78 60 92 60H150Q164 60 164 74V98Q164 112 178 112H236Q250 112 250 126V178'
  const roads = ['M0 28H270', 'M30 0V176', 'M0 96H270', 'M122 0V176', 'M206 0V176', 'M0 158H270']
  let s = `<defs><clipPath id="${p}map"><rect x="10" y="10" width="258" height="158" rx="10"/></clipPath><clipPath id="${p}cam"><rect x="282" y="14" width="123" height="96" rx="9"/></clipPath><linearGradient id="${p}scan" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${c.b}" stop-opacity="0"/><stop offset="1" stop-color="${c.b}" stop-opacity=".5"/></linearGradient></defs>`
  s += `<g clip-path="url(#${p}map)">${R(10, 10, 258, 158, 10, c.b, 'fill-opacity=".06"')}`
  roads.forEach((d) => { s += `<path d="${d}" stroke="${c.line}" stroke-width="7" fill="none"/>` })
  s += R(40, 38, 28, 48, 4, c.g, 'fill-opacity=".14"') + R(214, 38, 40, 48, 4, c.g, 'fill-opacity=".14"') + R(130, 118, 32, 30, 4, c.v, 'fill-opacity=".16"')
  s += `<circle cx="164" cy="86" r="38" fill="${c.v}" fill-opacity=".08" stroke="${c.v}" class="da"/>`
  s += `<path d="${route}" fill="none" stroke="${c.b}" stroke-opacity=".3" stroke-width="3"/><path d="${route}" pathLength="1" class="dr" fill="none" stroke="${c.b}" stroke-width="3" stroke-linecap="round"/>`
  ;[[78, 96, 'g'], [250, 150, 'g']].forEach(([x, y, t]) => { s += `<circle cx="${x}" cy="${y}" r="4" fill="${c[t]}"/><circle cx="${x}" cy="${y}" r="13" fill="none" stroke="${c[t]}" class="ri"/>` })
  s += `<circle cx="164" cy="86" r="20" fill="none" stroke="${c.r}" stroke-width="1.6" class="ri"/><path d="M164 78l8 14h-16z" fill="${c.r}" class="pu"/>`
  s += move(route, 9, 0, `<rect x="-13" y="-6" width="17" height="12" rx="2.5" fill="${c.ink}"/><rect x="5" y="-5" width="8" height="10" rx="2.5" fill="${c.b}"/><path d="M13-4L34-11V11L13 4Z" fill="${c.a}" fill-opacity=".28"/>`, true)
  s += `</g>${R(10, 10, 258, 158, 10, 'none', `stroke="${c.line}"`)}`
  // Driver camera
  s += `<g clip-path="url(#${p}cam)">${R(282, 14, 123, 96, 9, c.panel)}<path d="M302 112Q304 84 330 82H356Q382 84 384 112Z" fill="${c.mute}" fill-opacity=".45"/><rect x="329" y="38" width="29" height="38" rx="14" fill="${c.mute}" fill-opacity=".75"/><path d="M322 84L366 112" stroke="${c.g}" stroke-width="5"/><rect x="362" y="54" width="9" height="19" rx="2" fill="${c.ink}" transform="rotate(12 366 63)"/><g class="sc"><rect x="282" y="8" width="123" height="18" fill="url(#${p}scan)"/><rect x="282" y="26" width="123" height="1.4" fill="${c.b}"/></g></g>`
  s += R(282, 14, 123, 96, 9, 'none', `stroke="${c.b}" stroke-opacity=".6"`) + `<circle cx="293" cy="25" r="3" fill="${c.r}" class="pu"/>`
  s += [['SEATBELT', 'g', [314, 78, 60, 30]], ['PHONE USE', 'a', [360, 48, 30, 34]], ['CAMERA VIEW', 'v', [288, 34, 111, 72]]].map(([l, t, b], i) =>
    `<g class="c3" style="animation-delay:${i * 2.5 - 7.5}s"${i ? ' opacity="0"' : ''}>${R(...b, 4, 'none', `stroke="${c[t]}" stroke-width="1.8"`)}${R(282, 120, 123, 22, 6, c[t], 'fill-opacity=".16"')}${T(343.5, 135, l, 10.5, c[t], 'fm', 'text-anchor="middle"')}</g>`).join('')
  s += R(282, 148, 123, 20, 6, c.panel, `stroke="${c.line}"`) + `<circle cx="294" cy="158" r="3" fill="${c.g}" class="pu"/>` + T(303, 162, 'GPS + CAMERA', 10, c.mute, 'fm')
  return s + strip(c, 180, ['MEDIAMTX', 'GEMINI', 'POSTGRESQL', 'FASTAPI'], ['b', 'v', 'g', 'a'])
}

// Demand history draws, then the forecast and its uncertainty band open.
export function forecast(c, p) {
  const hist = 'M18 118L34 104L50 112L66 84L82 98L98 78L114 92L130 62L146 82L162 70L178 88L194 66L210 78'
  const med = 'M210 78C236 66 252 88 276 72S318 50 340 62S378 48 398 42'
  const band = 'M210 78C236 54 252 70 276 50S318 24 340 32S378 16 398 10V76C378 82 364 88 340 92S300 86 276 96S236 80 210 78Z'
  let s = `<defs><linearGradient id="${p}bn"><stop stop-color="${c.v}" stop-opacity=".5"/><stop offset="1" stop-color="${c.v}" stop-opacity=".12"/></linearGradient></defs>`
  for (let y = 20; y < 135; y += 26) s += `<path d="M14 ${y}H401" stroke="${c.line}"/>`
  s += `<path d="${band}" fill="url(#${p}bn)" class="bd"/><path d="${hist}" pathLength="1" class="fc" fill="none" stroke="${c.b}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>`
  s += `<path d="${med}" fill="none" stroke="${c.v}" stroke-width="2.6" stroke-dasharray="5 6" class="bd"/><path d="M210 12V136" stroke="${c.a}" stroke-dasharray="3 4"/>`
  s += R(182, 6, 56, 17, 5, c.a) + T(210, 18, 'TODAY', 10, c.on, 'fm', 'text-anchor="middle"')
  s += `<circle cx="210" cy="78" r="4.5" fill="${c.a}"/><circle cx="210" cy="78" r="16" fill="none" stroke="${c.a}" class="ri"/>`
  for (let i = 0; i < 26; i++) { const h = 10 + ((i * 37) % 26); s += R(16 + i * 15, 176 - h, 9, h, 2, i > 12 ? c.v : c.b, `fill-opacity=".7" class="ba" style="animation-delay:${-(i * 0.23).toFixed(2)}s"`) }
  s += `<path d="M14 152H401" stroke="${c.g}" stroke-width="1.6" class="da"/>`
  return s + T(16, 197, 'DEMAND', 10.5, c.b, 'fm') + T(100, 197, '80% INTERVAL', 10.5, c.v, 'fm') + T(400, 197, 'REORDER POINT', 10.5, c.g, 'fm', 'text-anchor="end"')
}

// Request waits at a gate until a person confirms, then reaches the MCP servers.
export function care(c, p) {
  const servers = [28, 58, 88, 118, 148]
  let s = `<defs><linearGradient id="${p}ln"><stop stop-color="${c.a}"/><stop offset="1" stop-color="${c.g}"/></linearGradient></defs>`
  s += `<path d="M52 88H282" stroke="${c.line}" stroke-width="2"/>`
  servers.forEach((y, i) => {
    const d = `M282 88C312 88 312 ${y} 342 ${y}`
    s += `<path d="${d}" fill="none" stroke="${c.g}" stroke-opacity=".5" stroke-width="1.5" class="da"/>${R(342, y - 11, 62, 22, 6, c.panel, `stroke="${c.g}" stroke-opacity=".6"`)}${T(373, y + 4, `MCP ${i + 1}`, 10.5, c.ink, 'fm', 'text-anchor="middle"')}`
  })
  s += R(12, 68, 64, 40, 9, c.panel, `stroke="${c.b}"`) + T(44, 92, 'GUARD', 10.5, c.ink, 'fm', 'text-anchor="middle"')
  s += R(98, 68, 60, 40, 9, c.panel, `stroke="${c.v}"`) + T(128, 92, 'PLAN', 10.5, c.ink, 'fm', 'text-anchor="middle"')
  s += R(180, 58, 64, 60, 10, c.a, `fill-opacity=".12" stroke="${c.a}" stroke-width="1.6"`)
  s += `<g class="gl"><rect x="209" y="68" width="6" height="20" rx="2" fill="${c.a}"/></g><g class="gr"><rect x="209" y="88" width="6" height="20" rx="2" fill="${c.a}"/></g>`
  s += `<g transform="translate(212 34)"><circle r="14" fill="${c.panel}" stroke="${c.a}"/><circle cy="-4" r="4" fill="${c.a}"/><path d="M-7 8Q-6 1 0 1T7 8Z" fill="${c.a}"/><circle r="22" fill="none" stroke="${c.a}" class="ri"/></g>` + T(212, 134, 'CONFIRM', 10.5, c.a, 'fm', 'text-anchor="middle"')
  // Packet pauses in front of the gate. Its key times follow .gl/.gr.
  s += `<circle class="mv" r="5" cy="88" fill="${c.a}"><animate attributeName="cx" dur="6s" repeatCount="indefinite" keyTimes="0;.12;.3;.44;.62;1" values="12;86;196;196;262;262"/><animate attributeName="opacity" dur="6s" repeatCount="indefinite" keyTimes="0;.6;.64;1" values="1;1;0;0"/></circle>`
  servers.forEach((y, i) => { s += `<circle class="mv" r="3.5" fill="${c.g}" opacity="0"><animateMotion dur="6s" begin="0s" repeatCount="indefinite" calcMode="linear" keyPoints="0;0;1;1" keyTimes="0;${0.64 + i * 0.02};${0.82 + i * 0.02};1" path="M282 88C312 88 312 ${y} 342 ${y}"/><animate attributeName="opacity" dur="6s" repeatCount="indefinite" keyTimes="0;.63;.65;.93;.95;1" values="0;0;1;1;0;0"/></circle>` })
  s += R(262, 70, 40, 36, 9, c.panel, `stroke="${c.g}"`) + T(282, 92, 'ACT', 10.5, c.ink, 'fm', 'text-anchor="middle"')
  const ecg = 'M12 190H92l8-6 8 6h16l6-26 10 40 8-14h42l8-6 8 6h16l6-26 10 40 8-14h42l8-6 8 6h16l6-26 10 40 8-14h44'
  return s + `<path d="${ecg}" fill="none" stroke="${c.g}" stroke-opacity=".22" stroke-width="2"/><path d="${ecg}" pathLength="1" fill="none" stroke="url(#${p}ln)" stroke-width="2.6" stroke-linecap="round" class="ec"/>`
}

// Agent loop, 380 x 380. Retrieve, reason, act, verify around one core.
export function loop(c, p) {
  const m = 190, r = 118
  let s = `<defs><radialGradient id="${p}core"><stop stop-color="${c.g}" stop-opacity=".95"/><stop offset=".55" stop-color="${c.b}" stop-opacity=".55"/><stop offset="1" stop-color="${c.v}" stop-opacity="0"/></radialGradient></defs>`
  s += `<circle cx="${m}" cy="${m}" r="172" fill="none" stroke="${c.line}" stroke-dasharray="1 9" stroke-width="3" stroke-linecap="round" class="sp"/>`
  s += `<circle cx="${m}" cy="${m}" r="${r}" fill="none" stroke="${c.line}" stroke-width="2"/><circle cx="${m}" cy="${m}" r="${r}" fill="none" stroke="${c.g}" stroke-opacity=".6" stroke-width="1.6" class="da"/>`
  s += `<ellipse cx="${m}" cy="${m}" rx="78" ry="30" fill="none" stroke="${c.b}" stroke-opacity=".6" transform="rotate(-28 ${m} ${m})"/><ellipse cx="${m}" cy="${m}" rx="78" ry="30" fill="none" stroke="${c.v}" stroke-opacity=".6" transform="rotate(32 ${m} ${m})"/>`
  s += `<circle cx="${m}" cy="${m}" r="66" fill="url(#${p}core)" class="pu" style="animation-duration:4s"/><circle cx="${m}" cy="${m}" r="19" fill="${c.bg}" stroke="${c.g}" stroke-width="2"/><circle cx="${m}" cy="${m}" r="7" fill="${c.g}" class="pu"/>`
  ;[[-28, 'b', 3.4], [32, 'v', 4.2]].forEach(([a, t, d]) => { s += `<g transform="rotate(${a} ${m} ${m})">${move(`M${m - 78} ${m}a78 30 0 1 1 156 0a78 30 0 1 1 -156 0`, d, 0, `<circle r="4.5" fill="${c[t]}"/>`)}</g>` })
  const ring = `M${m} ${m - r}a${r} ${r} 0 1 1 -.01 0`
  ;['g', 'b', 'v', 'a'].forEach((t, i) => { s += move(ring, 10, -i * 2.5, `<circle r="9" fill="${c[t]}" fill-opacity=".25"/><circle r="4" fill="${c[t]}"/>`) })
  ;[['RETRIEVE', 'g', 0, -r], ['REASON', 'b', r, 0], ['ACT', 'v', 0, r], ['VERIFY', 'a', -r, 0]].forEach(([l, t, dx, dy], i) => {
    const w = l.length * 7.4 + 34, x = m + dx - w / 2, y = m + dy - 17
    s += `${R(x, y, w, 34, 17, c.panel, `stroke="${c[t]}" stroke-width="1.5"`)}<circle cx="${x + 15}" cy="${y + 17}" r="4" fill="${c[t]}" class="pu" style="animation-delay:${i * 0.45}s"/>${T(x + 25, y + 21, l, 12, c.ink, 'fm')}`
  })
  return s
}

// Emails wait in a queue, one gate spaces them, and workers send them.
export function mail(c) {
  const lanes = [['b', 38, 6.4], ['v', 88, 7.2], ['a', 138, 8]]
  const letter = (col) => `<rect x="-9" y="-6" width="18" height="12" rx="2" fill="${c.panel}" stroke="${col}" stroke-width="1.6"/><path d="M-8-5L0 1.5L8-5" fill="none" stroke="${col}" stroke-width="1.6"/>`
  let s = ''
  lanes.forEach(([tone, y, dur], i) => {
    const col = c[tone]
    s += `<path d="M92 ${y}H320" stroke="${c.line}" stroke-width="2"/><path d="M226 ${y}H320" stroke="${col}" stroke-opacity=".7" stroke-width="1.5" class="da"/>`
    s += R(12, y - 16, 80, 32, 8, c.panel, `stroke="${col}"`) + T(52, y + 4, `SENDER ${i + 1}`, 10.5, c.ink, 'fm', 'text-anchor="middle"')
    s += R(320, y - 16, 84, 32, 8, c.panel, `stroke="${c.g}" stroke-opacity=".6"`) + `<circle cx="332" cy="${y}" r="3" fill="${c.g}" class="pu" style="animation-delay:${i * 0.5}s"/>` + T(341, y + 4, `WORKER ${i + 1}`, 10.5, c.ink, 'fm')
    s += [120, 262].map((x) => `<g class="still" transform="translate(${x} ${y})">${letter(col)}</g>`).join('')
    for (let k = 0; k < 3; k++) s += move(`M104 ${y}H308`, dur, -(k * dur) / 3 - i * 0.7, letter(col))
  })
  s += R(166, 14, 60, 148, 10, c.panel, `stroke="${c.g}" stroke-width="1.6"`) + `<circle cx="196" cy="62" r="17" fill="none" stroke="${c.g}" stroke-width="2"/><path d="M196 51V62L204 67" fill="none" stroke="${c.g}" stroke-width="2" stroke-linecap="round"/><circle cx="196" cy="62" r="24" fill="none" stroke="${c.g}" class="ri"/>`
  s += ['SPACING', '+ HOURLY', 'CAPS'].map((l, i) => T(196, 106 + i * 15, l, 10.5, c.ink, 'fm', 'text-anchor="middle"')).join('')
  return s + strip(c, 180, ['EXPRESS', 'BULLMQ', 'REDIS', 'POSTGRESQL'], ['g', 'b', 'v', 'a'])
}

export const scenes = { airport, fleet, forecast, care, mail }
