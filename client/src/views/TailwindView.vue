<template>
  <section class="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] bg-gradient-to-br from-blue-100 via-indigo-100 to-cyan-200">
    <v-card class="w-full max-w-2xl my-10 rounded-3xl shadow-2xl p-0 border-2 border-blue-400 flex flex-col" elevation="12">
      <div class="px-8 pt-8 pb-4">
        <h2 class="text-3xl font-extrabold text-blue-900 mb-2">Stilizzazione con TailwindCSS</h2>
        <p class="text-base text-gray-700 mb-6">
          TailwindCSS è un framework CSS utility-first. Permette di stilizzare l'app usando classi direttamente nel markup.<br>
          Qui sotto trovi un esempio dal vivo di una card e un bottone stilizzati con Tailwind.
        </p>
        <div class="flex flex-col gap-8 items-center w-full">
          <!-- Card base con badge -->
          <div class="bg-white rounded-xl shadow-xl p-6 flex flex-col items-center gap-4 border border-blue-200 w-full max-w-md">
            <span class="text-lg font-bold text-blue-700">Card con Badge</span>
            <span class="inline-block px-3 py-1 rounded-full bg-gradient-to-r from-blue-400 via-indigo-400 to-cyan-400 text-white font-semibold text-sm shadow">Badge Gradient</span>
            <button class="px-4 py-2 !bg-blue-600 text-white rounded hover:!bg-red-700 font-bold transition-all duration-300 shadow-lg">Bottone Tailwind</button>
          </div>

          <!-- Alert animato -->
          <div class="w-full max-w-md flex flex-row items-center gap-4 bg-gradient-to-r from-green-200 via-green-400 to-green-600 border border-green-400 rounded-xl p-4 shadow animate-pulse">
            <span class="text-green-900 font-bold">Alert animato con gradient</span>
            <span class="ml-auto px-2 py-1 rounded bg-green-700 text-white text-xs font-bold">Nuovo</span>
          </div>

          <!-- Bottone animato con effetto scale -->
          <button class="px-6 py-3 rounded-xl font-bold text-lg !bg-indigo-600 text-white shadow-lg border border-indigo-300 hover:scale-110 hover:bg-indigo-700 transition-transform duration-200">
            Bottone Animato
          </button>

          <!-- Flex responsive con card colorate -->
          <div class="flex flex-wrap gap-6 justify-center w-full mt-4">
            <div class="flex flex-col items-center justify-center w-48 h-32 rounded-xl shadow-lg border border-cyan-300 bg-cyan-100 text-cyan-900 font-semibold text-lg">
              Card Cyan
            </div>
            <div class="flex flex-col items-center justify-center w-48 h-32 rounded-xl shadow-lg border border-pink-300 bg-pink-100 text-pink-900 font-semibold text-lg">
              Card Pink
            </div>
            <div class="flex flex-col items-center justify-center w-48 h-32 rounded-xl shadow-lg border border-yellow-300 bg-yellow-100 text-yellow-900 font-semibold text-lg">
              Card Yellow
            </div>
          </div>

          <!-- Esempio di testo responsive -->
          <div class="w-full max-w-md mt-6">
            <span class="block text-base md:text-lg lg:text-2xl font-bold text-blue-800">Testo responsive: cambia dimensione in base allo schermo</span>
          </div>
        </div>
        <div class="mt-6 text-sm text-gray-600">
          <strong>Come funziona:</strong> <br>
          Le utility class come <span class="font-mono">bg-blue-600</span>, <span class="font-mono">rounded</span> e <span class="font-mono">shadow</span> si combinano per creare design personalizzati in modo rapido.
        </div>
      </div>
    </v-card>
  </section>
</template>

<script setup lang="ts">
// No script needed for static Tailwind demo
</script>
