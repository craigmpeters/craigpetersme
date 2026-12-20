<script setup lang="ts">
import { cafExample } from '~/utils/cafExample'
import { cmmiExamples, cmmiLabels } from '~/utils/cmmiExamples'
import { maturityExamples } from '~/utils/maturityExamples'

const props = withDefaults(defineProps<{
  framework?: 'custom' | 'cmmi-maturity' | 'cmmi-capability' | 'ncsc-caf'
  notAchieved?: string
  partiallyAchieved?: string
  achieved?: string
  level0?: string
  level1?: string
  level2?: string
  level3?: string
  level4?: string
  level5?: string
  example?: 'deployment' | 'intelligence' | 'visibility' | 'risk' | 'remediation' | 'assurance' | 'resilience' | 'governance' | 'custom'
  title?: string
  question?: string
  reactive?: string
  managed?: string
  accelerated?: string
  eventDriven?: string
  adaptive?: string
  evidence?: string
}>(), { framework: 'custom', example: 'deployment' })

if (typeof defineStudioMeta !== 'undefined') {
  defineStudioMeta({
    props: {
      framework: { label: 'Framework', description: 'Custom uses the original five descriptions. CMMI uses numbered fields. NCSC CAF uses the three outcome fields. Select custom under Starting example to suppress all example text.' },
      notAchieved: { input: 'textarea', label: 'CAF · Not Achieved' },
      partiallyAchieved: { input: 'textarea', label: 'CAF · Partially Achieved' },
      achieved: { input: 'textarea', label: 'CAF · Achieved' },
      level0: { input: 'textarea', label: 'CMMI 0 · Incomplete' },
      level1: { input: 'textarea', label: 'CMMI 1 · Initial' },
      level2: { input: 'textarea', label: 'CMMI 2 · Managed' },
      level3: { input: 'textarea', label: 'CMMI 3 · Defined' },
      level4: { input: 'textarea', label: 'Maturity only 4 · Quantitatively Managed' },
      level5: { input: 'textarea', label: 'Maturity only 5 · Optimizing' },
      example: { label: 'Starting example', description: 'Named examples apply to the custom framework. CAF defaults to B4.d. Select custom for another outcome.' },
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

const isCaf = computed(() => props.framework === 'ncsc-caf')
const model = computed(() => {
  if (props.framework === 'cmmi-maturity' || props.framework === 'cmmi-capability') {
    return cmmiExamples[props.framework]
  }
})
const example = computed(() => {
  if (props.example === 'custom') return
  if (isCaf.value) return cafExample
  return model.value ?? maturityExamples[props.example]
})

const outcomes = computed(() => {
  const defaults = props.example === 'custom' ? undefined : cafExample
  return [
    { label: 'Not Achieved', text: props.notAchieved?.trim() || defaults?.notAchieved },
    { label: 'Partially Achieved', text: props.partiallyAchieved?.trim() || defaults?.partiallyAchieved },
    { label: 'Achieved', text: props.achieved?.trim() || defaults?.achieved },
  ].filter(outcome => outcome.text)
})

const levels = computed(() => {
  const preset = example.value
  const descriptions = preset && 'levels' in preset ? preset.levels : []
  const labels = model.value
    ? cmmiLabels.slice(0, model.value.levels.length)
    : ['Reactive', 'Managed', 'Accelerated', 'Event-driven', 'Adaptive']
  const overrides = model.value
    ? [props.level0, props.level1, props.level2, props.level3, props.level4, props.level5]
    : [props.reactive, props.managed, props.accelerated, props.eventDriven, props.adaptive]
  return labels.map((label, i) => ({
    number: model.value ? i : i + 1,
    label,
    text: overrides[i]?.trim() || descriptions[i],
  })).filter(level => level.text)
})
const heading = useId()
const question = computed(() => props.question?.trim() || example.value?.question)
const evidence = computed(() => props.evidence?.trim() || example.value?.evidence)
</script>

<template>
  <section class="assessment" :aria-labelledby="heading">
    <header>
      <div class="eyebrow">{{ isCaf ? 'NCSC · Cyber Assessment Framework' : model?.heading || 'Maturity assessment' }}</div>
      <h2 :id="heading">{{ title?.trim() || example?.title || (isCaf ? 'Contributing outcome' : 'Capability') }}</h2>
      <div v-if="question">{{ question }}</div>
    </header>
    <template v-if="isCaf">
      <dl v-if="outcomes.length">
        <div v-for="outcome in outcomes" :key="outcome.label">
          <dt>{{ outcome.label }}</dt>
          <dd>{{ outcome.text }}</dd>
        </div>
      </dl>
    </template>
    <ol v-else-if="levels.length" role="list">
      <li v-for="level in levels" :key="level.number" :value="level.number">
        <span class="number">{{ level.number }}</span>
        <div><strong>{{ level.label }}</strong>{{ level.text }}</div>
      </li>
    </ol>
    <footer v-if="evidence || model || isCaf">
      <small v-if="isCaf">
        Illustrative indicators. Check the full criteria in the
        <a v-if="example" href="https://www.ncsc.gov.uk/files/NCSC-Cyber-Assessment-Framework-4.0.pdf#page=45">NCSC CAF 4.0 guidance for B4.d</a>
        <a v-else href="https://www.ncsc.gov.uk/collection/cyber-assessment-framework">NCSC Cyber Assessment Framework</a>.
      </small>
      <small v-else-if="model">Illustrative example only. A formal CMMI appraisal covers more than this scenario.</small>
      <template v-if="evidence">
        <strong>Evidence to check</strong>{{ evidence }}
      </template>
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
.assessment dl, .assessment dd { margin: 0; padding: 0; }
.assessment dl > div { padding: 1rem 1.15rem; border-top: 1px solid var(--border); }
.assessment dt { font-weight: 650; margin-bottom: .2rem; color: var(--accent); }
footer a { text-decoration: underline; }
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
footer small { display: block; font-size: .85rem; }
footer small + strong { margin-top: .65rem; }
footer { border-top: 1px solid var(--border); font-size: .95rem; }
</style>
