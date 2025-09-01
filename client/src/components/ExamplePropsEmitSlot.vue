<template>
  <v-card>
    <v-card-title>{{ title }}</v-card-title>
    <v-card-text>
      <!-- Slot per contenuto custom -->
      <slot />
    </v-card-text>
    <v-card-actions>
      <v-btn @click="handleClick">Invia Evento</v-btn>
    </v-card-actions>
  </v-card>
</template>

<script lang="ts" setup>
// Props tipizzate
defineProps<{
  title: string
}>()

// Emit tipizzato
const emit = defineEmits<{
  (e: 'customClick', payload: string): void
}>()

function handleClick() {
  emit('customClick', 'Cliccato!')
}
</script>