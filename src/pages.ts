//  Copyright (C) 2026 Nethesis S.r.l.
//  SPDX-License-Identifier: GPL-3.0-or-later

import { defineAsyncComponent, type Component } from 'vue'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import {
  faBook,
  faFont,
  faHouse,
  faIcons,
  faLayerGroup,
  faTableColumns,
  faPalette,
  faPenNib,
  faRulerCombined,
  faSpinner,
  faUniversalAccess
} from '@fortawesome/free-solid-svg-icons'
import IntroductionView from './components/IntroductionView.vue'
import GuidelinesView from './components/GuidelinesView.vue'
import GlossaryView from './components/GlossaryView.vue'
import { PAGE_TEXTS, type PageId } from './page-texts'

// The pages of the site, grouped as in the sidebar. The foundations pages
// are loaded when opened, to keep the first download small. The page id is the value
// of the ?page= query parameter; the first page is the home page.

export type Page = {
  id: PageId
  title: string
  // the sidebar label, when shorter than the title
  navLabel?: string
  description: string
  icon: IconDefinition
  component: Component
}

export type PageGroup = {
  label?: string
  // the pages do not apply to NethServer 8, which uses the Carbon Design System
  notForNethServer8?: boolean
  pages: Page[]
}

export const PAGE_GROUPS: PageGroup[] = [
  {
    pages: [
      {
        id: 'introduction',
        ...PAGE_TEXTS['introduction'],
        navLabel: 'Introduction',
        icon: faHouse,
        component: IntroductionView
      }
    ]
  },
  {
    label: 'Writing',
    pages: [
      {
        id: 'writing-guidelines',
        ...PAGE_TEXTS['writing-guidelines'],
        navLabel: 'Guidelines',
        icon: faPenNib,
        component: GuidelinesView
      },
      {
        id: 'glossary',
        ...PAGE_TEXTS['glossary'],
        icon: faBook,
        component: GlossaryView
      }
    ]
  },
  {
    label: 'Foundations',
    notForNethServer8: true,
    pages: [
      {
        id: 'colors',
        ...PAGE_TEXTS['colors'],
        icon: faPalette,
        component: defineAsyncComponent(() => import('./components/ColorsView.vue'))
      },
      {
        id: 'typography',
        ...PAGE_TEXTS['typography'],
        icon: faFont,
        component: defineAsyncComponent(() => import('./components/TypographyView.vue'))
      },
      {
        id: 'iconography',
        ...PAGE_TEXTS['iconography'],
        icon: faIcons,
        component: defineAsyncComponent(() => import('./components/IconographyView.vue'))
      },
      {
        id: 'spacing-and-border',
        ...PAGE_TEXTS['spacing-and-border'],
        icon: faRulerCombined,
        component: defineAsyncComponent(() => import('./components/SpacingView.vue'))
      },
      {
        id: 'elevation-and-shadow',
        ...PAGE_TEXTS['elevation-and-shadow'],
        icon: faLayerGroup,
        component: defineAsyncComponent(() => import('./components/ElevationView.vue'))
      },
      {
        id: 'layout',
        ...PAGE_TEXTS['layout'],
        icon: faTableColumns,
        component: defineAsyncComponent(() => import('./components/LayoutView.vue'))
      },
      {
        id: 'accessibility',
        ...PAGE_TEXTS['accessibility'],
        icon: faUniversalAccess,
        component: defineAsyncComponent(() => import('./components/AccessibilityView.vue'))
      },
      {
        id: 'loading-and-errors',
        ...PAGE_TEXTS['loading-and-errors'],
        icon: faSpinner,
        component: defineAsyncComponent(() => import('./components/LoadingAndErrorsView.vue'))
      }
    ]
  }
]

// the other sources of the design system, linked from the top bar
export const RESOURCES = [
  {
    label: 'Storybook',
    title: 'vue-components Storybook',
    href: 'https://nethesis.github.io/vue-components/'
  },
  {
    label: 'Figma',
    title: 'Nebula Figma file',
    href: 'https://www.figma.com/design/ZRZzzlqb9GfB9Xdz6iGufh/Nebula-Design-System'
  }
]

export const PAGES = PAGE_GROUPS.flatMap((group) => group.pages)
export const HOME_PAGE = PAGES[0]

export const findPage = (id: string | null) => PAGES.find((page) => page.id === id)

export const groupOf = (page: Page) => PAGE_GROUPS.find((group) => group.pages.includes(page))

// the address of a page, relative to the site
export const pageHref = (page: Page) =>
  page === HOME_PAGE ? window.location.pathname : `?page=${page.id}`

// The page shown by the current address. Links made before the sidebar used
// ?tab=guidelines, or had no parameter for the glossary, which was the home
// page: a link to a glossary term or a filtered glossary still opens it.
export function pageFromLocation(): Page {
  const params = new URLSearchParams(window.location.search)
  const page = findPage(params.get('page'))
  if (page) return page
  if (params.get('tab') === 'guidelines') return findPage('writing-guidelines')!
  if (window.location.hash.startsWith('#term-') || params.has('q') || params.has('product')) {
    return findPage('glossary')!
  }
  return HOME_PAGE
}
