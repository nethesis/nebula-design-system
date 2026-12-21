<!--
  Copyright (C) 2026 Nethesis S.r.l.
  SPDX-License-Identifier: GPL-3.0-or-later
-->

<script setup lang="ts">
import { computed } from 'vue'
import { RULE_LINK } from '../foundation-rules'

// One rule of src/foundation-rules.ts, as inline content: the view puts it in
// its paragraph, and can add text that only the site needs. The text between
// backticks becomes code, [text](https://…) a link that opens in a new tab.
const props = defineProps<{ text: string }>()

type Part = { kind: 'text' | 'code'; text: string } | { kind: 'link'; text: string; href: string }

const parts = computed(() =>
  props.text.split('`').flatMap((text, index): Part[] => {
    if (index % 2 === 1) return [{ kind: 'code', text }]
    const found: Part[] = []
    let last = 0
    for (const match of text.matchAll(RULE_LINK)) {
      found.push({ kind: 'text', text: text.slice(last, match.index) })
      found.push({ kind: 'link', text: match[1], href: match[2] })
      last = match.index + match[0].length
    }
    found.push({ kind: 'text', text: text.slice(last) })
    return found
  })
)
</script>

<template>
  <template v-for="(part, index) in parts" :key="index">
    <code v-if="part.kind === 'code'">{{ part.text }}</code>
    <a
      v-else-if="part.kind === 'link'"
      :href="part.href"
      target="_blank"
      rel="noopener noreferrer"
      class="text-primary-700 underline dark:text-primary-500"
      >{{ part.text }}</a
    >
    <template v-else>{{ part.text }}</template>
  </template>
</template>
