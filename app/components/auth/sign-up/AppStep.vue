<script setup lang="ts">
const props = defineProps<{
    step: number
}>()

const steps = [
    $t('signup.setLang'),
    $t('signup.enterEmail'),
    $t('signup.verifyCode'),
    $t('signup.setProfile'),
    $t('signup.setPass')
]
</script>

<template>
    <div class="flex items-center justify-center gap-1 p-3">
        <div class="w-[10px] h-[10px] bg-green-500 rounded-full"></div>
        <div class="w-[20px] h-[2px] rounded-full" :class="step > 1? 'bg-green-500': 'bg-gray-500'"></div>
        <div class="w-[10px] h-[10px] rounded-full" :class="step > 1? 'bg-green-500': 'bg-gray-500'"></div>
        <div class="w-[20px] h-[2px] rounded-full" :class="step > 2? 'bg-green-500': 'bg-gray-500'"></div>
        <div class="w-[10px] h-[10px] rounded-full" :class="step > 2? 'bg-green-500': 'bg-gray-500'"></div>
        <div class="w-[20px] h-[2px] rounded-full" :class="step > 3? 'bg-green-500': 'bg-gray-500'"></div>
        <div class="w-[10px] h-[10px] rounded-full" :class="step > 3? 'bg-green-500': 'bg-gray-500'"></div>
        <div class="w-[20px] h-[2px] rounded-full" :class="step > 4? 'bg-green-500': 'bg-gray-500'"></div>
        <div class="w-[10px] h-[10px] rounded-full" :class="step > 4? 'bg-green-500': 'bg-gray-500'"></div>
        <div class="w-[20px] h-[2px] rounded-full" :class="step > 5? 'bg-green-500': 'bg-gray-500'"></div>
        <div class="w-[10px] h-[10px] rounded-full" :class="step > 5? 'bg-green-500': 'bg-gray-500'"></div>
    </div>
    <div class="text-center text-green-500 text-md font-bold pb-1">
        {{ steps[step - 1] }}
    </div>
</template>