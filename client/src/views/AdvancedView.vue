<template>
  <section class="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] bg-gradient-to-br from-blue-100 via-indigo-100 to-cyan-200">
    <v-card class="w-full max-w-2xl rounded-3xl shadow-2xl p-0 border-2 border-blue-400 flex flex-col" elevation="12">
      <div class="px-8 pt-8 pb-4">
        <h2 class="text-3xl font-extrabold text-blue-900 mb-2">Pattern Avanzati</h2>
        <p class="text-base text-gray-700 mb-6">
          Vue supporta pattern avanzati come composables, componenti dinamici e componenti asincroni.<br>
          Qui sotto trovi un esempio di composable e una demo di componente dinamico.
        </p>
        <div class="flex flex-col gap-4 items-center">
          <ComposableDemo />
          <DynamicDemo />
        </div>
        <div class="mt-6 text-sm text-gray-600">
          <strong>Come funziona:</strong> <br>
          I composable permettono di riutilizzare la logica tra componenti. I componenti dinamici permettono di cambiare componente a runtime.
        </div>
      </div>
    </v-card>
  </section>
</template>

<script setup lang="ts">
import ComposableDemo from '../components/ComposableDemo.vue'
import DynamicDemo from '../components/DynamicDemo.vue'
</script>
