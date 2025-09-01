<template>
    <section class="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] bg-gradient-to-br from-yellow-100 via-pink-100 to-purple-200">
    <v-card class="w-full max-w-2xl rounded-3xl shadow-2xl p-0 border-2 border-yellow-400 flex flex-col" elevation="12">
      <div class="px-8 pt-8 pb-4">
        <h2 class="text-3xl font-extrabold text-yellow-900 mb-2">Esempio di Rotta Lazy Loaded</h2>
        <p class="text-base text-gray-700 mb-6">
          Questa pagina viene caricata solo quando visiti la rotta, grazie al lazy loading di Vue Router.<br>
          Il lazy loading aiuta a ridurre la dimensione iniziale del bundle e velocizza l'app.
        </p>
        <div class="flex flex-col gap-4 items-center">
          <span class="text-lg font-bold text-yellow-700">This view was loaded lazily!</span>
        </div>
        <div class="mt-6 text-sm text-gray-600">
          <strong>Come funziona:</strong> <br>
          La rotta usa <span class="font-mono">component: () =&gt; import('...')</span> per caricare questa pagina solo quando serve.
        </div>
      </div>
    </v-card>
  </section>
</template>

<script setup lang="ts">
// No script needed for static lazy loaded demo
</script>
