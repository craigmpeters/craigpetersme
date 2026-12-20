<script setup lang="ts">
const props = defineProps<{
  source: string
  theme: string
  title?: string
  caption?: string
  alt?: string
  fullscreen: boolean
}>()
const mode = useColorMode()
const dark = computed(() => props.theme === 'dark' || (props.theme !== 'light' && mode.value === 'dark'))
const image = ref<{ url: string, maxWidth: string }>()
const failed = ref(false)
const dialog = ref<HTMLDialogElement>()
const description = computed(() => props.alt || props.title || props.caption || 'Mermaid diagram')

onMounted(() => {
  watch([() => props.source, dark], ([source, isDark], _, onCleanup) => {
    let cancelled = false
    failed.value = false
    image.value = undefined
    const timer = setTimeout(async () => {
      try {
        const { renderDiagram } = await import('~/utils/renderDiagram')
        const drawing = await renderDiagram(source, isDark)
        if (!cancelled) image.value = drawing
      } catch {
        if (!cancelled) {
          failed.value = true
          dialog.value?.close()
        }
      }
    }, 100)
    onCleanup(() => { cancelled = true; clearTimeout(timer) })
  }, { immediate: true })
})
</script>

<template>
  <figure class="diagram" :class="{ night: dark }">
    <strong v-if="title">{{ title }}</strong>
    <template v-if="image">
      <button v-if="fullscreen" type="button" @click="dialog?.showModal()">
        <img :src="image.url" :style="{ maxWidth: image.maxWidth }" :alt="description">
        <span>Expand diagram</span>
      </button>
      <img v-else :src="image.url" :style="{ maxWidth: image.maxWidth }" :alt="description">
    </template>
    <template v-else>
      <p v-if="failed" role="status">Unable to draw this diagram. Check the Mermaid syntax.</p>
      <pre>{{ source }}</pre>
    </template>
    <figcaption v-if="caption">{{ caption }}</figcaption>
    <dialog v-if="fullscreen" ref="dialog" :aria-label="description">
      <button type="button" autofocus @click="dialog?.close()">Close ×</button>
      <img v-if="image" :src="image.url" :alt="description">
    </dialog>
  </figure>
</template>

<style scoped>
.diagram {
  --paper: #fff;
  --ink: #111827;
  background: var(--paper);
  color: var(--ink);
  border: 1px solid var(--article-border, #94a3b8);
  border-radius: .75rem;
  text-align: center;
  padding: 1rem;
}
.night { --paper: #1f2937; --ink: #f8fafc; }
pre { overflow: auto; text-align: left; }
img, figure > button { width: 100%; }
img { margin: auto; max-height: 60vh; object-fit: contain; }
button { text-decoration: underline; padding: .5rem; }
figcaption, span { font-size: .875rem; }
dialog {
  background: var(--paper);
  color: var(--ink);
  margin: auto;
  width: 100vw;
  height: 100dvh;
  max-width: none;
  max-height: none;
  padding: 1rem;
  text-align: right;
}
dialog img { height: calc(100% - 3rem); max-height: none; }
</style>
