<template>
  <section class="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] bg-gradient-to-br from-green-100 via-blue-100 to-indigo-200">
    <v-card class="w-full max-w-2xl rounded-3xl shadow-2xl p-0 border-2 border-green-400 flex flex-col" elevation="12">
      <div class="px-8 pt-8 pb-4">
        <h2 class="text-3xl font-extrabold text-green-900 mb-2">Gestione Stato Globale (Pinia)</h2>
        <p class="text-base text-gray-700 mb-6">
          Pinia è la libreria consigliata per la gestione dello stato globale in Vue 3. Permette di condividere lo stato tra i componenti.<br>
          Prova ad aumentare il counter qui sotto: il valore è globale e accessibile da ogni pagina.
        </p>
        <div class="flex flex-col gap-4 items-center">
          <span class="text-lg text-green-700">Counter Globale:</span>
          <div class="flex flex-row gap-4 items-center">
            <button class="px-4 py-2 !bg-green-600 text-white rounded !hover:bg-green-700 font-bold" @click="counter.increment">+</button>
            <span class="text-2xl font-bold text-green-900">{{ counter.count }}</span>
            <button class="px-4 py-2 !bg-green-600 text-white rounded !hover:bg-green-700 font-bold" @click="counter.decrement">-</button>
          </div>
        </div>
        <div class="mt-6 text-sm text-gray-600">
          <strong>Come funziona:</strong> <br>
          Lo store <span class="font-mono">useCounterStore</span> di Pinia contiene il valore del counter. Qualsiasi componente può leggerlo o aggiornarlo.
        </div>
      </div>
    </v-card>
  </section>
</template>

<script setup lang="ts">
import { useCounterStore } from '../stores/counter'
const counter = useCounterStore()
</script>
