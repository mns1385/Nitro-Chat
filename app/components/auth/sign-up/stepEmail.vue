<script setup lang="ts">
import { useSignupStore } from '~/stores/auth/signup';
import { ArrowLeft, Loader } from 'lucide-vue-next';
import AppSetLang from '~/components/global/AppSetLang.vue';

const signupStore = useSignupStore()

const isLoading = ref(false)
</script>

<template>
    <div class="w-full p-10">
        <AppSetLang class="mb-20"/>
        <AppInput :label="$t('signup.email')"/>
    </div>

    <div class="absolute bottom-0 p-5 flex items-center justify-between w-full gap-5">
        <AppButton :value="$t('button.cancle')" type="cancle" size="md" @click="navigateTo('/')" maxWidth="full" width="full">
            <ArrowLeft/>
        </AppButton>
        <AppButton :value="isLoading? $t('signup.sending'): $t('signup.sendCode')" type="confirm" size="md" maxWidth="full" width="full"
        @click="isLoading = !isLoading">
            <Loader v-if="isLoading" class="animate-spin"/>
        </AppButton>
    </div>
</template>