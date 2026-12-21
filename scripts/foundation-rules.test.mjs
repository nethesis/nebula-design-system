// Copyright (C) 2026 Nethesis S.r.l.
// SPDX-License-Identifier: GPL-3.0-or-later

// Checks the rules of the foundations pages (src/foundation-rules.ts): they are
// plain text that reads well both on the site and in a JSON note, each group
// sits under a heading of its view, and each view shows all its rules. That
// the published notes hold them is checked in sources.test.mjs.
//
// Run with: npm test

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const { RULES, RULE_LINK } = await import('../src/foundation-rules.ts')

const VIEWS = {
  colors: 'ColorsView',
  typography: 'TypographyView',
  iconography: 'IconographyView',
  'spacing-and-border': 'SpacingView',
  'elevation-and-shadow': 'ElevationView'
}
const view = (page) =>
  readFileSync(new URL(`../src/components/${VIEWS[page]}.vue`, import.meta.url), 'utf8')

test('every page with rules has a view', () => {
  for (const page of Object.keys(RULES)) assert.ok(Object.hasOwn(VIEWS, page), page)
})

for (const [page, sections] of Object.entries(RULES)) {
  for (const [section, rules] of Object.entries(sections)) {
    test(`the rules of ${page} ${section} are plain text`, () => {
      assert.ok(rules.length > 0)
      for (const rule of rules) {
        assert.match(rule, /^[A-Z].*\.$/s, `a sentence: ${rule}`)
        assert.equal(rule.split('`').length % 2, 1, `unclosed backtick: ${rule}`)
        // RuleText shows only text, code and links to other sites
        assert.doesNotMatch(rule, /\*\*|\{\{|\n/, `markup: ${rule}`)
        const links = [...rule.matchAll(/\]\(/g)].length
        assert.equal([...rule.matchAll(RULE_LINK)].length, links, `a link not to https: ${rule}`)
        // the same text in a JSON note names no column or table of the site
        assert.doesNotMatch(rule, /\bcolumns?\b|\bthe table\b/i, `names the site: ${rule}`)
      }
    })
  }

  test(`${VIEWS[page]} shows every rule of ${page} under its heading`, () => {
    const source = view(page)
    const ids = [...source.matchAll(/<h[23]\s+id="([^"]+)"/g)].map(([, id]) => id)
    assert.ok(source.includes(`RULES['${page}']`) || source.includes(`RULES.${page}`), 'imports')
    for (const section of Object.keys(sections)) {
      assert.ok(ids.includes(section), `no heading with id ${section}`)
      const used = [`rules.${section}`, `rules['${section}']`]
      assert.ok(
        used.some((expression) => source.includes(expression)),
        `${section} is not shown`
      )
    }
  })
}

test('the Iconography view has a card for each style rule', () => {
  // IconographyView.vue pairs the Solid and Light cards with the rules by position
  assert.equal(RULES.iconography.style.length, 2)
})
