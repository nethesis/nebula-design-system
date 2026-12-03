// Copyright (C) 2026 Nethesis S.r.l.
// SPDX-License-Identifier: GPL-3.0-or-later

// Validates the output of scripts/figma/export-colors.js and writes
// data/colors.json, one color per line so that diffs stay readable.
//
//   node scripts/import-colors.mjs <export.json>

import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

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

const semantic = raw.semantic.map(([figmaName, lightRef, lightHex, figmaDarkRef, figmaDarkHex, description]) => {
  const name = rename(figmaName)
  const [darkRef, darkHex] = darkFocusShade(name, figmaDarkRef, figmaDarkHex)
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
