import { defineComponent } from 'vue'

/**
 * @component ExampleTsx
 * @param {string} title - Titolo visualizzato nel card
 * @param {function} customClick - Evento emesso al click del bottone
 * @returns {JSX.Element} Card Vuetify con titolo, slot e bottone
 * @description
 * Componente didattico TSX che mostra l'uso di props tipizzate, slot, emit e layout desktop-first con Tailwind e Vuetify.
 */
export default defineComponent({
  name: 'ExampleTsx',
  props: {
    title: {
      type: String,
      required: true
    }
  },
  emits: ['customClick'],
  setup(props, { emit, slots }) {
    /**
     * @function handleClick
     * @param none
     * @returns void
     * @description
     * Emette l'evento customClick con payload statico.
     */
    function handleClick(): void {
      emit('customClick', 'Cliccato!')
      console.log('Evento customClick emesso da ExampleTsx')
    }

    return () => (
      <div class="flex flex-col items-center justify-center w-full">
        <v-card class="w-1/2 p-8">
          <v-card-title>{props.title}</v-card-title>
          <v-card-text>{slots.default?.()}</v-card-text>
          <v-card-actions>
            <v-btn color="primary" onClick={handleClick}>Invia Evento</v-btn>
          </v-card-actions>
        </v-card>
      </div>
    )
  }
})