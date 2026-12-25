// Draws the animated SVG art for the GitHub profile README.
// Usage: npm run art -- [output directory]
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { alts, VERSION } from './readme/alts.js'
import { NARROW, resetIds, svg, themes, WIDE } from './readme/kit.js'
import { agents, divider, footer, hero, tools } from './readme/page.js'
import { projectArt } from './readme/projects.js'

const out = path.resolve(process.argv[2] ?? '../github-profile/assets')
await mkdir(out, { recursive: true })

const save = async (file, label, [w, h, body, extraCss]) =>
  writeFile(path.join(out, `${file}.svg`), await svg({ w, h: Math.ceil(h), label, body, extraCss }))

for (const [name, draw] of Object.entries({ hero, ...projectArt, agents, tools, footer })) {
  for (const [theme, colors] of Object.entries(themes)) {
    for (const narrow of [false, true]) {
      resetIds()
      await save(`${name}${narrow ? '-narrow' : ''}-${VERSION}-${theme}`, alts[name], draw({ ...colors, w: narrow ? NARROW : WIDE }, narrow))
    }
  }
}
await save(`divider-${VERSION}`, '', divider())
console.log(`Wrote art ${VERSION} to ${out}`)
