// Copyright (C) 2026 Nethesis S.r.l.
// SPDX-License-Identifier: GPL-3.0-or-later

// Validates the output of scripts/figma/export-colors.js and writes
// data/colors.json, one color per line so that diffs stay readable.
//
//   node scripts/import-colors.mjs <export.json>

import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { ELEVATION } from '../src/foundations.ts'

const OUTPUT = fileURLToPath(new URL('../data/colors.json', import.meta.url))
const HEX = /^#[0-9a-f]{6}([0-9a-f]{2})?$/

const file = process.argv[2]
if (!file) {
  console.error('usage: node scripts/import-colors.mjs <export.json>')
  process.exit(1)
}

const raw = JSON.parse(readFileSync(file, 'utf8'))
const errors = []

const primitives = raw.primitives.map(([name, hex]) => {
  if (!HEX.test(hex)) errors.push(`primitive ${name}: invalid color ${hex}`)
  return { name, hex }
})
const primitiveNames = new Set(primitives.map((p) => p.name))

// "Primitive:Gray/400" becomes "Gray/400"; other collections are kept as they are
const reference = (token, ref) => {
  if (ref === null) return null
  const [collection, name] = ref.split(/:(.*)/s)
  if (collection === 'Primitive' && !primitiveNames.has(name)) {
    errors.push(`${token}: unknown primitive ${name}`)
  }
  return collection === 'Primitive' ? name : ref
}

// Groups renamed here until the Figma file is fixed (see figma-fixes.md).
const RENAMED_GROUPS = [
  ['Product Primary/Website and My Nethesis/', 'Product Primary/My Nethesis/']
]
const rename = (name) => {
  for (const [from, to] of RENAMED_GROUPS) {
    if (name.startsWith(from)) return to + name.slice(from.length)
  }
  return name
}

// Compromise with vue-components, which use shade 300 for the focus ring in the
// dark theme: the Product Primary/<product>/Focus tokens take shade 300 instead
// of the 200 of Figma. Remove this override once the Figma variables move to 300
// (see figma-fixes.md).
const primitiveHex = new Map(primitives.map((p) => [p.name, p.hex]))
const darkFocusShade = (name, ref, hex) => {
  const shade200 = /^Primitive:([A-Za-z]+)\/200$/.exec(ref ?? '')
  if (!/^Product Primary\/[^/]+\/Focus$/.test(name) || !shade200) return [ref, hex]
  const shade300 = `${shade200[1]}/300`
  return [`Primitive:${shade300}`, primitiveHex.get(shade300) ?? hex]
}

// Values of vue-components, taken here until the Figma variables are updated (see
// figma-fixes.md): the scrollbar thumb is Gray/500 in the light theme, since
// Gray/400 has less than 3:1 contrast on white, and the track of the page
// scrollbar has the color of the top bar (Elevation/L0). The scrollbars inside
// the page have a transparent track. Each fix, [old, new], applies only while
// Figma still has the old value, so a change in Figma wins.
const VALUE_FIXES = new Map([
  ['Surface/Scrollbar', { light: ['Gray/400', 'Gray/500'] }],
  ['Surface/Scrollbar bg', { light: ['Gray/200', 'White'], dark: ['Gray/800', 'Gray/950'] }]
])
const fixValue = (name, theme, ref, hex) => {
  const [old, primitive] = VALUE_FIXES.get(name)?.[theme] ?? []
  return primitive && ref === `Primitive:${old}`
    ? [`Primitive:${primitive}`, primitiveHex.get(primitive) ?? hex]
    : [ref, hex]
}

