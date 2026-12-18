// Copyright (C) 2026 Nethesis S.r.l.
// SPDX-License-Identifier: GPL-3.0-or-later

// Vite plugin that publishes the content of the site as plain files, for
// coding agents and other tools that cannot run the site: the pages are
// built in the browser, so fetching them returns no content.
//
//   llms.txt               index of the files below, and of components.json
//                          published by the Storybook of vue-components
//   writing-guidelines.md  the writing guidelines, as markdown
//   introduction.md        the introduction, as markdown
//   accessibility.md       the accessibility rules, as markdown
//   loading-and-errors.md  the loading, error and empty states, as markdown
//   layout.md              where the parts of a page go, as markdown
//   glossary.json          the glossary
//   icons.json             which icon to use for each meaning
//   colors.json            the color tokens, with their Tailwind classes
//   foundations.json       typography, iconography, spacing, border,
//                          focus ring, elevation and shadow
//
// The data comes from the same modules as the pages, so the files never
// disagree with the site. They are written next to index.html by the build
// and served by the dev server. Every file has a source, the page of the site
// it comes from, and every entry that has an anchor in the site has a link,
// to cite in reviews.

import { readFileSync } from 'node:fs'
import type { Plugin } from 'vite'
import { fas } from '@nethesis/nethesis-solid-svg-icons'
import { fal } from '@nethesis/nethesis-light-svg-icons'
import { fab } from '@nethesis/nethesis-brands-svg-icons'
import { EXPORTED_AT, GROUPS, SEMANTIC, groupAnchor, tokenCode } from '../src/colors.ts'
import {
  BORDER_WIDTHS,
  ELEVATION,
  FOCUS_RINGS,
  FONT_WEIGHTS,
  ICON_PACKAGES,
  ICON_SIZES,
  LINE_LENGTH,
  RADII,
  SHADOWS,
  SPACING,
  STATUS_FOCUS_RINGS,
  TEXT_SIZES,
  TEXT_STYLE_GROUPS,
  TYPEFACE,
  focusRing1,
  focusRing2
} from '../src/foundations.ts'
import { tokenAnchor } from '../src/text.ts'
import { PAGE_TEXTS, SITE, type PageId } from '../src/page-texts.ts'
import {
  ICON_CATEGORIES,
  ICON_PACK_LABELS,
  PRODUCT_LABELS,
  type GlossaryEntry,
  type IconEntry
} from '../src/types.ts'

export { SITE }
const page = (id: string, anchor = '') => `${SITE}?page=${id}${anchor ? `#${anchor}` : ''}`
const file = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')
const glossaryTerms = (): GlossaryEntry[] => JSON.parse(file('src/generated/glossary.json'))

// JSON indented for the given number of levels, then on one line: each token,
// term or value takes one line, readable without wasting space
function format(value: unknown, levels: number, indent: string): string {
  if (levels === 0 || value === null || typeof value !== 'object') return JSON.stringify(value)
  const inner = `${indent}  `
  const items = Array.isArray(value)
    ? value.map((item) => format(item, levels - 1, inner))
    : Object.entries(value).map(
        ([key, item]) => `${JSON.stringify(key)}: ${format(item, levels - 1, inner)}`
      )
  const [open, close] = Array.isArray(value) ? ['[', ']'] : ['{', '}']
  return items.length
    ? `${open}\n${items.map((item) => inner + item).join(',\n')}\n${indent}${close}`
    : open + close
}
const json = (value: unknown, levels: number) => `${format(value, levels, '')}\n`

// The file published for each page of the site. The links of the markdown
// files to other pages (?page=glossary) point to these files, which an agent
// can read, keeping the anchor as a hint to the section.
export const PAGE_FILES: Record<PageId, string> = {
  introduction: 'introduction.md',
  'writing-guidelines': 'writing-guidelines.md',
  glossary: 'glossary.json',
  colors: 'colors.json',
  typography: 'foundations.json',
  iconography: 'icons.json',
  'spacing-and-border': 'foundations.json',
  'elevation-and-shadow': 'foundations.json',
  accessibility: 'accessibility.md',
  'loading-and-errors': 'loading-and-errors.md',
  layout: 'layout.md'
}

