<template>
  <section class="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] bg-gradient-to-br from-blue-100 via-indigo-100 to-cyan-200">
    <v-card class="w-full max-w-3xl rounded-3xl shadow-2xl p-0 border-2 border-blue-400 flex flex-col" elevation="12">
      <div class="px-8 pt-8 pb-4">
        <h2 class="text-3xl font-extrabold text-blue-900 mb-2">Componenti, Props, Slot & Emit</h2>
        <p class="text-base text-gray-700 mb-6">
          In Vue 3 puoi creare componenti riutilizzabili che accettano <span class="font-mono">props</span>, usano <span class="font-mono">slot</span> per contenuto dinamico e comunicano con il genitore tramite <span class="font-mono">emit</span>.<br>
          Qui trovi due esempi: uno in sintassi <span class="font-mono">.vue</span> e uno in <span class="font-mono">TSX</span>.<br>
        </p>
        <div class="flex flex-col md:flex-row gap-8 items-start justify-center">
          <!-- Esempio Vue classico -->
          <div class="flex-1 flex flex-col gap-2">
            <span class="text-lg font-bold text-blue-700 mb-2">Esempio Vue SFC</span>
            <ExamplePropsEmitSlot title="Prop da parent" @customClick="onVueEmit">
              <span class="text-base text-gray-700">Questo è uno slot passato dal parent.</span>
            </ExamplePropsEmitSlot>
            <div v-if="vueEmitMsg" class="mt-2 text-green-700 font-semibold">{{ vueEmitMsg }}</div>
          </div>
          <!-- Esempio TSX -->
          <div class="flex-1 flex flex-col gap-2">
            <span class="text-lg font-bold text-indigo-700 mb-2">Esempio TSX</span>
            <ExampleTsx title="Prop da parent" @customClick="onTsxEmit">
              <span class="text-base text-gray-700">Questo è uno slot passato dal parent (TSX).</span>
            </ExampleTsx>
            <div v-if="tsxEmitMsg" class="mt-2 text-green-700 font-semibold">{{ tsxEmitMsg }}</div>
          </div>
        </div>
        <div class="mt-8 text-sm text-gray-600">
          <strong>Spiegazione:</strong> <br>
          <ul class="list-disc pl-6">
            <li><span class="font-mono">props</span>: passano dati dal genitore al componente figlio.</li>
            <li><span class="font-mono">slot</span>: permettono di inserire contenuto dinamico nel componente figlio.</li>
            <li><span class="font-mono">emit</span>: il componente figlio comunica eventi al genitore.</li>
            <li>Esempi sia in <span class="font-mono">.vue</span> che <span class="font-mono">TSX</span> per mostrare differenze sintattiche.</li>
          </ul>
        </div>
      </div>
    </v-card>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import ExamplePropsEmitSlot from '../components/ExamplePropsEmitSlot.vue'
import ExampleTsx from '../components/ExampleTsx.tsx'

/**
 * @param nessuno
 * @returns {Ref<string>} vueEmitMsg - messaggio ricevuto da emit Vue
 * @description Messaggio reattivo per mostrare l'evento ricevuto dal componente Vue
 */
const vueEmitMsg = ref('')

/**
 * @param {string} payload - valore passato dall'emit
 * @returns void
 * @description Gestisce l'evento customClick dal componente Vue, aggiorna il messaggio
 */
function onVueEmit(payload: string): void {
  vueEmitMsg.value = `Evento ricevuto da Vue: ${payload}`
  console.log('Evento customClick Vue:', payload)
}

/**
 * @param nessuno
 * @returns {Ref<string>} tsxEmitMsg - messaggio ricevuto da emit TSX
 * @description Messaggio reattivo per mostrare l'evento ricevuto dal componente TSX
 */
const tsxEmitMsg = ref('')

/**
 * @param {string} payload - valore passato dall'emit
 * @returns void
 * @description Gestisce l'evento customClick dal componente TSX, aggiorna il messaggio
 */
function onTsxEmit(payload: string): void {
  tsxEmitMsg.value = `Evento ricevuto da TSX: ${payload}`
  console.log('Evento customClick TSX:', payload)
}
</script>
