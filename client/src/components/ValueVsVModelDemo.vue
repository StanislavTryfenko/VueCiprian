<template>
  <div class="flex flex-col gap-4 p-4 bg-blue-50 rounded-xl border border-blue-200 shadow">
    <h2 class="text-lg font-bold text-blue-700 mb-2">Value vs v-model Example</h2>
    <div class="flex flex-col md:flex-row gap-6">
      <!-- Using value (props down, events up) -->
      <div class="flex flex-col gap-2 flex-1">
        <label class="text-sm font-semibold text-gray-700">Input with <span class="text-blue-600">:value</span> & <span class="text-blue-600">@input</span></label>
        <input
          :value="valueProp"
          @input="$emit('update:valueProp', ($event.target && ($event.target as HTMLInputElement).value) || '')"
          class="border rounded px-3 py-2"
          placeholder="Type here (value)"
        />
        <span class="text-xs text-gray-500">Value: {{ valueProp }}</span>
      </div>
      <!-- Using v-model (two-way binding) -->
      <div class="flex flex-col gap-2 flex-1">
        <label class="text-sm font-semibold text-gray-700">Input with <span class="text-green-600">v-model</span></label>
        <input
          v-model="model"
          class="border rounded px-3 py-2"
          placeholder="Type here (v-model)"
        />
        <span class="text-xs text-gray-500">v-model: {{ model }}</span>
      </div>
    </div>
    <div class="mt-2 text-xs text-gray-700">
      <strong>Difference:</strong> <br>
      <span class="text-blue-600">:value</span> is one-way (parent → child), you must emit <span class="text-blue-600">@input</span> to update parent.<br>
      <span class="text-green-600">v-model</span> is two-way binding (parent ←→ child), easier for forms but less explicit.<br>
      <strong>Pros:</strong> <span class="text-blue-600">value</span> is explicit and controlled, <span class="text-green-600">v-model</span> is simple for quick forms.<br>
      <strong>Cons:</strong> <span class="text-blue-600">value</span> needs more boilerplate, <span class="text-green-600">v-model</span> can hide data flow and make debugging harder.
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, defineProps, defineEmits } from 'vue'

const props = defineProps<{ valueProp: string }>()
const emit = defineEmits<{ (e: 'update:valueProp', value: string): void }>()

const model = ref('')
</script>
