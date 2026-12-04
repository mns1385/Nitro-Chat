<script setup lang="ts">
import { useSignupStore } from '~/stores/auth/signup';
import { ArrowLeft } from 'lucide-vue-next';
import setLang from '~/components/global/setLang.vue';

const signupStore = useSignupStore()
</script>

<template>
    <div class="w-full p-10">
        <setLang class="mb-20"/>
        <AppInput :label="$t('signup.email')"/>
    </div>

    <div class="absolute bottom-0 p-5 flex items-center justify-between w-full">
        <AppButton :value="$t('button.cancle')" type="cancle" size="md" @click="navigateTo('/')">
            <ArrowLeft/>
        </AppButton>
        <AppButton :value="$t('signup.sendCode')" type="confirm" size="md">
            
        </AppButton>
    </div>
</template>