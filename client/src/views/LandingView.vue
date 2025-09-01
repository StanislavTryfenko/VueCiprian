<template>
  <section class="flex flex-col items-center justify-center min-h-[calc(100vh-80px)]  bg-gradient-to-br from-blue-400 via-indigo-200 to-cyan-300">
    <v-card class="w-full max-w-2xl my-10 rounded-3xl shadow-2xl border-2 border-blue-500 flex flex-col" elevation="12">
      <div class="px-8 pt-8 pb-4">
        
        <h1 class="text-4xl font-extrabold text-blue-900 drop-shadow mb-4">Tutorial Vue 3</h1>
        <p class="text-lg text-gray-700 mb-6">
          Benvenuto! Questo sito è un tutorial pratico su Vue 3, TailwindCSS, Pinia, Vue Router e Vuetify.<br>
          Ogni sezione qui sotto è interattiva, chiara e contiene spiegazioni e codice dal vivo.
        </p>

          <div class="flex flex-wrap gap-6 justify-center items-center mt-4">
            <!-- v-for sulle rotte tutorial, visualizzazione a colonne -->
            <RouterLink
              v-for="route in tutorialRoutes"
              :key="route.path"
              :to="route.path"
              class="flex flex-col items-center justify-center w-56 h-24 px-6 py-4 rounded-xl shadow-lg border border-blue-300 bg-white text-blue-700 font-semibold text-lg hover:bg-blue-100 hover:text-blue-900 transition"
            >
              {{ route.label }}
            </RouterLink>
          </div>
      </div>
    </v-card>
  </section>
</template>

<script setup lang="ts">
/**
 * Array delle rotte tutorial per la landing
 * @param nessuno
 * @returns {Array<{path: string, label: string}>} - array di rotte
 * @description Usato per generare i link tutorial in modo scalabile e DRY
 */
const tutorialRoutes = [
  { path: '/vue-basics', label: 'Vue: Concetti Base' },
  { path: '/components-props', label: 'Componenti, Props, Slot, Emit' },
  { path: '/pinia', label: 'Pinia: Stato Globale' },
  { path: '/router', label: 'Vue Router: Navigazione' },
  { path: '/tailwind', label: 'TailwindCSS: Stili' },
  { path: '/vuetify', label: 'Vuetify: UI' },
  { path: '/value-vmodel', label: 'Value vs v-model' },
  { path: '/lifecycle', label: 'Lifecycle Hooks' },
  { path: '/advanced', label: 'Pattern Avanzati' },
  { path: '/lazy', label: 'Rotta Lazy Loaded' },
  { path: '/admin-dashboard', label: 'Admin Dashboard' }
]
</script>
