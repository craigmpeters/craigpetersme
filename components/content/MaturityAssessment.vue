<script setup lang="ts">
import { maturityExamples } from '~/utils/maturityExamples'

const props = withDefaults(defineProps<{
  example?: 'deployment' | 'intelligence' | 'visibility' | 'risk' | 'remediation' | 'assurance' | 'resilience' | 'governance' | 'custom'
  title?: string
  question?: string
  reactive?: string
  managed?: string
  accelerated?: string
  eventDriven?: string
  adaptive?: string
  evidence?: string
}>(), { example: 'deployment' })

if (typeof defineStudioMeta !== 'undefined') {
  defineStudioMeta({
    props: {
      example: { label: 'Starting example', description: 'Blank fields use the example. Choose custom to start empty. Your text takes precedence when switching examples.' },
      title: { label: 'Capability' },
      question: { input: 'textarea', label: 'Assessment question' },
      reactive: { input: 'textarea', label: '1 · Reactive' },
      managed: { input: 'textarea', label: '2 · Managed' },
      accelerated: { input: 'textarea', label: '3 · Accelerated' },
      eventDriven: { input: 'textarea', label: '4 · Event-driven' },
      adaptive: { input: 'textarea', label: '5 · Adaptive' },
      evidence: { input: 'textarea', label: 'Evidence prompt' },
    },
  })
}

const example = computed(() => props.example === 'custom' ? undefined : maturityExamples[props.example])
const labels = ['Reactive', 'Managed', 'Accelerated', 'Event-driven', 'Adaptive']
const levels = computed(() => [
  props.reactive, props.managed, props.accelerated, props.eventDriven, props.adaptive,
].map((value, i) => ({
  number: i + 1,
  label: labels[i],
  text: value?.trim() || example.value?.levels[i],
})).filter(level => level.text))
const heading = useId()
const question = computed(() => props.question?.trim() || example.value?.question)
const evidence = computed(() => props.evidence?.trim() || example.value?.evidence)
</script>

<template>
  <section class="assessment" :aria-labelledby="heading">
    <header>
      <div class="eyebrow">Maturity assessment</div>
      <h2 :id="heading">{{ title?.trim() || example?.title || 'Capability' }}</h2>
      <div v-if="question">{{ question }}</div>
    </header>
    <ol v-if="levels.length" role="list">
      <li v-for="level in levels" :key="level.number" :value="level.number">
        <span class="number">{{ level.number }}</span>
        <div><strong>{{ level.label }}</strong>{{ level.text }}</div>
      </li>
    </ol>
    <footer v-if="evidence">
      <strong>Evidence to check</strong>{{ evidence }}
    </footer>
  </section>
</template>

<style scoped>
.assessment {
  --border: var(--article-border, #9ca3af);
  --accent: var(--article-link, #b45309);
  --surface: var(--article-surface, #f3f4f6);
  margin-block: 1.75rem;
  border: 1px solid var(--border);
  border-radius: .85rem;
  overflow: hidden;
  overflow-wrap: anywhere;
  line-height: 1.55;
}
:global(.dark .assessment) {
  --surface: var(--article-surface, #253244);
  --accent: var(--article-link, #fdba74);
}
header, footer { padding: 1.15rem; background: var(--surface); }
.eyebrow {
  font-size: .75rem;
  font-weight: 650;
  text-transform: uppercase;
  letter-spacing: .1em;
  color: var(--accent);
}
.assessment h2 { margin: .35rem 0; font-size: 1.35rem; }
.assessment ol { padding: 0; margin: 0; list-style: none; }
.assessment li {
  display: grid;
  grid-template-columns: 2rem minmax(0, 1fr);
  gap: .8rem;
  padding: 1rem 1.15rem;
  margin: 0;
  border-top: 1px solid var(--border);
}
.number {
  border-radius: 50%;
  height: 2rem;
  line-height: 2rem;
  font-weight: 650;
  background: var(--surface);
  color: var(--accent);
  text-align: center;
}
strong { display: block; margin-bottom: .2rem; }
footer { border-top: 1px solid var(--border); font-size: .95rem; }
</style>
