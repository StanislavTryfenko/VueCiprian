<template>
  <div class="flex flex-col gap-4 bg-white rounded-xl shadow p-6 border border-blue-200">
    <h3 class="text-lg font-bold text-blue-700">Composable Example</h3>
    <p class="text-sm text-gray-700 mb-2">
      Composables are reusable functions that encapsulate logic and state. Below is a simple composable for a timer.
    </p>
    <div class="flex flex-row gap-4 items-center">
      <span class="text-base text-blue-900">Timer: {{ seconds }}s</span>
      <button class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-bold" @click="reset">Reset</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

function useTimer() {
  const seconds = ref(0)
  let interval: number | undefined

  onMounted(() => {
    interval = window.setInterval(() => {
      seconds.value++
    }, 1000)
  })
  onUnmounted(() => {
    if (interval) window.clearInterval(interval)
  })
  function reset() {
    seconds.value = 0
  }
  return { seconds, reset }
}

const { seconds, reset } = useTimer()
</script>