// the examples of the site are not in the published markdown
const markdown = (path: string) =>
  file(path)
    .replace(/```example\n[a-z0-9-]+\n```\n\n?/g, '')
    .replace(/\]\(\?page=([a-z-]+)(#[a-z0-9-]+)?\)/g, (_, id: PageId, anchor = '') => {
      if (!PAGE_FILES[id]) throw new Error(`${path}: no published file for ?page=${id}`)
      return `](${PAGE_FILES[id]}${anchor})`
    })

// a CSS rem value, such as 0.125rem
const rem = (px: number) => `${px / 16}rem`

function colors() {
  return {
    source: page('colors'),
    exportedAt: EXPORTED_AT,
    note: 'Use these semantic tokens, not the colors of the palettes. light and dark are the values of a token in the two themes; tailwind is the Tailwind color to use in code. In code, the primary palette is the palette of the product, so the Product Primary and product link tokens use primary-* colors. Text in the primary color looks like a link: use it only for text that does something when clicked. classes are the Tailwind classes for both themes; they are null when the utility depends on the component (text, background, border…) or when a value has no Tailwind color: then build them from the two tailwind colors, as in text-primary-700 dark:text-primary-500. link is the token in the Colors page, to cite in reviews.',
    groups: GROUPS.map((group) => ({
      ...group,
      link: page('colors', groupAnchor(group.name)),
      tokens: SEMANTIC.filter((token) => token.name.startsWith(`${group.name}/`)).map((token) => {
        const code = tokenCode(token)
        return {
          name: token.name,
          description: token.description,
          light: { ...token.light, tailwind: code.light },
          dark: { ...token.dark, tailwind: code.dark },
          classes: code.classes,
          link: page('colors', tokenAnchor(token.name))
        }
      })
    }))
  }
}

function foundations() {
  return {
    source: SITE,
    note: 'Each section has its source, the page of the site it comes from. px values are CSS pixels; rem values assume a 16 px root font size.',
    typography: {
      source: page('typography'),
      typeface: TYPEFACE,
      weights: FONT_WEIGHTS,
      sizes: TEXT_SIZES,
      lineLength: {
        ...LINE_LENGTH,
        note: 'The widest a paragraph of running text should be, such as the description of a page: longer lines are hard to read. Tables, forms and other content can be wider.'
      },
      textStyles: TEXT_STYLE_GROUPS
    },
    iconography: {
      source: page('iconography'),
      note: 'packages are the icon packages, with the version to install; sizes are the icon sizes. Which icon to use for each meaning, from which package, and how to import it: icons.json. Icons and screen readers: accessibility.md.',
      packages: ICON_PACKAGES,
      sizes: ICON_SIZES
    },
    spacingAndBorder: {
      source: page('spacing-and-border'),
      spacing: SPACING.map((space) => ({ ...space, rem: rem(space.px) })),
      radii: RADII.map((radius) => ({ ...radius, rem: radius.px === 9999 ? null : rem(radius.px) })),
      borderWidths: BORDER_WIDTHS,
      focusRing: {
        note: 'The focus ring shows which element has the keyboard focus. Focus ring 1 is a 2 px ring around the element; focus ring 2 leaves a 2 px gap between the element and the ring. Focus ring 2 primary uses shade 700 instead of 500: Figma does not say where to use it. The classes use the primary palette, so they are the same in every product: focus-visible:ring-2 focus-visible:ring-primary-500 for focus ring 1, plus focus-visible:ring-offset-2 for focus ring 2; the focus: prefix works too, in place of focus-visible:. In the dark theme the ring takes shade 300 (dark:focus-visible:ring-primary-300), the dark value of the Product Primary/<product>/Focus token, and the gap the color of the background (dark:focus-visible:ring-offset-primary-950). On a status color, focus ring 2 uses the classes of that status. styles are the box-shadow values of the Figma effect styles.',
        styles: {
          'Focus ring/1': focusRing1('<ring color>'),
          'Focus ring/2': focusRing2('<ring color>', '<gap color, white by default>')
        },
        products: FOCUS_RINGS,
        status: STATUS_FOCUS_RINGS
      }
    },
    elevationAndShadow: {
      source: page('elevation-and-shadow'),
      note: 'Each elevation level, from L0 to L4, is a surface color of the gray palette, and its use says where it goes. Shadows apply to components such as cards, buttons, modals and tooltips; in the dark theme they are gray instead of black.',
      elevation: ELEVATION,
      shadows: SHADOWS
    }
  }
}

