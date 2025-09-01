import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', {
  state: () => ({
    count: 0
  }),
  actions: {
    /**
     * @function increment
     * @param none
     * @returns void
     * @description
     * Increases the global counter value.
     */
    increment() {
      this.count++
      console.log('Counter incremented, new value:', this.count)
    },
    /**
     * @function decrement
     * @param none
     * @returns void
     * @description
     * Decreases the global counter value, but never below zero.
     */
    decrement() {
      if (this.count > 0) {
        this.count--
        console.log('Counter decremented, new value:', this.count)
      } else {
        console.warn('Counter is already at zero, cannot decrement further.')
      }
    }
  }
})
