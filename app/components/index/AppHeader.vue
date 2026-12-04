<script setup lang="ts">
import {UserCircle, SendHorizonal} from 'lucide-vue-next'
import AppButton from '~/components/global/AppButton.vue'
import AppSetLang from '~/components/global/AppSetLang.vue';

</script>

<template>
    <div class="flex w-full items-center justify-between py-3 bg-white/20 backdrop-blur-sm px-4 lg:px-8 md:px-6 border-b border-blue-600 shadow-sm shadow-blue-500">
            
        <!--Name App-->
        <div class="flex items-center justify-between gap-2">
            <SendHorizonal class="w-7 h-7 text-blue-500 -rotate-[30deg]"/>
            <p class="text-blue-500 text-xl font-bold">
                {{ $t('name') }}
            </p>
        </div>

            
        <div class="flex items-center justify-between gap-2">
            <AppSetLang width="100px" maxWidth="auto" label=""/>

            <NuxtLink to="/auth/login">
                <AppButton type="next" size="md" :value="$t('button.login')" maxWidth="auto" width="full"
                class="hidden sm:flex">
                    <template #slot-1>
                        <UserCircle/>
                    </template>
                </AppButton>
            </NuxtLink>
            
            <!--mobile login-->
            <AppButton type="next" size="md" value="" maxWidth="auto" width="full" 
            class="felx sm:hidden">
                <template #slot-1>
                    <UserCircle/>
                </template>
            </AppButton>
        </div>
    </div>
</template>