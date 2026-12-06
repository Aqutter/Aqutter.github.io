<script setup lang="ts">
import { computed } from 'vue'

import { ICONS } from '../icons'
import type { IconName } from '../icons'

const props = withDefaults(defineProps<{
  /** 圖示名稱，見 icons.ts。 */
  name: IconName
  /** 邊長（px）。 */
  size?: number
}>(), { size: 20 })

const body = computed(() => ICONS[props.name])
</script>

<template>
  <svg
    class="aq-icon"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    :width="size"
    :height="size"
    fill="none"
    stroke="currentColor"
    stroke-width="1.75"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
    v-html="body"
  />
</template>

<style scoped>
.aq-icon {
  flex: none;
}
</style>
