// Copyright (C) 2026 Nethesis S.r.l.
// SPDX-License-Identifier: GPL-3.0-or-later

// The headings of a markdown page, read as the site renders them: the id
// comes from the visible text, so a heading with a link or an entity gets the
// same anchor here as on the page. Used by scripts/vite-plugin-markdown.mjs,
// scripts/build-data.mjs and the tests.

import { Marked } from 'marked'
import { slug } from './slug.mjs'

export const plainText = (tokens = []) =>
  tokens.map((token) => (token.tokens ? plainText(token.tokens) : token.text)).join('')

// the headings from h2 down, with their id and their visible text
export function headings(markdown) {
  const marked = new Marked()
  const found = []
  marked.walkTokens(marked.lexer(markdown), (token) => {
    if (token.type === 'heading' && token.depth >= 2) {
      const title = plainText(token.tokens)
      found.push({ id: slug(title), title })
    }
  })
  return found
}
