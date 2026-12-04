<script setup lang="ts">
import { useSignupStore } from '~/stores/auth/signup';
import { ArrowLeft, Loader } from 'lucide-vue-next';
import AppSetLang from '~/components/global/AppSetLang.vue';

const signupStore = useSignupStore()

const isLoading = ref(false)
</script>

<template>
    <div class="w-full p-10">
        <AppSetLang width="full" maxWidth="md" :label="$t('signup.setLang')" class="mb-10"/>
        <AppInput :label="$t('signup.email')"/>

        <!--Messages error and succes-->
        <div class="w-full h-[200px] mt-10">

        </div>
    </div>

    <div class="absolute bottom-0 p-5 flex items-center justify-between w-full gap-5" dir="ltr">
        <AppButton :value="$t('button.cancle')" type="cancle" size="md" @click="navigateTo('/')" maxWidth="full" width="full">
            <template #slot-1>
                <ArrowLeft/>
            </template>
        </AppButton>
        <AppButton :value="isLoading? $t('signup.sending'): $t('signup.sendCode')" type="confirm" size="md" maxWidth="full" width="full"
        @click="isLoading = !isLoading">
            <template #slot-1>
                <Loader v-if="isLoading" class="animate-spin"/>
            </template>
        </AppButton>
    </div>
</template>