function glossary() {
  return {
    source: page('glossary'),
    note: 'Approved terms of Nethesis user interfaces, with their Italian translation (it) and the terms to avoid. untranslatable: keep the English term in Italian too. products lists the products a term applies to, all for every product. see lists the files with more on the term, with the heading of the section as anchor of link. icons lists the entries of icons.json for the term: the anchor icon-<id> is the entry with that id. link is the term in the Glossary page, to cite in reviews.',
    products: PRODUCT_LABELS,
    terms: glossaryTerms().map((term) => ({
      ...term,
      ...(term.see
        ? {
            see: term.see.map(({ page, anchor, title, section }) => ({
              title: section ? `${title}: ${section}` : title,
              link: `${PAGE_FILES[page]}${anchor ? `#${anchor}` : ''}`
            }))
          }
        : {}),
      ...(term.icons
        ? {
            icons: term.icons.map(({ id, meaning, icon }) => ({
              meaning,
              icon,
              link: `${PAGE_FILES.iconography}#icon-${id}`
            }))
          }
        : {}),
      link: page('glossary', `term-${term.id}`)
    }))
  }
}

function icons() {
  const entries: IconEntry[] = JSON.parse(file('src/generated/icons.json'))
  const terms = new Map(glossaryTerms().map((term) => [term.id, term]))
  // the custom icons with a meaning, Light ones included
  const named = new Set(
    entries.flatMap((entry) => [
      `${entry.pack}:${entry.icon}`,
      ...(entry.light ? [`ns-light:${entry.icon}`] : [])
    ])
  )
  const withoutMeaning = (pack: string, icons: object) =>
    Object.values(icons)
      .map((icon) => icon.iconName as string)
      .filter((name) => !named.has(`${pack}:${name}`))
      .sort()
  return {
    source: page('iconography', 'icon-meanings'),
    note: 'Use the same icon for the same meaning in every product; NethServer 8 modules, which follow the Carbon Design System, are excluded. icon is the kebab-case name: import it as fa + PascalCase (circle-plus: faCirclePlus) from the package of its pack, and pass the imported object to FontAwesomeIcon, from @fortawesome/vue-fontawesome; do not register icons with library.add() to use them by name. The packages and the sizes of icons are in foundations.json. light: true means that the entry also uses the ns-light icon of the same name, as its use says: sidebar entries, for example, use it for the inactive section and the solid one for the active section. Use the ns-light icons only for those entries. avoid lists the Font Awesome Solid icons not to use for that meaning. products lists the products that use the entry; without it, the entry applies to every product. glossary lists the terms of the glossary for the actions and objects of the entry. link is the entry in the Iconography page, to cite in reviews. When a meaning is missing, you can use a new icon: a Font Awesome Solid icon that no other meaning uses, or a custom icon of customIconsWithoutMeaning, which have no meaning yet. Point it out in the pull request, so that the UX team can review the choice and add the meaning to the dictionary. Inside a badge, do not use the circle-* icons: use the same icon without the circle, such as check instead of circle-check.',
    packs: Object.fromEntries(
      ICON_PACKAGES.map(({ pack, name }) => [pack, { label: ICON_PACK_LABELS[pack], package: name }])
    ),
    categories: ICON_CATEGORIES,
    products: PRODUCT_LABELS,
    icons: entries.map((entry) => ({
      ...entry,
      ...(entry.glossary
        ? {
            glossary: entry.glossary.map((id) => ({
              id,
              en: terms.get(id)!.en,
              link: page('glossary', `term-${id}`)
            }))
          }
        : {}),
      link: page('iconography', `icon-${entry.id}`)
    })),
    customIconsWithoutMeaning: {
      'ns-solid': withoutMeaning('ns-solid', fas),
      'ns-light': withoutMeaning('ns-light', fal),
      'ns-brands': withoutMeaning('ns-brands', fab)
    }
  }
}

