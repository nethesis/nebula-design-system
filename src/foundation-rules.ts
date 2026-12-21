//  Copyright (C) 2026 Nethesis S.r.l.
//  SPDX-License-Identifier: GPL-3.0-or-later

// The rules of the foundations pages, written once: the views show them
// (RuleText.vue), and the files published for coding agents put them in their
// notes (scripts/vite-plugin-sources.ts). Both read the same text, so the site
// and the agents never get different rules.
//
// The rules of each page are grouped by the id of the heading they sit under.
// A rule is plain text, with code in backticks and links to other sites as
// [text](https://…): it must read well both on the site and in a JSON note, so it names no column, table or field. What only
// one of the two needs, such as what a column of the site shows or what a
// field of a JSON file holds, stays in the view or in the note.

import { LINE_LENGTH } from './foundations.ts'
import type { PageId } from './page-texts.ts'

export const RULES = {
  colors: {
    tokens: [
      'Use the semantic tokens, not the primitive colors: each token says what a color is for, and has a value for the light theme and one for the dark theme.',
      'In code, the primary palette is the palette of the product, so the Product Primary and product link tokens use `primary-*` classes.',
      'Text in the primary color looks like a link: use it only for text that does something when clicked.'
    ]
  },
  typography: {
    typeface: [
      'Poppins, a geometric sans-serif typeface designed by Indian Type Foundry. Use only two of its weights: Regular for body text, Medium for headings, labels and buttons.',
      'Load both weights. The default import of `@fontsource/poppins` includes only Regular, and the browser then fakes Medium by thickening Regular.'
    ],
    'line-length': [
      `Keep paragraphs of running text, such as the description of a page, at most ${LINE_LENGTH.px} px wide with \`${LINE_LENGTH.className}\`: longer lines are hard to read. Tables, forms and other content can be wider.`
    ]
  },
  iconography: {
    'icon-library': [
      'Icons come from the free set of [Font Awesome](https://fontawesome.com/search?ic=free&s=solid), in the Solid style. When Font Awesome has no suitable icon, use a Nethesis custom icon: they follow the same design principles, so they fit with the rest.',
      'In code, the free icons come from `@fortawesome/free-solid-svg-icons` and the custom icons from the Nethesis packages, installed from GitHub. Show them with the `FontAwesomeIcon` component of `@fortawesome/vue-fontawesome`.'
    ],
    // the Solid style, then the Light style
    style: [
      'Solid is the standard style, used by every component.',
      'Use the Light style only for custom icons, and only where the meaning says so: the inactive sections of the main sidebar, whose active section shows the Solid version of the same icon, and the outline star of an object that is not a favorite.'
    ],
    'icon-meanings': [
      'Use the same icon for the same meaning in every product.',
      'When a meaning is missing, you can use a new icon: a Font Awesome Solid icon that no other meaning uses, or a Nethesis custom icon that has no meaning yet. Point it out in the pull request, so that the UX team can review the choice and add the meaning.',
      'Inside a badge, do not use the `circle-*` icons: use the same icon without the circle, such as `check` instead of `circle-check`.'
    ],
    'custom-icons': [
      'Flags and application icons are only in the [Iconography page of the Nebula Figma file](https://www.figma.com/design/ZRZzzlqb9GfB9Xdz6iGufh/Nebula-Design-System?node-id=25-8058).'
    ]
  },
  'spacing-and-border': {
    spacing: [
      'One spacing scale sets padding, margin, gap, width and height. It is the Tailwind CSS scale: each step is 4 px (0.25 rem), and the step is the number in classes such as `p-4`, `m-2`, `gap-6` or `w-10`.'
    ],
    'border-radius': ['Rounded corners use the Tailwind CSS radius classes.'],
    'border-width': [
      'Border widths use the Tailwind CSS border classes. The border color comes from the border color tokens.'
    ],
    'focus-ring': [
      'The focus ring shows which element has the keyboard focus, and its color depends on the product. Focus ring 1 is a 2 px ring around the element. Focus ring 2 leaves a 2 px gap between the element and the ring. Focus ring 2 primary uses shade 700 instead of 500: Figma does not say where to use it.',
      'In code, the primary palette is the palette of the product, so the same classes work in every product: `ring-2 ring-primary-500` for focus ring 1 and `ring-2 ring-primary-500 ring-offset-2` for focus ring 2, after the `focus-visible:` prefix, or `focus:`. In the dark theme the ring takes shade 300 (`dark:focus-visible:ring-primary-300`), the dark value of the `Product Primary/<product>/Focus` token, and the gap of focus ring 2 takes the color of the background, such as `dark:focus-visible:ring-offset-primary-950`.'
    ],
    'focus-ring-status': [
      'Focus ring 2 also comes in the status colors. Its gap takes a light shade of the same color, for elements on a colored background such as a notification.'
    ]
  },
  'elevation-and-shadow': {
    elevation: [
      'Elevation and shadow give depth to the interface, and build a visual hierarchy that guides the attention of users. Each level, from L0 to L4, has a surface color from the gray palette, and a use that says where it goes.'
    ],
    shadow: [
      'Shadows apply to components such as cards, buttons, modals and tooltips, and give subtle cues about interactivity and layering. Each Figma shadow token matches a Tailwind CSS shadow class. In the dark theme the shadows are gray instead of black, and the drawer shadow is darker.'
    ]
  }
} as const satisfies Partial<Record<PageId, Record<string, readonly string[]>>>

// the rules under one heading, as one text for a JSON note
export const rulesText = (rules: readonly string[]) => rules.join(' ')

// A link of a rule: [text](https://…)
export const RULE_LINK = /\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g

// the rules under one heading as plain text, for the search
export const rulesPlainText = (rules: readonly string[]) =>
  rulesText(rules).replace(RULE_LINK, '$1').replaceAll('`', '')
