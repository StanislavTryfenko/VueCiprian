<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import { onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

/**
 * Redirect automatico su LandingView se si è sulla root
 * @param nessuno
 * @returns void
 * @description Migliora la UX portando sempre l'utente sulla landing didattica
 */
onMounted(() => {
  if (route.path === '/') {
    router.replace('/landing')
  }
})

/**
 * Array delle rotte tutorial per la barra di navigazione
 * @param nessuno
 * @returns {Array<{path: string, label: string}>} - array di rotte
 * @description Usato per generare i link tutorial in modo scalabile e DRY
 */

</script>

<template>
  <!-- Header minimale: solo logo e titolo -->
  <header class="flex  flex-row items-center justify-between h-20 px-8 py-4 bg-white shadow-lg border-b border-blue-200">
    <div class="flex flex-row items-center gap-4">
      <img alt="Vue logo" src="@/assets/logo.svg" width="48" height="48" class="rounded mr-4" />
      <span class="text-2xl font-bold text-blue-700">VueCiprian</span>
    </div>
    <!-- Bottone per tornare sempre alla landing -->
    <RouterLink to="/landing" class="px-5 py-2 rounded-xl font-bold text-lg transition border-2 border-blue-900 bg-gradient-to-r from-blue-700 via-blue-600 to-blue-800 text-white hover:from-blue-900 hover:to-blue-900 hover:border-blue-700 shadow-xl drop-shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-400">
      Vai alla Landing
    </RouterLink>
  </header>
  <main class="flex flex-col items-center justify-start">
    <RouterView />
  </main>
</template>

