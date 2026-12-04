<script setup lang="ts">
import {UserCircle, SendHorizonal, EarthIcon, Check} from 'lucide-vue-next'
import AppButton from '~/components/global/AppButton.vue'

const {locale, locales, setLocale} = useI18n()

const isOpen = ref(false)
const root = ref<HTMLElement | null>(null)

onClickOutside(root, () => {
    isOpen.value = false 
})

const items = computed(() =>
    locales.value.map(l =>
        typeof l === 'string' ? { code: l, name: l } : { code: l.code, name: l.name ?? l.code }
    )
)

const current = computed(() => items.value.find(i => i.code === locale.value))

async function select(code: string) {
    await setLocale(code as typeof locale.value)
    isOpen.value = false
}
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

            
        <div class="flex items-center justify-between gap-4">
            <div class="relative">
                <AppButton type="cancle" size="md"] :value="locale" @click="isOpen = !isOpen" maxWidth="auto" width="full">
                    <EarthIcon class="size-md"/>
                </AppButton>

                <Transition enter-active-class="transition duration-150 ease-out" 
                enter-from-class="opacity-0 -translate-y-1" 
                leave-active-class="transition duration-100 ease-in"
                leave-to-class="opacity-0">
                    <ul v-if="isOpen" role="listbox"
                    class="absolute right-0 top-full z-20 mt-2 min-w-40 overflow-hidden rounded-xl border border-gray-300 bg-gray-900 border-gray-600 shadow-lg backdrop-blur-sm">
                        <li v-for="item in items" :key="item.code" role="presentation">
                            <button type="button" role="option" :aria-selected="item.code === locale"
                            class="flex w-full items-center gap-2 px-3 py-2 text-start text-sm transition
                            hover:bg-gray-100 dark:hover:bg-white/10
                            focus-visible:bg-gray-100 focus-visible:outline-none dark:focus-visible:bg-white/10"
                            :class="item.code === locale? 'font-medium text-blue-600 dark:text-blue-400' : 'text-gray-800 dark:text-gray-100'"
                            @click="select(item.code)">
                                <span>
                                    {{ item.name }}
                                </span>
                                <Check v-if="item.code === locale" class="ms-auto size-4" />
                            </button>
                        </li>
                    </ul>
                </Transition>
            </div>

            <NuxtLink to="/auth/login">
                <AppButton type="next" size="md" :value="$t('button.login')" maxWidth="auto" width="full"
                class="hidden sm:flex">
                    <UserCircle class="size-md"/>
                </AppButton>
            </NuxtLink>
            
            <!--mobile login-->
            <AppButton type="next" size="md" value="" maxWidth="auto" width="full" 
            class="felx sm:hidden">
                <UserCircle class="size-md"/>
            </AppButton>
        </div>
    </div>
</template>