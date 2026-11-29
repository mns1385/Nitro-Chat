<script setup lang="ts">
import {Sparkles} from 'lucide-vue-next'

const numGpj = ref(6)
const count = ref(1)

function myMethod() {
    count.value++
    count.value = (count.value % (numGpj.value + 1))
    count.value = count.value == 0? 1: count.value
}

let timer: ReturnType<typeof setInterval> | null = null

onMounted(() => {
    timer = setInterval(() => {
        myMethod()
    }, 4000)
})

onUnmounted(() => {
    if (timer) {
        clearInterval(timer)
        timer = null
    }
})
</script>

<template>
    <div class="w-full text-center sm:w-[500px] md:w-[700px] lg:w-[900px] h-auto bg-white/20 backdrop-blur-sm mx-auto rounded-xl border-2 border-gray-500 p-2">    
        <div class="flex items-center justify-center h-[250px] w-full md:h-[300px] lg:h-[400px] bg-white/30 rounded-xl">
            <Sparkles class="size-100 text-white"/>
        </div>
        <div class="p-2 flex items-center justify-center gap-3">
            <div v-for="i in numGpj"
            class="w-[7px] h-[7px] rounded-full transition" 
            :class="[count == i? 'bg-blue-500': 'bg-gray-600']">

            </div>
        </div>
    </div>
</template>