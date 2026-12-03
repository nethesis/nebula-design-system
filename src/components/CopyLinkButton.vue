<!--
  Copyright (C) 2026 Nethesis S.r.l.
  SPDX-License-Identifier: GPL-3.0-or-later
-->

<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faCheck, faLink } from '@fortawesome/free-solid-svg-icons'
import { NeButton } from '@nethesis/vue-components'

// The button that copies the link to an entry of a page, such as a term of the
// glossary or the meaning of an icon: the same in every page of the site, with
// the icon of the Copy link meaning in icons.yaml. Square, 24 × 24 px, the
// minimum target size of the accessibility rules: p-0! overrides the padding of
// the xs size.
defineProps<{
  // the name of the entry, for screen readers
  label: string
  copied: boolean
}>()
</script>

<template>
  <NeButton
    kind="tertiary"
    size="xs"
    class="size-6 shrink-0 p-0!"
    :title="copied ? 'Link copied' : 'Copy link'"
  >
    <FontAwesomeIcon :icon="copied ? faCheck : faLink" class="size-3.5" aria-hidden="true" />
    <span class="sr-only">{{ copied ? 'Link copied' : `Copy link to ${label}` }}</span>
  </NeButton>
</template>
