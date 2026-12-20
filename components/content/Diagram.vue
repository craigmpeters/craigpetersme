<script setup lang="ts">
import { starters } from '~/utils/diagramTemplates'

const props = withDefaults(defineProps<{
  source?: string
  template?: 'architecture' | 'network' | 'authentication' | 'api' | 'comparison' | 'decision' | 'process' | 'sequence'
  theme?: 'auto' | 'light' | 'dark'
  title?: string
  caption?: string
  alt?: string
  fullscreen?: boolean
}>(), { template: 'architecture', theme: 'auto', fullscreen: true })

// Production builds can omit the Studio module.
if (typeof defineStudioMeta !== 'undefined') {
  defineStudioMeta({
    props: {
      source: { input: 'textarea', label: 'Mermaid source', description: 'Leave blank to display the selected template. The first line sets the diagram type.' },
      template: { description: 'Starter diagram to display when there is no source.' },
      alt: { label: 'Text alternative' },
    },
  })
}

const slots = useSlots()
// Read the raw code prop before MDC renders the highlighted token spans.
function diagramSource() {
  const code = slots.default?.().find(node => typeof node.props?.code === 'string')?.props?.code
  return props.source?.trim() || code?.trim() || starters[props.template] || starters.architecture
}
</script>

<template>
  <DiagramViewer :source="diagramSource()" :theme="theme" :title="title"
    :caption="caption" :alt="alt" :fullscreen="fullscreen" />
</template>
