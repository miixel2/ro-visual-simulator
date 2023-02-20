<script lang="ts" setup>
import { Listbox, ListboxButton, ListboxLabel, ListboxOptions, ListboxOption } from '@headlessui/vue'
import { availableLocales } from '~/utils/lang'

// micro compiler
const props = defineProps({
    type: {
        type: String,
        default: 'dropdown-right-top',
    },
})

// state
const currentStyle = toRef(props, 'type')
const localeSetting = useState<string>('locale.setting')
</script>

<template>
    <select v-model="localeSetting" class="form-select language_select">
        <option
            v-for="lang in availableLocales"
            :key="lang.iso"
            :value="lang.iso"
            :selected="lang.iso === localeSetting"
            class="language_option"
        >
            {{ lang.flag }} {{ lang.name }} ({{ lang.iso }})
        </option>
    </select>
</template>

<style scoped>
.language_select,
.language_option {
    text-transform: uppercase;
}

.language_select {
    background-color: rgba(255, 255, 255, 0.5) !important;
    border: none;
    color: #fff;
    -webkit-appearance: none;
    -moz-appearance: none;
}

.language_option {
    color: black;
}
</style>
