<script setup lang="ts">
import AppHeader from '~/components/index/AppHeader.vue';
import AppView from '~/components/index/AppView.vue';
import AppButton from '~/components/global/AppButton.vue';
import {ArrowBigRight} from 'lucide-vue-next'
import AppCart from '~/components/index/AppCart.vue';
</script>

<template>
    <div class="min-h-screan w-full">
        <!--Header-->
        <AppHeader/>

        <!--title-->
        <div class="my-5 mx-auto p-3 rounded-xl max-w-md w-auto">
            <p class="text-center text-md text-gray-200">
                <span class="text-4xl font-bold text-white">
                    {{ $t('index.welcome') }}
                </span>
                <br><br>
                {{ $t('index.title') }}
                <br><br>
                <span class="text-gray-400 text-md">
                    {{ $t('index.title2') }}
                </span>
            </p>
        </div>

        <div class="mx-auto max-w-md w-full mb-20" dir="ltr">
            <p class="text-center text-white text-xl mb-5">
                {{ $t('index.title3') }}
            </p>
            <div class="flex items-center justify-center gap-2 max-w-sm px-5 mx-auto">
                <div class="text-center text-blue-600 mr-10 text-bold text-xl py-1 px-2 bg-white rounded-xl">
                    {{ $t('index.start') }}
                </div>
                <ArrowBigRight :size="35" class="text-white py-1 px-3 w-auto bg-green-500 rounded-xl"/>
                <NuxtLink to="/auth/signup">
                    <AppButton :value="$t('button.getStart')" type="confirm" size="xl" max-width="auto" width="full">
                    </AppButton>
                </NuxtLink>
            </div>
        </div>

        <!--View aplication-->
        <AppView/>

        <div class="text-white mt-20 text-2xl mx-auto text-center">
            {{ $t('index.features') }}
        </div>
        <AppCart/>

        <div class="text-white text-lg p-3 w-full border-t border-gray-300 bg-white/10 backdrop-blur-sm grid grid-cols-1 md:grid-cols-3">
            <div>Messager Nitro Chat</div>
            <div>Make with MNS</div>
            <a href="https://nitro-chat.nitro-chat.workers.dev">
                https://nitro-chat.nitro-chat.workers.dev
            </a>
        </div>
    </div>
</template>