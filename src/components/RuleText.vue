<!--
  Copyright (C) 2026 Nethesis S.r.l.
  SPDX-License-Identifier: GPL-3.0-or-later
-->

<script setup lang="ts">
import { computed } from 'vue'

// One rule of src/foundation-rules.ts, as inline content: the view puts it in
// its paragraph, and can add text that only the site needs. The text between
// backticks becomes code.
const props = defineProps<{ text: string }>()

const parts = computed(() =>
  props.text.split('`').map((text, index) => ({ text, code: index % 2 === 1 }))
)
</script>

<template>
  <template v-for="(part, index) in parts" :key="index">
    <code v-if="part.code">{{ part.text }}</code>
    <template v-else>{{ part.text }}</template>
  </template>
</template>
