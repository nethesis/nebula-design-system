//  Copyright (C) 2026 Nethesis S.r.l.
//  SPDX-License-Identifier: GPL-3.0-or-later

// The title and the description of each page of the site. They are kept apart
// from pages.ts, which imports the Vue components, so that the build of the
// published files (scripts/vite-plugin-sources.ts) can read them too: the
// description is both the subtitle of the page and its line in llms.txt.

// The address of the published site, for the links to its pages.
export const SITE = 'https://nethesis.github.io/nebula-design-system/'

export const PAGE_TEXTS = {
  introduction: {
    title: 'Nebula Design System',
    description:
      'Rules, components and designs for the user interfaces of Nethesis products, and how they apply to NethServer 8.'
  },
  'writing-guidelines': {
    title: 'Writing guidelines',
    description:
      'How to write the text of user interfaces: voice and tone, capitalization and punctuation, the text of buttons, forms, table filters, empty states, modals and notifications, numbers and dates, and text ready for translation.'
  },
  glossary: {
    title: 'Glossary',
    description: 'Approved terms, with their Italian translations and the terms to avoid.'
  },
  colors: {
    title: 'Colors',
    description:
      'The color tokens of Nethesis user interfaces, for the light and the dark theme, with their Tailwind CSS classes, and the palettes they come from.'
  },
  typography: {
    title: 'Typography',
    description: 'The typeface, the sizes and the text styles of Nethesis user interfaces.'
  },
  iconography: {
    title: 'Iconography',
    description:
      'The icon library, the styles and sizes of icons, which icon to use for each meaning, and the Nethesis custom icons.'
  },
  'spacing-and-border': {
    title: 'Spacing and border',
    description: 'The spacing scale, the border radius and width, and the focus ring.'
  },
  'elevation-and-shadow': {
    title: 'Elevation and shadow',
    description: 'Surface levels and shadows that give depth to the interface.'
  },
  layout: {
    title: 'Layout',
    description:
      'Where the parts of a page go: the app shell with the side menu and the top bar, the breadcrumb of detail pages, the page header, the buttons of cards and dialogs, dashboards of cards, forms and the notifications about a field, the order of the filters and the pagination of tables, small screens, toasts.'
  },
  accessibility: {
    title: 'Accessibility',
    description:
      'The choices that Nebula makes to meet WCAG: contrast, color, keyboard, focus, pointer and touch, and screen readers.'
  },
  'loading-and-errors': {
    title: 'Loading and errors',
    description:
      'How a page shows that its data is loading, could not be loaded or is empty, and the state of an action.'
  }
} satisfies Record<string, { title: string; description: string }>

export type PageId = keyof typeof PAGE_TEXTS
