<script setup>
import { faShieldHalved, faCopy } from '@fortawesome/free-solid-svg-icons'

const route = useRoute()
const code = computed(() => /^\/orcgame\/join\/([0-9]{6})$/.exec(route.path)?.[1])
const deadline = computed(() => {
  const value = route.query.expires
  if (value === undefined) return Infinity
  return typeof value === 'string' && /^[0-9]{10}$/.test(value) ? Number(value) * 1000 : NaN
})

// Hydrate using the server's clock, then check the original host deadline on the device.
const now = useState('orcgame-clock', () => Date.now())
const invalid = computed(() => !code.value || Number.isNaN(deadline.value))
const expired = computed(() => now.value >= deadline.value)
const feedback = ref('')
let timer
onMounted(() => {
  watch(() => route.fullPath, () => {
    feedback.value = ''
    clearInterval(timer)
    now.value = Date.now()
    if (!invalid.value && !expired.value && Number.isFinite(deadline.value)) {
      timer = setInterval(() => {
        now.value = Date.now()
        if (expired.value) clearInterval(timer)
      }, 1000)
    }
  }, { immediate: true })
})
onUnmounted(() => clearInterval(timer))

async function copyCode() {
  now.value = Date.now()
  if (invalid.value || expired.value) return
  try {
    await navigator.clipboard.writeText(code.value)
    feedback.value = 'Copied'
  } catch {
    feedback.value = 'Select the six digits above to copy them manually.'
  }
}

if (import.meta.server) {
  useResponseHeader('Cache-Control').value = 'private, no-store'
  useResponseHeader('Referrer-Policy').value = 'no-referrer'
  if (invalid.value) setResponseStatus(404)
}
useSocialMeta({ title: 'OrcGame invitation', description: 'Join a private 1v1 match in OrcGame.' })
useSeoMeta({ robots: 'noindex, nofollow, noarchive' })
</script>

<template>
  <main class="mx-auto max-w-md py-5 sm:py-12">
    <div class="overflow-hidden rounded-2xl border border-gray-200 shadow-md dark:border-gray-600">
      <div class="flex items-center gap-3 bg-gray-900 px-5 py-4 text-white">
        <font-awesome :icon="faShieldHalved" class="h-7 w-7 text-amber-400" />
        <span class="text-lg font-black">OrcGame</span>
        <span class="ml-auto text-sm text-amber-200">Private 1v1</span>
      </div>
      <div v-if="invalid || expired" class="space-y-3 p-6">
        <h1 class="text-2xl font-bold">{{ invalid ? 'Invalid invitation' : 'Invitation expired' }}</h1>
        <p>Ask the host to share a fresh room code from OrcGame.</p>
      </div>
      <div v-else class="p-5 sm:p-7">
        <h1 class="text-2xl font-bold">Join a private match</h1>
        <div class="my-5 rounded-xl bg-amber-50 px-2 py-4 text-center text-gray-900 dark:bg-gray-900 dark:text-white">
          <p class="text-sm font-medium">Room code</p>
          <p class="my-2 select-all font-mono text-4xl font-bold tracking-widest sm:text-5xl">{{ code }}</p>
          <button
            type="button"
            class="inline-flex min-h-11 items-center gap-2 rounded-lg bg-orange-700 px-5 font-semibold text-white hover:bg-orange-800 focus-visible:outline-offset-4"
            @click="copyCode"
          >
            <font-awesome :icon="faCopy" class="w-4" />
            Copy code
          </button>
          <p role="status" class="text-sm empty:hidden mt-2">{{ feedback }}</p>
        </div>
        <p>Open <strong>OrcGame</strong>, choose <strong>Private 1v1</strong>, enter the code and tap <strong>Join</strong>.</p>
        <p class="mt-3 text-sm text-gray-600 dark:text-gray-300">
          The host waits for up to two minutes. If you miss the match, ask for a new invitation.
        </p>
      </div>
    </div>
  </main>
</template>
