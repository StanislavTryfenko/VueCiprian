<template>
  <section class="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] bg-gradient-to-br from-cyan-100 via-blue-100 to-indigo-200">
    <v-card class="w-full max-w-2xl rounded-3xl shadow-2xl p-0 border-2 border-cyan-400 flex flex-col" elevation="12">
      <div class="px-8 pt-8 pb-4">
        <h2 class="text-3xl font-extrabold text-cyan-900 mb-2">Eventi & Slot</h2>
        <p class="text-base text-gray-700 mb-6">
          Gli eventi permettono ai componenti figli di comunicare con i genitori. Gli slot permettono di passare contenuto custom ai componenti.<br>
          Clicca il bottone qui sotto per emettere un evento e vedere come reagisce il parent.
        </p>
        <div class="flex flex-col gap-4 items-center">
          <ExamplePropsEmitSlot title="Emit Example" g="Click me!" @customClick="handleCustomClick">
            <span class="text-base text-gray-700">This slot content is passed from the parent.</span>
          </ExamplePropsEmitSlot>
          <div v-if="eventMessage" class="w-full bg-cyan-100 border border-cyan-300 text-cyan-700 rounded-lg px-4 py-2 text-center font-semibold shadow mb-2">
            {{ eventMessage }}
          </div>
        </div>
        <div class="mt-6 text-sm text-gray-600">
          <strong>Come funziona:</strong> <br>
          Il componente figlio emette un evento <span class="font-mono">customClick</span>. Il parent ascolta e aggiorna il messaggio qui sotto.
        </div>
      </div>
    </v-card>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import ExamplePropsEmitSlot from '../components/ExamplePropsEmitSlot.vue'

const eventMessage = ref('')
function handleCustomClick(payload: string) {
  eventMessage.value = `Evento ricevuto: ${payload}`
}
</script>