// llms.txt lists the published files with the descriptions of their pages
// (src/page-texts.ts). A file that holds several pages takes the descriptions
// of all of them. description replaces them when the file does not hold all
// that its page describes; extra adds what the file holds from other pages.
type LlmsFile = { name: string; pages: PageId[]; description?: string; extra?: string }
const LLMS_SECTIONS: { title: string; files: LlmsFile[] }[] = [
  {
    title: 'Rules',
    files: [
      { name: 'Writing guidelines', pages: ['writing-guidelines'] },
      { name: 'Glossary', pages: ['glossary'] },
      {
        name: 'Icons',
        pages: ['iconography'],
        description:
          'Which icon to use for each meaning, the Nethesis custom icons, and how to import them.'
      },
      { name: 'Accessibility', pages: ['accessibility'] },
      { name: 'Loading and errors', pages: ['loading-and-errors'] },
      { name: 'Layout', pages: ['layout'] }
    ]
  },
  {
    title: 'Foundations',
    files: [
      { name: 'Colors', pages: ['colors'] },
      {
        name: 'Foundations',
        pages: ['typography', 'spacing-and-border', 'elevation-and-shadow'],
        extra: 'The icon packages and the sizes of icons.'
      }
    ]
  },
  { title: 'Optional', files: [{ name: 'Introduction', pages: ['introduction'] }] }
]

const COMPONENTS = `## Components

- [Components and patterns](https://nethesis.github.io/vue-components/components.json): the components of @nethesis/vue-components and its patterns, with what each one is for, the replacement of deprecated components, and links to their code and Storybook pages
`

function llms() {
  const section = ({ title, files }: (typeof LLMS_SECTIONS)[number]) =>
    `## ${title}\n\n${files
      .map(({ name, pages, description: own, extra }) => {
        const description = [own ?? pages.map((id) => PAGE_TEXTS[id].description).join(' '), extra]
          .filter(Boolean)
          .join(' ')
        return `- [${name}](${PAGE_FILES[pages[0]]}): ${description}`
      })
      .join('\n')}\n`
  const [rules, ...others] = LLMS_SECTIONS.map(section)
  return `# Nebula Design System

> Rules shared by the user interfaces of Nethesis products: writing guidelines, glossary and
> visual foundations. The components are in @nethesis/vue-components
> (Storybook: https://nethesis.github.io/vue-components/), the designs in the Nebula Figma file.
> NethServer 8 uses the Carbon Design System instead: only the writing guidelines and the
> glossary apply to it.

The pages of the site (${SITE}) are built in the browser. Read these files instead.

${[rules, COMPONENTS, ...others].join('\n')}`
}

// the published files, each built only when it is requested
export const SOURCES: Record<string, () => string> = {
  'llms.txt': llms,
  'writing-guidelines.md': () => markdown('content/writing-guidelines.md'),
  'introduction.md': () => markdown('content/introduction.md'),
  'accessibility.md': () => markdown('content/accessibility.md'),
  'loading-and-errors.md': () => markdown('content/loading-and-errors.md'),
  'layout.md': () => markdown('content/layout.md'),
  'glossary.json': () => json(glossary(), 2),
  'icons.json': () => json(icons(), 2),
  'colors.json': () => json(colors(), 4),
  'foundations.json': () => json(foundations(), 3)
}

const CONTENT_TYPES: Record<string, string> = {
  txt: 'text/plain; charset=utf-8',
  md: 'text/markdown; charset=utf-8',
  json: 'application/json; charset=utf-8'
}

export default function publishSources(): Plugin {
  return {
    name: 'nethesis:sources',
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const name = request.url?.split('?')[0].slice(1) ?? ''
        if (!Object.hasOwn(SOURCES, name)) return next()
        response.setHeader('Content-Type', CONTENT_TYPES[name.split('.').pop()!])
        response.end(SOURCES[name]())
      })
    },
    generateBundle() {
      for (const [fileName, build] of Object.entries(SOURCES)) {
        this.emitFile({ type: 'asset', fileName, source: build() })
      }
    }
  }
}
