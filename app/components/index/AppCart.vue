<script setup lang="ts">
import { ShieldCheck, Shield, Rocket, Bot, PhoneCall, Video, Ticket } from 'lucide-vue-next';

const carts = ref([
    {icon: ShieldCheck, title: $t('index.secureAuth'), text: 'text-blue-500', bg: 'bg-blue-100', border: 'border-blue-400'},
    {icon: Shield, title: $t('index.highSecurity'), text: 'text-purple-500', bg: 'bg-purple-100', border: 'border-purple-400'},
    {icon: Rocket, title: $t('index.speed'), text: 'text-red-500', bg: 'bg-red-100', border: 'border-red-400'},
    {icon: Bot, title: $t('index.personBot'), text: 'text-green-500', bg: 'bg-green-100', border: 'border-green-400'},
    {icon: PhoneCall, title: $t('index.voiceCall'), text: 'text-yellow-500', bg: 'bg-yellow-100', border: 'border-yellow-400'},
    {icon: Video, title: $t('index.videoCall'), text: 'text-orange-500', bg: 'bg-orange-100', border: 'border-orange-400'}
])
</script>  

<template>
    <div class="grid gap-3 grid-cols-2 md:grid-cols-3 w-full max-w-4xl mt-20 mx-auto p-3 border border-white/30 rounded-3xl bg-white/5 backdrop-blur-sm">
        <div v-for="i in carts">
            <div class="w-[200px] h-[100px] text-center p-3 rounded-3xl mx-auto border"
            :class="[i.bg, i.border]">
                <component :is="i.icon" class="w-10 h-10 mx-auto mb-1"
                :class="[i.text]"/>
                <span class="text-md font-bold"
                :class="[i.text]">
                    {{ $t(`${i.title}`) }}
                </span>
            </div>
        </div>
    </div>
</template>