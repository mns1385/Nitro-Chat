<script setup lang="ts">
import {ref} from 'vue'
import AppStep from '~/components/auth/sign-up/AppStep.vue';
import stepLang from '~/components/auth/sign-up/stepLang.vue';
import stepEmail from '~/components/auth/sign-up/stepEmail.vue';
import stepCode from '~/components/auth/sign-up/stepCode.vue';
import stepProfile from '~/components/auth/sign-up/stepProfile.vue';
import stepPassword from '~/components/auth/sign-up/stepPassword.vue';
import { useSignupStore } from '~/stores/auth/signup';



const steps = ref([stepLang, stepEmail, stepCode, stepProfile, stepPassword])

const signupStore = useSignupStore()

const handlePopState = () => {
    signupStore.step = 1
}

window.addEventListener('popstate', handlePopState)
</script>

<template>
    <div class="min-h-dvh w-full flex items-center justify-center p-1">
        <div class="max-w-lg w-full border border-gray-500 bg-white/30 backdrop-blur-sm rounded-3xl overflow-hidden">
            
            <!--Header-->
            <div class="bg-black/60 backdrop-blur-sm border border-b border-gray-500">
                <h1 class="text-center text-white text-xl font-bold bg-gradient-to-br from-green-700 to-blue-500 p-2">
                    {{ $t('signup.signup') }}
                </h1>
                <AppStep :step="signupStore.step"/>
            </div>

            <!--Steps-->
            <div class="relative flex items-center justify-center w-full h-[500px]">
                <component :is="steps[signupStore.step - 1]"/>
            </div>
        </div>
    </div>
</template>