<script setup>
defineProps({
  language: String,
  code: String,
  filename: String,
  highlights: Array,
  meta: String,
})
</script>

<template>
  <Diagram v-if="language === 'mermaid'" :source="code" :title="filename" />
  <pre v-else><slot /></pre>
</template>

<style>
pre code .line { display: block; }
</style>
