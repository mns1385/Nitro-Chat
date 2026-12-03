<script setup lang="ts">
import AppStep from '~/components/auth/sign-up/AppStep.vue';

const step = ref(1)
</script>

<template>
    <div class="min-h-dvh w-full flex items-center justify-center p-2">
        <div class="max-w-md w-full border border-gray-500 bg-white/10 backdrop-blur-sm rounded-3xl overflow-hidden">
            <div class="bg-white/20 backdrop-blur-sm border border-b border-gray-500">
                <h1 class="text-center text-white text-xl font-bold bg-gradient-to-br from-green-700 to-blue-500 p-2">
                    {{ $t('signup.signup') }}
                </h1>
                <AppStep :step="step"/>
            </div>
        </div>
    </div>
</template>