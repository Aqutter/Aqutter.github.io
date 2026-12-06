<script setup lang="ts">
defineProps<{
  /** 小標（章節眉標）。 */
  eyebrow: string
  /** 章節標題。 */
  title: string
  /** 標題下的一句說明。 */
  lead?: string
}>()
</script>

<template>
  <header class="aq-section-head">
    <span class="aq-eyebrow">{{ eyebrow }}</span>
    <h2 class="aq-h2">{{ title }}</h2>
    <p v-if="lead" class="aq-lead">{{ lead }}</p>
  </header>
</template>

<style scoped>
.aq-section-head {
  margin-bottom: 40px;
}
</style>
