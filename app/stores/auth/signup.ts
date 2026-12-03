import {defineStore} from 'pinia'
import {ref} from 'vue'

export const useSignupStore = defineStore('signupStore', () => {
    const step = ref(1)

    const nextStep = () => {
        step.value++
    }

    const backStep = () => {
        step.value--
    }

    return {
        step,
        nextStep,
        backStep
    }
})