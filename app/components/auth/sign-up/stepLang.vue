<script setup lang="ts">
import { Languages, Check, ChevronDown, ArrowLeft, ArrowRight } from 'lucide-vue-next'
import { useSignupStore } from '~/stores/auth/signup'

const { locale, locales, setLocale } = useI18n()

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

const signupStore = useSignupStore()
</script>

<template>
    <div ref="root" class="relative inline-block" @keydown.esc="isOpen = false">
        <h1 class="text-white mb-3 text-md">
            {{ $t('signup.setLang') + ' :' }}
        </h1>

        <!--Set Lang-->
        <button type="button"
        class="flex items-center justify-between w-[300px] gap-2 rounded-xl border border-gray-600 bg-gray-900 px-3 py-2 text-sm text-gray-300 transition 
        hover:bg-gray-950
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60"
        aria-haspopup="listbox" :aria-expanded="isOpen" @click="isOpen = !isOpen">
            <div class="flex items-center justify-center gap-2">
                <Languages class="size-5"/>
                <span>{{ current?.name }}</span>
            </div>
            <ChevronDown class="size-4 transition-transform"
            :class="isOpen ? 'rotate-180' : ''"/>
        </button>

        <Transition enter-active-class="transition duration-150 ease-out" 
        enter-from-class="opacity-0 -translate-y-1" 
        leave-active-class="transition duration-100 ease-in"
        leave-to-class="opacity-0">
            <ul v-if="isOpen" role="listbox"
            class="absolute start-0 top-full z-20 mt-2 min-w-40 overflow-hidden rounded-xl border border-gray-300 bg-gray-900 border-gray-600 shadow-lg backdrop-blur-sm">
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

    <div class="absolute bottom-0 flex items-center justify-between w-full p-5" dir="ltr">
        <AppButton :value="$t('button.cancle')" type="cancle" size="md" @click="navigateTo('/')">
            <ArrowLeft/>
        </AppButton>
        <AppButton :value="$t('button.next')" type="next" size="md" @click="signupStore.nextStep()">
            <ArrowRight/>
        </AppButton>
    </div>
</template>