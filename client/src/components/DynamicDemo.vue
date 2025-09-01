<template>
  <div class="flex flex-col gap-4 bg-white rounded-xl shadow p-6 border border-indigo-200">
    <h3 class="text-lg font-bold text-indigo-700">Dynamic Component Example</h3>
    <p class="text-sm text-gray-700 mb-2">
      Dynamic components let you switch between different components at runtime. Try changing the selection below.
    </p>
    <div class="flex flex-row gap-4 items-center mb-2">
      <button class="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 font-bold" @click="current = 'A'">Show A</button>
      <button class="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 font-bold" @click="current = 'B'">Show B</button>
    </div>
    <component :is="currentComponent" />
  </div>
</template>

<script setup lang="ts">
import { ref, defineComponent, computed } from 'vue'

const current = ref<'A' | 'B'>('A')

const CompA = defineComponent({
  template: `<div class='text-indigo-700 font-bold'>Component A is shown!</div>`
})
const CompB = defineComponent({
  template: `<div class='text-green-700 font-bold'>Component B is shown!</div>`
})

const currentComponent = computed(() => (current.value === 'A' ? CompA : CompB))
</script>
