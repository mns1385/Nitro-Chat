<script setup lang="ts">
import AppStep from '~/components/auth/sign-up/AppStep.vue';

const step = ref(1)
</script>

<template>
    <div class="min-h-dvh w-full flex items-center justify-center p-1">
        <div class="max-w-lg w-full border border-gray-500 bg-white/10 backdrop-blur-sm rounded-3xl overflow-hidden">
            
            <!--Header-->
            <div class="bg-black/50 backdrop-blur-sm border border-b border-gray-500">
                <h1 class="text-center text-white text-xl font-bold bg-gradient-to-br from-green-700 to-blue-500 p-2">
                    {{ $t('signup.signup') }}
                </h1>
                <AppStep :step="step"/>
            </div>

            <!--Steps-->
            <div>
                <button @click="step++" class="bg-gray-500">click</button>
            </div>
        </div>
    </div>
</template>