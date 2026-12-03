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
        <div v-for="(i, index) in steps" :key="index+1"
        class="flex items-center justify-center gap-1">
            <div v-if="index+1 > 1"
            class="w-[25px] h-[2px] rounded-full" 
            :class="step > index? 'bg-green-500': 'bg-gray-500'"></div>
        
            <div :class="['rounded-full text-white text-center text-sm transition-all',
                step == index+1? 'w-[20px] h-[20px]': 'w-[10px] h-[10px]',
                step >= index+1? 'bg-green-500': 'bg-gray-500'
            ]">
                {{ step == index+1? step: '' }}
            </div>
        </div>
    </div>
    <div class="text-center text-green-500 text-md font-bold pb-1">
        {{ steps[step - 1] }}
    </div>
</template>