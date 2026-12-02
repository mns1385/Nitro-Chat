<script setup lang="ts">
import { Eye, EyeOff } from 'lucide-vue-next'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<{
    type?: string
    label?: string
    toggleLabel?: string
}>(), {
    type: 'text',
    toggleLabel: 'Show or hide password',
})

const model = defineModel<string>({ default: '' })

const id = useId()
const isVisible = ref(false)

const isPassword = computed(() => props.type === 'password')
const inputType = computed(() =>
    isPassword.value && isVisible.value ? 'text' : props.type
)
</script>

<template>
    <div class="w-full">
        <label v-if="label" :for="id"
        class="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-200">
            {{ label }}
        </label>

        <div class="relative">
            <input :id="id" v-model="model" v-bind="$attrs" :type="inputType"
            class="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-gray-900 transition placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40 dark:border-gray-600 dark:bg-gray-900/70 dark:text-gray-100 dark:placeholder:text-gray-500"
            :class="isPassword ? 'pe-11' : ''"/>
            
            <button v-if="isPassword" type="button"
            class="absolute inset-y-0 end-0 flex items-center rounded-e-xl px-3 text-gray-500 transition hover:text-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 dark:text-gray-400 dark:hover:text-gray-200"
            :aria-label="toggleLabel"
            :aria-pressed="isVisible"
            @click="isVisible = !isVisible">
                <Eye v-if="isVisible" class="size-5" />
                <EyeOff v-else class="size-5" />
            </button>
        </div>
    </div>
</template>
