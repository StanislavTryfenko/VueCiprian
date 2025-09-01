<template>
  <section class="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] bg-gradient-to-br from-blue-100 via-indigo-100 to-cyan-200">
    <v-card class="w-full max-w-2xl rounded-3xl shadow-2xl p-0 border-2 border-blue-400 flex flex-col" elevation="12">
      <div class="px-8 pt-8 pb-4">
        <h2 class="text-3xl font-extrabold text-blue-900 mb-2">Value vs v-model</h2>
        <p class="text-base text-gray-700 mb-6">
          Vue supporta sia <span class="font-mono">value</span> (props down, events up) che <span class="font-mono">v-model</span> (two-way binding).<br>
          Prova i due input qui sotto e osserva come si comportano.
        </p>
        <ValueVsVModelDemo :valueProp="inputValue" @update:valueProp="inputValue = $event" />
        <div class="mt-6 text-sm text-gray-600">
          <strong>Come funziona:</strong> <br>
          <span class="text-blue-600">:value</span> è one-way, devi emettere <span class="text-blue-600">@input</span> per aggiornare il parent.<br>
          <span class="text-green-600">v-model</span> è two-way, più semplice per i form ma meno esplicito.<br>
          <strong>Consiglio:</strong> Usa <span class="font-mono">value</span> per componenti controllati, <span class="font-mono">v-model</span> per form veloci.
        </div>
      </div>
    </v-card>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import ValueVsVModelDemo from '../components/ValueVsVModelDemo.vue'
const inputValue = ref('')
</script>
