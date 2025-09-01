import { defineComponent, ref, onMounted, onUpdated, onUnmounted, watch } from 'vue'

/**
 * LifecycleDemoTsx
 * @description
 * This TSX component demonstrates Vue lifecycle hooks and reactivity in a functional style.
 * It logs and displays lifecycle events and a reactive counter.
 */
export default defineComponent(() => {
  const count = ref(0)
  const logs = ref<string[]>([])

  function log(msg: string) {
    logs.value.push(msg)
  }

  onMounted(() => log('onMounted: Component mounted'))
  onUpdated(() => log('onUpdated: Component updated'))
  onUnmounted(() => log('onUnmounted: Component will be destroyed'))
  watch(count, (newVal, oldVal) => log(`watch: count changed from ${oldVal} to ${newVal}`))

  return () => (
    <div class="flex flex-col gap-4 bg-blue-50 rounded-xl p-6 border border-blue-200 shadow">
      <span class="text-lg font-bold text-blue-700">Lifecycle Hooks (TSX Example)</span>
      <div class="flex flex-row gap-4 items-center">
        <button class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-bold" onClick={() => count.value++}>Increment</button>
        <span class="text-xl font-bold text-blue-900">{count.value}</span>
      </div>
      <ul class="list-disc pl-6 text-gray-700 text-sm">
        {logs.value.map((log, idx) => <li key={idx}>{log}</li>)}
      </ul>
    </div>
  )
})
