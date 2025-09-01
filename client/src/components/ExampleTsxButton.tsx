import { defineComponent, ref } from 'vue'

/**
 * ExampleTsxButton
 * @description
 * This TSX component demonstrates how to use a functional component in Vue 3 with TypeScript and TailwindCSS.
 * It shows a button that increments a local counter and displays the value.
 */
export default defineComponent(() => {
  const localCount = ref(0)

  return () => (
    <div class="flex flex-col items-center gap-4 bg-white rounded-xl shadow p-6 border border-indigo-200">
      <span class="text-lg font-bold text-indigo-700">TSX Functional Button Example</span>
      <button
        class="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 font-bold"
        onClick={() => localCount.value++}
      >
        Increment (TSX)
      </button>
      <span class="text-sm text-gray-700">Local Count: {localCount.value}</span>
    </div>
  )
})