// Descriptions fixed here until the Figma file is fixed (see figma-fixes.md):
// each rule replaces a description copied from another token, only while
// Figma still has that copy, so a fix in Figma wins. An empty text drops a
// description whose meaning is not known yet.
const SURFACE_COPY = 'Icons or content not text'
const DESCRIPTION_FIXES = [
  [/^Product Primary\/([^/]+)\/Favicon$/, /^Focus /, (product) => `The favicon of ${product}`],
  [/^Product Primary\/[^/]+\/Placeholder$/, /^Focus /, () => ''],
  [/^Product Primary\/My Nethesis\/Logo$/, /^Focus /, () => 'The My Nethesis logo'],
  [/^Product Primary\/My Nethesis\//, /NethService/, (description) => description.replace('NethService', 'My Nethesis')],
  [/^Text\/Danger$/, /rose background/, () => 'Danger and error text'],
  [/^Text\/Warning$/, /rose background/, () => 'Warning text'],
  // the elevation levels take the use of the Elevation and shadow page
  ...ELEVATION.map(({ level, use }) => [
    new RegExp(`^Elevation/${level}$`),
    level === 'L1' ? /\(es: / : /S0/,
    () => use.replace(/\.$/, '')
  ]),
  [/^Border\/Ring\/Error-focus$/, /InlineNotification/, () => 'Ring of an input with an error'],
  [/^Border\/Ring\/Toast$/, /InlineNotification/, () => 'Ring of a toast notification'],
  [/^Border\/Accent\//, /InlineNotification/, () => ''],
  [/^Surface\/Background\/Progress bar$/, SURFACE_COPY, () => 'Track of a progress bar'],
  [/^Surface\/Rounded icon\//, SURFACE_COPY, () => 'Background of a rounded icon'],
  [/^Surface\/Phone island\/Background$/, SURFACE_COPY, () => 'Background of the phone island'],
  [/^Surface\/Phone island\/Sidebar$/, SURFACE_COPY, () => 'Sidebar of the phone island'],
  [/^Surface\/Phone island\/Sidebar hover$/, SURFACE_COPY, () => 'Sidebar of the phone island on hover'],
  [/^Surface\/Toggle\/Switch$/, SURFACE_COPY, () => 'Knob of a toggle'],
  [/^Surface\/Toggle\/Background disabled$/, SURFACE_COPY, () => 'Background of a disabled toggle'],
  [/^Surface\/Skeleton$/, SURFACE_COPY, () => 'Skeleton placeholder of content that is loading'],
  [/^Surface\/Scrollbar$/, SURFACE_COPY, () => 'Thumb of a scrollbar'],
  [/^Surface\/Scrollbar bg$/, SURFACE_COPY, () =>
    'Track of the page scrollbar, next to the top bar. The scrollbars inside the page have a transparent track'],
  [/^Surface\//, SURFACE_COPY, () => ''],
  [/^Text\/Calls and status\/(.+?)( on L2)?$/, SURFACE_COPY, (status, onL2) =>
    `Text of the ${status.toLowerCase()} status${onL2 ? ' on an L2 surface' : ''}`]
]
const fixDescription = (name, description) => {
  for (const [token, copy, fix] of DESCRIPTION_FIXES) {
    const match = token.exec(name)
    const copied = typeof copy === 'string' ? description === copy : copy.test(description)
    if (!match || !copied) continue
    return match.length > 1 ? fix(...match.slice(1)) : fix(description)
  }
  return description
}

const semantic = raw.semantic.map(([figmaName, figmaLightRef, figmaLightHex, figmaDarkRef, figmaDarkHex, figmaDescription]) => {
  const name = rename(figmaName)
  const description = fixDescription(name, figmaDescription)
  const [lightRef, lightHex] = fixValue(name, 'light', figmaLightRef, figmaLightHex)
  const [darkRef, darkHex] = fixValue(name, 'dark', ...darkFocusShade(name, figmaDarkRef, figmaDarkHex))
  for (const hex of [lightHex, darkHex]) {
    if (!HEX.test(hex)) errors.push(`${name}: invalid color ${hex}`)
  }
  return {
    name,
    light: { ref: reference(name, lightRef), hex: lightHex },
    dark: { ref: reference(name, darkRef), hex: darkHex },
    description
  }
})

if (errors.length) {
  console.error(errors.join('\n'))
  process.exit(1)
}

const line = (value) => `  ${JSON.stringify(value)}`
const json = `{
"source": "Nebula Figma file ZRZzzlqb9GfB9Xdz6iGufh, variable collections Primitive and Semantic colors",
"exportedAt": "${new Date().toISOString().slice(0, 10)}",
"primitives": [
${primitives.map(line).join(',\n')}
],
"semantic": [
${semantic.map(line).join(',\n')}
]
}
`
JSON.parse(json)
writeFileSync(OUTPUT, json)
console.log(`data/colors.json: ${primitives.length} primitives, ${semantic.length} semantic tokens`)
