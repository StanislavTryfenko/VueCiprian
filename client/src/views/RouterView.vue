<template>
  <section class="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] bg-gradient-to-br from-purple-100 via-blue-100 to-cyan-200">
    <v-card class="w-full max-w-2xl rounded-3xl shadow-2xl p-0 border-2 border-purple-400 flex flex-col" elevation="12">
      <div class="px-8 pt-8 pb-4">
        <h2 class="text-3xl font-extrabold text-purple-900 mb-2">Navigazione (Vue Router)</h2>
        <p class="text-base text-gray-700 mb-6">
          Vue Router permette di navigare tra le pagine dell'app. Puoi usare <span class="font-mono">RouterLink</span> per la navigazione e <span class="font-mono">RouterView</span> per mostrare la pagina corrente.<br>
          Prova a cliccare sui link qui sotto per navigare tra le sezioni del tutorial.
        </p>
        <div class="flex flex-col gap-4 items-center">
          <RouterLink to="/" class="px-4 py-2 !bg-purple-600 text-white rounded !hover:bg-purple-700 font-bold">Home</RouterLink>
          <RouterLink to="/pinia" class="px-4 py-2 !bg-green-600 text-white rounded !hover:bg-green-700 font-bold">Pinia Example</RouterLink>
          <RouterLink to="/vuetify" class="px-4 py-2 !bg-blue-600 text-white rounded !hover:bg-blue-700 font-bold">Vuetify Example</RouterLink>
        </div>
        <div class="mt-6 text-sm text-gray-600">
          <strong>Come funziona:</strong> <br>
          <span class="font-mono">RouterLink</span> crea i link di navigazione. <span class="font-mono">RouterView</span> mostra la pagina corrispondente.
        </div>
      </div>
    </v-card>
  </section>
</template>

<script setup lang="ts">
// No script needed for static router demo
</script>
