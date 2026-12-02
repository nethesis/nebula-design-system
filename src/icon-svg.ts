import type { IconDefinition, IconName } from '@fortawesome/fontawesome-svg-core'
import iconSvgs from './generated/icon-svgs.json'

// the icons are generated with their paths, so the pages do not load the
// whole Font Awesome pack
const svgs: Record<string, { width: number; height: number; path: string }> = iconSvgs

export function svg(pack: string, name: string): IconDefinition {
  const { width, height, path } = svgs[`${pack}:${name}`]
  return { prefix: 'fas', iconName: name as IconName, icon: [width, height, [], '', path] }
}
