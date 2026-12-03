<script setup lang="ts">
import { useSignupStore } from '~/stores/auth/signup';
import { ArrowLeft } from 'lucide-vue-next';

const signupStore = useSignupStore()
</script>

<template>
    <div class="w-full p-10">
        <AppInput :label="$t('signup.email')"/>
    </div>

    <div class="absolute bottom-0 p-5 flex items-center justify-between w-full">
        <AppButton :value="$t('button.back')" type="cancle" size="md" @click="signupStore.backStep()">
            <ArrowLeft/>
        </AppButton>
        <AppButton :value="$t('signup.sendCode')" type="confirm" size="md">
            
        </AppButton>
    </div>
</template>