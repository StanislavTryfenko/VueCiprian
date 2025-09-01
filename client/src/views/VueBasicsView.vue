<template>
  <section class="flex flex-col items-center justify-center min-h-[calc(100vh-20px)] bg-gradient-to-br from-indigo-100 to-blue-200">
    <v-card class="w-full max-w-2xl rounded-3xl shadow-2xl p-0 border-2 border-indigo-400 flex flex-col" elevation="12">
      <div class="px-8 pt-8 pb-4">
        <h2 class="text-3xl font-extrabold text-indigo-900 mb-2">Concetti Base di Vue</h2>
        <p class="text-base text-gray-700 mb-6">
          Vue è un framework JavaScript progressivo per costruire interfacce utente. È semplice, versatile e performante.<br>
          Qui sotto trovi un esempio di counter reattivo usando la Composition API.
        </p>
        <div class="flex flex-col gap-4 items-center">
          <span class="text-lg text-blue-700">Counter Reattivo:</span>
          <div class="flex flex-row gap-4 items-center">
            <!-- Bottone per decrementare il counter -->
            <button class="px-4 py-2 !bg-blue-600 text-white rounded hover:!bg-blue-700 font-bold shadow" @click="count--">-</button>
            <span class="text-2xl font-bold text-blue-900">{{ count }}</span>
            <!-- Bottone per incrementare il counter -->
            <button class="px-4 py-2 !bg-blue-600 text-white rounded hover:!bg-blue-700 font-bold shadow" @click="count++">+</button>
          </div>

          <!-- Esempio v-if: mostra un messaggio se il counter è pari -->
          <div v-if="count % 2 === 0" class="mt-2 text-green-700 font-semibold">
            Il valore del counter è <span class="font-bold">pari</span>!
          </div>
          <div v-else class="mt-2 text-red-700 font-semibold">
            Il valore del counter è <span class="font-bold">dispari</span>!
          </div>

          <!-- Esempio v-for: mostra una lista di quadratini pari al valore del counter -->
          <div v-if="count > 0" class="flex flex-row gap-2 mt-4">
            <span v-for="n in count" :key="n" class="w-6 h-6 flex items-center justify-center rounded bg-blue-300 text-blue-900 font-bold shadow">
              {{ n }}
            </span>
          </div>
          <!-- Esempio di rendering condizionale: mostra un messaggio speciale se il counter è multiplo di 5 -->
          <div v-if="count > 0 && count % 5 === 0" class="mt-2 text-yellow-700 font-bold">
            Complimenti! Il counter è multiplo di 5 🎉
          </div>
        </div>
        <div class="mt-6 text-sm text-gray-600">
          <strong>Come funziona:</strong> <br>
          La funzione <span class="font-mono">ref</span> crea un valore reattivo. Quando clicchi sui bottoni, il valore si aggiorna e l'interfaccia si aggiorna automaticamente.<br>
          <span class="block mt-2 text-red-600 font-semibold">Attenzione: cambiando pagina il counter si azzera perché è locale a questa pagina!</span>
        </div>
      </div>
    </v-card>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const count = ref(0)
</script>
