<template>
  <section :id="id" class="content-section">
    <h2 lang="en">{{ title }}</h2>
    <slot />
  </section>
</template>

<script setup lang="ts">
defineProps<{
  id: string
  title: string
}>()
</script>
