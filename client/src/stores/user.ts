import { defineStore } from 'pinia'

/**
 * @function useUserStore
 * @returns {object} Store utente con stato e azioni
 * @description
 * Store globale per la gestione utente (esempio didattico).
 */
export const useUserStore = defineStore('user', {
  state: () => ({
    id: null as string | null,
    name: '',
    isLogged: false,
  }),
  actions: {
    /**
     * @param {string} id - id utente
     * @param {string} name - nome utente
     * @returns {void}
     * @description
     * Effettua login utente e aggiorna stato.
     */
    login(id: string, name: string) {
      this.id = id
      this.name = name
      this.isLogged = true
      console.log('User logged in:', id, name)
    },
    /**
     * @returns {void}
     * @description
     * Effettua logout utente e resetta stato.
     */
    logout() {
      this.id = null
      this.name = ''
      this.isLogged = false
      console.log('User logged out')
    },
  },
})