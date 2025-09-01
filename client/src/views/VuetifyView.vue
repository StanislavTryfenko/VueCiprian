<template>
  <section class="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] bg-gradient-to-br from-blue-100 via-indigo-100 to-cyan-200">
      <v-card class="w-full max-w-2xl rounded-3xl shadow-2xl p-0 border-2 border-blue-400 flex flex-col" elevation="12">
      <div class="px-8 pt-8 pb-4">
        <h2 class="text-3xl font-extrabold text-blue-900 mb-2">Componenti UI con Vuetify</h2>
        <p class="text-base text-gray-700 mb-6">
          Vuetify è una libreria UI molto popolare per Vue. Fornisce componenti pronti, accessibili e belli.<br>
          Qui sotto trovi un esempio dal vivo di un bottone e un alert Vuetify.
        </p>
        <div class="flex flex-col gap-4 items-center">
          <v-alert type="success" class="w-full font-semibold" border="start" color="green" elevation="2" transition="fade-transition">
            This is a Vuetify Alert!
          </v-alert>
          <v-btn color="success" class="px-6 py-2 rounded-xl font-bold text-lg shadow" @click="showMessage = !showMessage">
            Toggle Message
          </v-btn>
          <transition name="fade">
            <div v-if="showMessage" class="mt-2 text-green-700 font-bold">Vuetify Button Clicked!</div>
          </transition>
        </div>
        <div class="mt-6 text-sm text-gray-600">
          <strong>Come funziona:</strong> <br>
          Usa componenti Vuetify come <span class="font-mono">v-btn</span> e <span class="font-mono">v-alert</span> per UI coerente e accessibile.
        </div>
      </div>
    </v-card>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const showMessage = ref(false)
</script>

<style>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.5s;
}
.fade-enter, .fade-leave-to {
  opacity: 0;
}
</style>
