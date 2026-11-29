<script setup lang="ts">
import AppHeader from '~/components/index/AppHeader.vue';
import AppView from '~/components/index/AppView.vue';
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
                <br>
                {{ $t('index.title') }}
                <br><br>
                <span class="text-gray-400 text-md">
                    {{ $t('index.title2') }}
                </span>
            </p>
        </div>

        <!--View aplication-->
        <AppView/>
    </div>
</template>