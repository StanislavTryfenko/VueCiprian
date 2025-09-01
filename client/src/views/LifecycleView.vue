<template>
  <section class="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] bg-gradient-to-br from-blue-100 via-indigo-100 to-cyan-200">
    <v-card class="w-full max-w-2xl rounded-3xl shadow-2xl p-0 border-2 border-blue-400 flex flex-col" elevation="12">
      <div class="px-8 pt-8 pb-4">
        <h2 class="text-3xl font-extrabold text-blue-900 mb-2">Lifecycle Hooks (Cicli di Vita)</h2>
        <p class="text-base text-gray-700 mb-6">
          I lifecycle hooks di Vue ti permettono di eseguire codice in momenti specifici della vita di un componente.<br>
          Qui sotto trovi un esempio dal vivo in TSX e una spiegazione di ogni hook.
        </p>
        <LifecycleDemoTsx />
        <div class="mt-6 text-sm text-gray-600">
          <strong>Come funziona:</strong> <br>
          <span class="font-mono">onMounted</span> viene eseguito quando il componente viene aggiunto al DOM.<br>
          <span class="font-mono">onUpdated</span> viene eseguito dopo gli aggiornamenti reattivi.<br>
          <span class="font-mono">onUnmounted</span> viene eseguito prima che il componente venga distrutto.<br>
          <span class="font-mono">watch</span> ti permette di reagire ai cambiamenti dei dati reattivi.
        </div>
      </div>
    </v-card>
  </section>
</template>

<script setup lang="ts">
import LifecycleDemoTsx from '../components/LifecycleDemoTsx'
</script>
